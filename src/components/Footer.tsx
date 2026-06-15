import Link from "next/link";
import { CATEGORIES } from "@/types";

export default function Footer() {
  return (
    <footer className="bg-maroon text-cream mt-16">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <div className="font-display text-2xl text-gold-light mb-2">
            Shree Ganesha Collection
          </div>
          <p className="text-sm text-cream/80">
            Authentic handwoven sarees crafted with tradition, delivered with
            love. Bringing the finest Banarasi, Kanjivaram, Cotton and Silk
            sarees to your doorstep.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-gold-light mb-3">Shop by Category</h3>
          <ul className="space-y-2 text-sm text-cream/80">
            {CATEGORIES.map((cat) => (
              <li key={cat}>
                <Link
                  href={`/products?category=${encodeURIComponent(cat)}`}
                  className="hover:text-gold-light transition"
                >
                  {cat} Sarees
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-gold-light mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm text-cream/80">
            <li>
              <Link href="/products" className="hover:text-gold-light transition">
                All Sarees
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-gold-light transition">
                My Cart
              </Link>
            </li>
            <li>
              <Link href="/checkout" className="hover:text-gold-light transition">
                Checkout
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-gold-light mb-3">Contact Us</h3>
          <ul className="space-y-2 text-sm text-cream/80">
            <li>Shree Ganesha Collection, Main Bazaar Road</li>
            <li>Ahilyanagar, Maharashtra, India</li>
            <li>Phone: +91 98765 43210</li>
            <li>Email: support@shreeganeshacollection.in</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold-light/30 py-4 text-center text-xs text-cream/70">
        © {new Date().getFullYear()} Shree Ganesha Collection. All rights reserved.
      </div>
    </footer>
  );
}
