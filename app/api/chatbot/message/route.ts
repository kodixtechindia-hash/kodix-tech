
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import pool from "@/lib/db";
import { gemini, GEMINI_MODEL } from "@/lib/gemini";
import { KODIX_SYSTEM_PROMPT } from "@/lib/chatbot-prompt";

// export const runtime = "nodejs";

const requestSchema = z.object({
  sessionId: z.string().uuid(),
  message: z.string().trim().min(1).max(2000),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = requestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid message or session ID." },
        { status: 400 }
      );
    }

    const { sessionId, message } = parsed.data;

    // Create the conversation if it does not exist.
    await pool.execute(
      `INSERT IGNORE INTO chat_sessions (session_id)
       VALUES (?)`,
      [sessionId]
    );

    // Retrieve recent conversation history.
    const [historyRows] = await pool.execute(
      `SELECT role, message
       FROM chat_messages
       WHERE session_id = ?
       ORDER BY created_at DESC, id DESC
       LIMIT 12`,
      [sessionId]
    );

    const history = (
      historyRows as { role: "user" | "model"; message: string }[]
    ).reverse();

    // Save the current customer message.
    await pool.execute(
      `INSERT INTO chat_messages (session_id, role, message)
       VALUES (?, 'user', ?)`,
      [sessionId, message]
    );

    // Convert stored messages into Gemini conversation format.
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

    const result = await gemini.models.generateContent({
      model: GEMINI_MODEL,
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

    // Save AI response.
    await pool.execute(
      `INSERT INTO chat_messages (session_id, role, message)
       VALUES (?, 'model', ?)`,
      [sessionId, answer]
    );

    return NextResponse.json({
      success: true,
      answer,
      sessionId,
    });

  } catch (error) {
    console.error("KODIX chatbot error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Our AI assistant is temporarily unavailable. Please try again.",
      },
      { status: 500 }
    );
  }
}
