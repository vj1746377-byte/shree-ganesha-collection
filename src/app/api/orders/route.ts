import { NextRequest, NextResponse } from "next/server";
import { db, initDb } from "@/lib/db";
import { Order, OrderItem } from "@/types";

export async function POST(request: NextRequest) {
  await initDb();

  const body = await request.json();
  const { customerName, mobileNumber, address, pincode, paymentMethod, items, totalAmount } = body;

  if (
    !customerName ||
    !mobileNumber ||
    !address ||
    !pincode ||
    !paymentMethod ||
    !items ||
    !Array.isArray(items) ||
    items.length === 0 ||
    typeof totalAmount !== "number"
  ) {
    return NextResponse.json(
      { error: "Missing or invalid order details" },
      { status: 400 }
    );
  }

  if (!/^\d{10}$/.test(mobileNumber)) {
    return NextResponse.json(
      { error: "Mobile number must be 10 digits" },
      { status: 400 }
    );
  }

  if (!/^\d{6}$/.test(pincode)) {
    return NextResponse.json(
      { error: "Pincode must be 6 digits" },
      { status: 400 }
    );
  }

  const result = await db.execute({
    sql: `INSERT INTO orders
      (customerName, mobileNumber, address, pincode, paymentMethod, items, totalAmount, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'Pending')`,
    args: [
      customerName,
      mobileNumber,
      address,
      pincode,
      paymentMethod,
      JSON.stringify(items),
      totalAmount,
    ],
  });

  return NextResponse.json({
    success: true,
    orderId: Number(result.lastInsertRowid),
  });
}

export async function GET() {
  await initDb();

  const result = await db.execute(
    "SELECT * FROM orders ORDER BY createdAt DESC"
  );

  const orders: Order[] = result.rows.map((row) => {
    const r = row as unknown as Record<string, unknown>;
    return {
      id: Number(r.id),
      customerName: String(r.customerName),
      mobileNumber: String(r.mobileNumber),
      address: String(r.address),
      pincode: String(r.pincode),
      paymentMethod: r.paymentMethod as "COD" | "UPI",
      items: JSON.parse(String(r.items)) as OrderItem[],
      totalAmount: Number(r.totalAmount),
      status: r.status as "Pending" | "Shipped" | "Delivered",
      createdAt: String(r.createdAt),
    };
  });

  return NextResponse.json({ orders });
}
