
import { sql } from "@/lib/db";
import { NextResponse } from "next/server";

// Mengambil semua data layanan
export async function GET() {
  try {
    const products = await sql`
      SELECT * FROM products
      ORDER BY created_at DESC
    `;

    return NextResponse.json(products);
  } catch (error) {
    console.error("GET products error:", error);
    return NextResponse.json(
      { message: "Gagal mengambil data produk" },
      { status: 500 }
    );
  }
}

// Menambahkan layanan baru
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, price, description } = body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      !Number.isInteger(price) ||
      price <= 0
    ) {
      return NextResponse.json(
        { message: "Nama dan harga tidak valid" },
        { status: 400 }
      );
    }

    const result = await sql`
      INSERT INTO products (name, price, description)
      VALUES (
        ${name.trim()},
        ${price},
        ${typeof description === "string" ? description : ""}
      )
      RETURNING *
    `;

    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    console.error("POST products error:", error);
    return NextResponse.json(
      { message: "Gagal menambahkan produk" },
      { status: 500 }
    );
  }
}
