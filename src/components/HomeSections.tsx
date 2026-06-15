"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Product } from "@/types";
import ProductCard from "./ProductCard";

function ProductRow({
  title,
  subtitle,
  featured,
  viewAllHref,
}: {
  title: string;
  subtitle: string;
  featured: "trending" | "bestseller";
  viewAllHref: string;
}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/products?featured=${featured}`)
      .then((res) => res.json())
      .then((data) => setProducts(data.products || []))
      .finally(() => setLoading(false));
  }, [featured]);

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-end justify-between mb-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl text-maroon">{title}</h2>
          <p className="text-sm text-gray-500">{subtitle}</p>
        </div>
        <Link
          href={viewAllHref}
          className="text-sm font-semibold text-saffron hover:underline shrink-0"
        >
          View All
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="aspect-[3/4] rounded-xl bg-offwhite animate-pulse"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default function HomeSections() {
  return (
    <>
      <ProductRow
        title="Trending Now"
        subtitle="Most loved sarees by our customers this week"
        featured="trending"
        viewAllHref="/products"
      />
      <ProductRow
        title="Best Sellers"
        subtitle="Our top-rated sarees, loved across India"
        featured="bestseller"
        viewAllHref="/products"
      />
    </>
  );
}
