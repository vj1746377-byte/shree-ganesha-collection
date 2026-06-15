import { NextRequest, NextResponse } from "next/server";
import { db, initDb } from "@/lib/db";
import { rowToProduct } from "@/lib/utils";

export async function GET(request: NextRequest) {
  await initDb();

  const searchParams = request.nextUrl.searchParams;
  const category = searchParams.get("category");
  const fabric = searchParams.get("fabric");
  const color = searchParams.get("color");
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  const sort = searchParams.get("sort");
  const search = searchParams.get("search");
  const featured = searchParams.get("featured"); // "trending" | "bestseller"

  const conditions: string[] = [];
  const args: (string | number)[] = [];

  if (category) {
    conditions.push("category = ?");
    args.push(category);
  }
  if (fabric) {
    conditions.push("fabric = ?");
    args.push(fabric);
  }
  if (color) {
    conditions.push("color = ?");
    args.push(color);
  }
  if (minPrice) {
    conditions.push("price >= ?");
    args.push(Number(minPrice));
  }
  if (maxPrice) {
    conditions.push("price <= ?");
    args.push(Number(maxPrice));
  }
  if (search) {
    conditions.push("title LIKE ?");
    args.push(`%${search}%`);
  }
  if (featured === "trending") {
    conditions.push("isTrending = 1");
  }
  if (featured === "bestseller") {
    conditions.push("isBestSeller = 1");
  }

  let orderBy = "createdAt DESC";
  if (sort === "price_asc") orderBy = "price ASC";
  else if (sort === "price_desc") orderBy = "price DESC";
  else if (sort === "popularity") orderBy = "ratingCount DESC";
  else if (sort === "discount") orderBy = "discountPercent DESC";

  const whereClause = conditions.length
    ? `WHERE ${conditions.join(" AND ")}`
    : "";

  const result = await db.execute({
    sql: `SELECT * FROM products ${whereClause} ORDER BY ${orderBy}`,
    args,
  });

  const products = result.rows.map((row) =>
    rowToProduct(row as unknown as Record<string, unknown>)
  );

  return NextResponse.json({ products });
}
