import { Product } from "@/types";

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}

export function rowToProduct(row: Record<string, unknown>): Product {
  return {
    id: Number(row.id),
    title: String(row.title),
    slug: String(row.slug),
    category: String(row.category),
    fabric: String(row.fabric),
    color: String(row.color),
    price: Number(row.price),
    originalPrice: Number(row.originalPrice),
    discountPercent: Number(row.discountPercent),
    rating: Number(row.rating),
    ratingCount: Number(row.ratingCount),
    description: String(row.description),
    fabricCare: String(row.fabricCare),
    images: JSON.parse(String(row.images)),
    isBestSeller: Number(row.isBestSeller) === 1,
    isTrending: Number(row.isTrending) === 1,
    stock: Number(row.stock),
    createdAt: String(row.createdAt),
  };
}
