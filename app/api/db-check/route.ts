
import { NextResponse } from "next/server";
import {
  checkDatabaseConnection,
  checkChatbotTables,
} from "@/lib/db";

export async function GET() {
  const connection = await checkDatabaseConnection();

  if (!connection.success) {
    return NextResponse.json(connection, { status: 500 });
  }

  const tables = await checkChatbotTables();

  return NextResponse.json({
    connection,
    tables,
  });
}
