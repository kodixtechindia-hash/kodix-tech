
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import pool, {
  checkDatabaseConnection,
} from "@/lib/db";

import {
  getGeminiClient,
  getGeminiModel,
} from "@/lib/gemini";

import { KODIX_SYSTEM_PROMPT } from "@/lib/chatbot-prompt";

// ==========================================
// REQUEST VALIDATION
// ==========================================

const requestSchema = z.object({
  sessionId: z.string().uuid(),
  message: z.string().trim().min(1).max(2000),
});

// ==========================================
// GEMINI RETRY FUNCTION
// ==========================================

async function generateGeminiResponse(
  ai: ReturnType<typeof getGeminiClient>,
  model: string,
  contents: {
    role: "user" | "model";
    parts: { text: string }[];
  }[]
) {
  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      console.log(`KODIX GEMINI ATTEMPT: ${attempt}`);

      const result = await ai.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction: KODIX_SYSTEM_PROMPT,
          temperature: 0.5,
          maxOutputTokens: 700,
        },
      });

      const answer = result.text?.trim();

      if (!answer) {
        throw new Error("Gemini returned an empty response.");
      }

      return answer;

    } catch (error) {
      const apiError = error as {
        status?: number;
        message?: string;
        error?: {
          code?: number;
          status?: string;
        };
      };

      const status =
        apiError.status ?? apiError.error?.code;

      const message = apiError.message || "";

      const temporaryError =
        status === 503 ||
        status === 429 ||
        status === 500 ||
        message.includes("UNAVAILABLE") ||
        message.includes("RESOURCE_EXHAUSTED") ||
        message.includes("INTERNAL");

      if (!temporaryError || attempt === maxAttempts) {
        throw error;
      }

      const delay = attempt * 2000;

      console.warn(
        `KODIX GEMINI TEMPORARY ERROR. Retrying in ${delay}ms.`
      );

      await new Promise((resolve) =>
        setTimeout(resolve, delay)
      );
    }
  }

  throw new Error("Gemini failed after multiple attempts.");
}

// ==========================================
// POST - CHATBOT MESSAGE API
// ==========================================

export async function POST(request: NextRequest) {
  try {
    // 1. Parse request body

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid JSON request.",
        },
        { status: 400 }
      );
    }

    // 2. Validate request

    const parsed = requestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid message or session ID.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const { sessionId, message } = parsed.data;

    // 3. Check database connection

    const dbCheck = await checkDatabaseConnection();

    console.log(
      "KODIX ACTIVE DATABASE:",
      dbCheck.database
    );

    if (!dbCheck.success) {
      throw new Error(
        dbCheck.error || "Database connection failed."
      );
    }

    // 4. Create session if it does not exist

    await pool.execute(
      `INSERT IGNORE INTO chat_sessions (session_id)
       VALUES (?)`,
      [sessionId]
    );

    // 5. Retrieve previous conversation history

    const [historyRows] = await pool.execute(
      `SELECT role, message
       FROM chat_messages
       WHERE session_id = ?
       ORDER BY created_at DESC, id DESC
       LIMIT 12`,
      [sessionId]
    );

    const history = (
      historyRows as {
        role: "user" | "model";
        message: string;
      }[]
    ).reverse();

    // 6. Prepare Gemini conversation

    const contents: {
      role: "user" | "model";
      parts: { text: string }[];
    }[] = [
      ...history.map((item) => ({
        role: item.role,
        parts: [{ text: item.message }],
      })),
      {
        role: "user",
        parts: [{ text: message }],
      },
    ];

    // 7. Initialize Gemini

    const ai = getGeminiClient();
    const model = getGeminiModel();

    console.log("KODIX GEMINI MODEL:", model);

    // 8. Generate AI response with retry

    const answer = await generateGeminiResponse(
      ai,
      model,
      contents
    );

    // 9. Save user and AI messages

    await pool.execute(
      `INSERT INTO chat_messages
       (session_id, role, message)
       VALUES (?, 'user', ?), (?, 'model', ?)`,
      [sessionId, message, sessionId, answer]
    );

    // 10. Return successful response

    return NextResponse.json({
      success: true,
      answer,
      sessionId,
    });

  } catch (error) {
    // 11. Log backend error

    console.error("KODIX CHATBOT ERROR:", error);

    if (error instanceof Error) {
      console.error(
        "KODIX ERROR MESSAGE:",
        error.message
      );
    }

    const apiError = error as {
      status?: number;
      message?: string;
    };

    const isTemporaryAIError =
      apiError.status === 503 ||
      apiError.status === 429 ||
      apiError.message?.includes("UNAVAILABLE") ||
      apiError.message?.includes("RESOURCE_EXHAUSTED");

    return NextResponse.json(
      {
        success: false,
        error: isTemporaryAIError
          ? "Our AI service is currently busy. Please try again shortly."
          : "Our AI assistant is temporarily unavailable. Please try again.",
      },
      {
        status: isTemporaryAIError ? 503 : 500,
      }
    );
  }
}
