"use client";

import Link from "next/link";
import Image from "next/image";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/utils";

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    totalPrice,
    totalOriginalPrice,
    totalItems,
  } = useCart();

  if (!isCartOpen) return null;

  const savings = totalOriginalPrice - totalPrice;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div className="relative w-full sm:w-[420px] h-full bg-white flex flex-col shadow-2xl animate-in slide-in-from-right">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-gold-light">
          <h2 className="font-display text-xl text-maroon">
            Your Cart {totalItems > 0 && `(${totalItems})`}
          </h2>
          <button onClick={() => setIsCartOpen(false)} aria-label="Close cart">
            <X className="w-6 h-6 text-maroon" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-3 text-maroon/60">
              <ShoppingBag className="w-16 h-16" />
              <p className="font-medium">Your cart is empty</p>
              <Link
                href="/products"
                onClick={() => setIsCartOpen(false)}
                className="mt-2 bg-maroon text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-maroon-dark transition"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li
                  key={item.productId}
                  className="flex gap-3 border-b border-gold-light/50 pb-4"
                >
                  <div className="relative w-20 h-24 shrink-0 rounded-lg overflow-hidden bg-offwhite">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={() => setIsCartOpen(false)}
                      className="text-sm font-medium text-maroon line-clamp-2 hover:underline"
                    >
                      {item.title}
                    </Link>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="font-semibold text-sm">
                        {formatPrice(item.price)}
                      </span>
                      <span className="text-xs text-gray-400 line-through">
                        {formatPrice(item.originalPrice)}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-gold-light rounded-full">
                        <button
                          className="p-1.5 hover:bg-offwhite rounded-full"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3 text-maroon" />
                        </button>
                        <span className="px-3 text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          className="p-1.5 hover:bg-offwhite rounded-full"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3 text-maroon" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.productId)}
                        className="text-gray-400 hover:text-maroon transition"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gold-light p-4 flex flex-col gap-3">
            {savings > 0 && (
              <div className="flex justify-between text-sm text-green-700">
                <span>Total Savings</span>
                <span className="font-semibold">{formatPrice(savings)}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-semibold text-maroon">
              <span>Total</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={() => setIsCartOpen(false)}
              className="w-full text-center bg-maroon text-white py-3 rounded-full font-medium hover:bg-maroon-dark transition"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
