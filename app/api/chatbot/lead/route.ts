
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import pool from "@/lib/db";

export const runtime = "nodejs";

const leadSchema = z.object({
  sessionId: z.string().uuid(),
  name: z.string().trim().min(2).max(150),
  email: z.string().trim().email().max(190),
  phone: z.string().trim().max(30).optional().default(""),
  service: z.string().trim().max(150).optional().default(""),
  requirements: z.string().trim().max(3000).optional().default(""),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Please enter valid lead details." },
        { status: 400 }
      );
    }

    const {
      sessionId,
      name,
      email,
      phone,
      service,
      requirements,
    } = parsed.data;

    const [sessions] = await pool.execute(
      `SELECT id FROM chat_sessions WHERE session_id = ? LIMIT 1`,
      [sessionId]
    );

    if ((sessions as unknown[]).length === 0) {
      return NextResponse.json(
        { success: false, error: "Conversation not found." },
        { status: 404 }
      );
    }

    await pool.execute(
      `INSERT INTO chat_leads
       (session_id, name, email, phone, service, requirements)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        sessionId,
        name,
        email,
        phone || null,
        service || null,
        requirements || null,
      ]
    );

    await pool.execute(
      `UPDATE chat_sessions
       SET visitor_name = ?, visitor_email = ?, visitor_phone = ?
       WHERE session_id = ?`,
      [name, email, phone || null, sessionId]
    );

    return NextResponse.json({
      success: true,
      message: "Your enquiry has been submitted successfully.",
    });

  } catch (error) {
    console.error("KODIX lead submission error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to submit your enquiry. Please try again.",
      },
      { status: 500 }
    );
  }
}
