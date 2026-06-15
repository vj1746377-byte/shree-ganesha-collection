import { NextRequest, NextResponse } from "next/server";
import { db, initDb } from "@/lib/db";
import { rowToProduct } from "@/lib/utils";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  await initDb();
  const { id } = await params;

  // Try matching by slug first, then by numeric id
  const isNumeric = /^\d+$/.test(id);

  const result = await db.execute({
    sql: isNumeric
      ? "SELECT * FROM products WHERE id = ? OR slug = ? LIMIT 1"
      : "SELECT * FROM products WHERE slug = ? LIMIT 1",
    args: isNumeric ? [Number(id), id] : [id],
  });

  if (result.rows.length === 0) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const product = rowToProduct(result.rows[0] as unknown as Record<string, unknown>);

  // Fetch related products from the same category
  const related = await db.execute({
    sql: "SELECT * FROM products WHERE category = ? AND id != ? LIMIT 4",
    args: [product.category, product.id],
  });

  return NextResponse.json({
    product,
    related: related.rows.map((row) =>
      rowToProduct(row as unknown as Record<string, unknown>)
    ),
  });
}
