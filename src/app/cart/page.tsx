"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeFromCart,
    totalPrice,
    totalOriginalPrice,
    totalItems,
  } = useCart();

  const savings = totalOriginalPrice - totalPrice;

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 flex flex-col items-center text-center gap-4">
        <ShoppingBag className="w-20 h-20 text-maroon/40" />
        <h1 className="font-display text-2xl text-maroon">Your cart is empty</h1>
        <p className="text-gray-500">Looks like you haven&apos;t added any sarees yet.</p>
        <Link
          href="/products"
          className="bg-maroon text-white px-6 py-3 rounded-full font-medium hover:bg-maroon-dark transition"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h1 className="font-display text-2xl sm:text-3xl text-maroon mb-6">
        My Cart ({totalItems} {totalItems === 1 ? "item" : "items"})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-4">
          {items.map((item) => (
            <div
              key={item.productId}
              className="flex gap-4 bg-white border border-gold-light/40 rounded-xl p-4"
            >
              <div className="relative w-24 h-32 sm:w-28 sm:h-36 shrink-0 rounded-lg overflow-hidden bg-offwhite">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="120px"
                />
              </div>
              <div className="flex-1 min-w-0 flex flex-col">
                <Link
                  href={`/products/${item.slug}`}
                  className="font-medium text-maroon hover:underline line-clamp-2"
                >
                  {item.title}
                </Link>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="font-bold text-lg">{formatPrice(item.price)}</span>
                  <span className="text-sm text-gray-400 line-through">
                    {formatPrice(item.originalPrice)}
                  </span>
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center border border-gold-light rounded-full">
                    <button
                      className="p-2 hover:bg-offwhite rounded-full"
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4 text-maroon" />
                    </button>
                    <span className="px-4 text-sm font-medium">{item.quantity}</span>
                    <button
                      className="p-2 hover:bg-offwhite rounded-full"
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4 text-maroon" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="flex items-center gap-1 text-sm text-gray-400 hover:text-maroon transition"
                  >
                    <Trash2 className="w-4 h-4" /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="bg-white border border-gold-light/40 rounded-xl p-5 h-fit sticky top-24">
          <h2 className="font-display text-xl text-maroon mb-4">Order Summary</h2>
          <div className="flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Price ({totalItems} items)</span>
              <span>{formatPrice(totalOriginalPrice)}</span>
            </div>
            <div className="flex justify-between text-green-700">
              <span>Discount</span>
              <span>- {formatPrice(savings)}</span>
            </div>
            <div className="flex justify-between text-green-700">
              <span>Delivery Charges</span>
              <span>FREE</span>
            </div>
            <hr className="border-gold-light/50 my-2" />
            <div className="flex justify-between font-bold text-base text-maroon">
              <span>Total Amount</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            {savings > 0 && (
              <p className="text-green-700 text-xs font-medium mt-1">
                You will save {formatPrice(savings)} on this order
              </p>
            )}
          </div>
          <Link
            href="/checkout"
            className="block text-center w-full mt-5 bg-maroon text-white py-3 rounded-full font-medium hover:bg-maroon-dark transition"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
