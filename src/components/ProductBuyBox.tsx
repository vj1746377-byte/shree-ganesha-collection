"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Star, Minus, Plus, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/cart-context";

export default function ProductBuyBox({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);

  function buildCartItem() {
    return {
      productId: product.id,
      title: product.title,
      slug: product.slug,
      image: product.images[0],
      price: product.price,
      originalPrice: product.originalPrice,
      quantity,
    };
  }

  function handleAddToCart() {
    addToCart(buildCartItem());
  }

  function handleBuyNow() {
    addToCart(buildCartItem());
    router.push("/checkout");
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <span className="inline-block text-xs font-semibold text-saffron uppercase tracking-wide">
          {product.category}
        </span>
        <h1 className="font-display text-2xl sm:text-3xl text-maroon mt-1">
          {product.title}
        </h1>
        <div className="flex items-center gap-2 mt-2 text-sm">
          <span className="flex items-center gap-1 bg-green-700 text-white px-2 py-0.5 rounded text-xs font-semibold">
            <Star className="w-3.5 h-3.5 fill-white" />
            {product.rating}
          </span>
          <span className="text-gray-500">{product.ratingCount} Ratings</span>
        </div>
      </div>

      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-bold text-maroon">
          {formatPrice(product.price)}
        </span>
        <span className="text-lg text-gray-400 line-through">
          {formatPrice(product.originalPrice)}
        </span>
        <span className="text-base font-semibold text-green-700">
          {product.discountPercent}% off
        </span>
      </div>
      <p className="text-xs text-gray-500">Inclusive of all taxes</p>

      <div className="flex flex-wrap gap-2">
        <span className="text-xs font-semibold text-green-700 bg-green-50 px-3 py-1 rounded-full flex items-center gap-1">
          <Truck className="w-3.5 h-3.5" /> Free Delivery
        </span>
        <span className="text-xs font-semibold text-maroon bg-gold-light/40 px-3 py-1 rounded-full flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5" /> Lowest Price Guarantee
        </span>
        <span className="text-xs font-semibold text-maroon bg-gold-light/40 px-3 py-1 rounded-full flex items-center gap-1">
          <RotateCcw className="w-3.5 h-3.5" /> 7 Day Returns
        </span>
      </div>

      {/* Color & Fabric info */}
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <span className="text-gray-500">Fabric: </span>
          <span className="font-medium">{product.fabric}</span>
        </div>
        <div>
          <span className="text-gray-500">Color: </span>
          <span className="font-medium">{product.color}</span>
        </div>
      </div>

      {/* Quantity selector */}
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-maroon">Quantity</span>
        <div className="flex items-center border border-gold-light rounded-full">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="p-2 hover:bg-offwhite rounded-full"
            aria-label="Decrease quantity"
          >
            <Minus className="w-4 h-4 text-maroon" />
          </button>
          <span className="px-4 text-sm font-medium">{quantity}</span>
          <button
            onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
            className="p-2 hover:bg-offwhite rounded-full"
            aria-label="Increase quantity"
          >
            <Plus className="w-4 h-4 text-maroon" />
          </button>
        </div>
        {product.stock <= 10 && (
          <span className="text-xs font-semibold text-red-600">
            Only {product.stock} left!
          </span>
        )}
      </div>

      {/* CTA buttons */}
      <div className="flex flex-col sm:flex-row gap-3 mt-2 sticky bottom-0 bg-cream sm:bg-transparent py-2 sm:py-0 -mx-4 sm:mx-0 px-4 sm:px-0 border-t border-gold-light/40 sm:border-0">
        <button
          onClick={handleAddToCart}
          className="flex-1 bg-gold text-maroon-dark font-semibold py-3 rounded-full hover:bg-gold-light transition"
        >
          Add to Cart
        </button>
        <button
          onClick={handleBuyNow}
          className="flex-1 bg-maroon text-white font-semibold py-3 rounded-full hover:bg-maroon-dark transition"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
