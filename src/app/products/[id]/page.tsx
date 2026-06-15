import { notFound } from "next/navigation";
import { db, initDb } from "@/lib/db";
import { rowToProduct } from "@/lib/utils";
import ProductGallery from "@/components/ProductGallery";
import ProductBuyBox from "@/components/ProductBuyBox";
import ProductCard from "@/components/ProductCard";

async function getProduct(slug: string) {
  await initDb();
  const result = await db.execute({
    sql: "SELECT * FROM products WHERE slug = ? LIMIT 1",
    args: [slug],
  });
  if (result.rows.length === 0) return null;
  const product = rowToProduct(result.rows[0] as unknown as Record<string, unknown>);

  const related = await db.execute({
    sql: "SELECT * FROM products WHERE category = ? AND id != ? LIMIT 4",
    args: [product.category, product.id],
  });

  return {
    product,
    related: related.rows.map((row) =>
      rowToProduct(row as unknown as Record<string, unknown>)
    ),
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await getProduct(id);

  if (!data) notFound();

  const { product, related } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ProductGallery images={product.images} title={product.title} />
        <ProductBuyBox product={product} />
      </div>

      {/* Description & Care */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        <div className="bg-white border border-gold-light/40 rounded-xl p-5">
          <h2 className="font-display text-xl text-maroon mb-2">Product Description</h2>
          <p className="text-sm text-gray-700 leading-relaxed">{product.description}</p>
          <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="text-gray-500">Fabric: </span>
              <span className="font-medium">{product.fabric}</span>
            </div>
            <div>
              <span className="text-gray-500">Color: </span>
              <span className="font-medium">{product.color}</span>
            </div>
            <div>
              <span className="text-gray-500">Category: </span>
              <span className="font-medium">{product.category}</span>
            </div>
            <div>
              <span className="text-gray-500">Saree Length: </span>
              <span className="font-medium">6.3 metres (with blouse piece)</span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gold-light/40 rounded-xl p-5">
          <h2 className="font-display text-xl text-maroon mb-2">Fabric Care</h2>
          <p className="text-sm text-gray-700 leading-relaxed">{product.fabricCare}</p>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl text-maroon mb-4">You May Also Like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
