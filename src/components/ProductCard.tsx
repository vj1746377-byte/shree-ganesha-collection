"use client";

import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/cart-context";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      productId: product.id,
      title: product.title,
      slug: product.slug,
      image: product.images[0],
      price: product.price,
      originalPrice: product.originalPrice,
      quantity: 1,
    });
  }

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col bg-white rounded-xl overflow-hidden border border-gold-light/40 hover:shadow-lg hover:border-gold transition-all"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-offwhite">
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 left-2 bg-saffron text-white text-[11px] font-bold px-2 py-1 rounded">
          {product.discountPercent}% OFF
        </div>
        {product.isBestSeller && (
          <div className="absolute top-2 right-2 bg-maroon text-gold-light text-[10px] font-semibold px-2 py-1 rounded uppercase tracking-wide">
            Best Seller
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1 p-3 flex-1">
        <h3 className="text-sm font-medium text-foreground line-clamp-2 leading-snug">
          {product.title}
        </h3>

        <div className="flex items-center gap-1 text-xs text-gray-500">
          <Star className="w-3.5 h-3.5 fill-gold text-gold" />
          <span className="font-medium text-foreground">{product.rating}</span>
          <span>({product.ratingCount})</span>
        </div>

        <div className="flex items-baseline gap-2 mt-1">
          <span className="text-lg font-bold text-maroon">
            {formatPrice(product.price)}
          </span>
          <span className="text-xs text-gray-400 line-through">
            {formatPrice(product.originalPrice)}
          </span>
          <span className="text-xs font-semibold text-green-700">
            {product.discountPercent}% off
          </span>
        </div>

        <div className="flex items-center gap-1 mt-1">
          <span className="text-[11px] font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded">
            Free Delivery
          </span>
        </div>

        <button
          onClick={handleQuickAdd}
          className="mt-auto pt-2 w-full bg-maroon text-white text-sm font-medium py-2 rounded-full hover:bg-maroon-dark transition"
        >
          Add to Cart
        </button>
      </div>
    </Link>
  );
}
