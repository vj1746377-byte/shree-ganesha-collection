"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { CATEGORIES } from "@/types";

export default function Header() {
  const { totalItems, setIsCartOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-gold-light">
      {/* Top bar */}
      <div className="bg-maroon text-cream text-xs sm:text-sm text-center py-1.5 px-4">
        Free Delivery on Orders Above ₹999 &nbsp;|&nbsp; Use Code{" "}
        <span className="font-semibold text-gold-light">GANESHA10</span> for Extra 10% Off
      </div>

      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-10 h-10 rounded-full bg-maroon flex items-center justify-center text-gold-light font-display text-xl">
            ॐ
          </div>
          <div>
            <div className="font-display text-lg sm:text-xl text-maroon leading-tight">
              Shree Ganesha
            </div>
            <div className="text-[10px] sm:text-xs tracking-widest text-gold uppercase">
              Collection
            </div>
          </div>
        </Link>

        {/* Search bar - desktop */}
        <div className="hidden md:flex flex-1 max-w-md relative">
          <input
            type="text"
            placeholder="Search for sarees, fabrics, colors..."
            className="w-full border border-gold-light rounded-full pl-4 pr-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 bg-white"
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-maroon" />
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-3 sm:gap-5">
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-1 text-maroon hover:text-maroon-dark transition"
            aria-label="Open cart"
          >
            <ShoppingBag className="w-6 h-6" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-saffron text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
            <span className="hidden sm:inline text-sm font-medium">Cart</span>
          </button>

          <button
            className="md:hidden text-maroon"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Category nav - desktop */}
      <nav className="hidden md:flex max-w-7xl mx-auto px-4 gap-6 pb-3 text-sm font-medium">
        <Link href="/products" className="text-maroon hover:text-saffron transition">
          All Sarees
        </Link>
        {CATEGORIES.map((cat) => (
          <Link
            key={cat}
            href={`/products?category=${encodeURIComponent(cat)}`}
            className="text-maroon hover:text-saffron transition"
          >
            {cat}
          </Link>
        ))}
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gold-light bg-cream px-4 py-3 flex flex-col gap-1">
          <div className="relative mb-2">
            <input
              type="text"
              placeholder="Search sarees..."
              className="w-full border border-gold-light rounded-full pl-4 pr-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 bg-white"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-maroon" />
          </div>
          <Link
            href="/products"
            className="py-2 text-maroon font-medium border-b border-gold-light/50"
            onClick={() => setMenuOpen(false)}
          >
            All Sarees
          </Link>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/products?category=${encodeURIComponent(cat)}`}
              className="py-2 text-maroon font-medium border-b border-gold-light/50 last:border-0"
              onClick={() => setMenuOpen(false)}
            >
              {cat}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
