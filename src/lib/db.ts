import { createClient } from "@libsql/client";
import path from "path";

const dbPath = path.join(process.cwd(), "shree-ganesha.db");

export const db = createClient({
  url: `file:${dbPath}`,
});

let initialized = false;

export async function initDb() {
  if (initialized) return;
  initialized = true;

  await db.execute(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      category TEXT NOT NULL,
      fabric TEXT NOT NULL,
      color TEXT NOT NULL,
      price REAL NOT NULL,
      originalPrice REAL NOT NULL,
      discountPercent INTEGER NOT NULL,
      rating REAL DEFAULT 4.5,
      ratingCount INTEGER DEFAULT 0,
      description TEXT NOT NULL,
      fabricCare TEXT NOT NULL,
      images TEXT NOT NULL,
      isBestSeller INTEGER DEFAULT 0,
      isTrending INTEGER DEFAULT 0,
      stock INTEGER DEFAULT 50,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customerName TEXT NOT NULL,
      mobileNumber TEXT NOT NULL,
      address TEXT NOT NULL,
      pincode TEXT NOT NULL,
      paymentMethod TEXT NOT NULL,
      items TEXT NOT NULL,
      totalAmount REAL NOT NULL,
      status TEXT DEFAULT 'Pending',
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Seed products if empty
  const result = await db.execute("SELECT COUNT(*) as count FROM products");
  const count = Number(result.rows[0].count);

  if (count === 0) {
    const { seedProducts } = await import("./seed-data");
    for (const p of seedProducts) {
      await db.execute({
        sql: `INSERT INTO products
          (title, slug, category, fabric, color, price, originalPrice, discountPercent, rating, ratingCount, description, fabricCare, images, isBestSeller, isTrending, stock)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          p.title,
          p.slug,
          p.category,
          p.fabric,
          p.color,
          p.price,
          p.originalPrice,
          p.discountPercent,
          p.rating,
          p.ratingCount,
          p.description,
          p.fabricCare,
          JSON.stringify(p.images),
          p.isBestSeller ? 1 : 0,
          p.isTrending ? 1 : 0,
          p.stock,
        ],
      });
    }
  }
}
