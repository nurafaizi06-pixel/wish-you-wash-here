
import { sql } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await sql`SELECT 1`;

    return NextResponse.json({
      status: "healthy",
      database: "connected",
      message: "Database PostgreSQL berhasil terhubung",
    });
  } catch (error) {
    console.error("Health check error:", error);

    return NextResponse.json(
      {
        status: "unhealthy",
        database: "disconnected",
        message: "Database PostgreSQL gagal terhubung",
      },
      { status: 500 }
    );
  }
}
