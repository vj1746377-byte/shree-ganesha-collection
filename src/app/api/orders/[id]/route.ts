import { NextRequest, NextResponse } from "next/server";
import { db, initDb } from "@/lib/db";

const VALID_STATUSES = ["Pending", "Shipped", "Delivered"];

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  await initDb();
  const { id } = await params;
  const body = await request.json();
  const { status } = body;

  if (!VALID_STATUSES.includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  await db.execute({
    sql: "UPDATE orders SET status = ? WHERE id = ?",
    args: [status, Number(id)],
  });

  return NextResponse.json({ success: true });
}
