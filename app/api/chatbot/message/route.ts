
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import pool from "@/lib/db";
import {
  getGeminiClient,
  getGeminiModel,
} from "@/lib/gemini";
import { KODIX_SYSTEM_PROMPT } from "@/lib/chatbot-prompt";

const requestSchema = z.object({
  sessionId: z.string().uuid(),
  message: z.string().trim().min(1).max(2000),
});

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

    // 3. Create session if it doesn't exist
    await pool.execute(
      `INSERT IGNORE INTO chat_sessions (session_id)
       VALUES (?)`,
      [sessionId]
    );

    // 4. Retrieve previous conversation history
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

    // 5. Prepare Gemini conversation
    const contents = [
      ...history.map((item) => ({
        role: item.role,
        parts: [{ text: item.message }],
      })),
      {
        role: "user" as const,
        parts: [{ text: message }],
      },
    ];

    // 6. Initialize Gemini only when the API is called
    const ai = getGeminiClient();
    const model = getGeminiModel();

    // 7. Generate AI response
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

    // 8. Save both messages after successful generation
    await pool.execute(
      `INSERT INTO chat_messages
       (session_id, role, message)
       VALUES (?, 'user', ?), (?, 'model', ?)`,
      [sessionId, message, sessionId, answer]
    );

    // 9. Return JSON response
    return NextResponse.json({
      success: true,
      answer,
      sessionId,
    });

  } catch (error) {
    console.error("KODIX CHATBOT ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          "Our AI assistant is temporarily unavailable. Please try again.",
      },
      { status: 500 }
    );
  }
}
