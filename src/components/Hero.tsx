import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-maroon via-maroon to-maroon-dark text-cream overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full border-[40px] border-gold-light" />
        <div className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full border-[30px] border-gold-light" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-16 sm:py-24 flex flex-col items-center text-center gap-5">
        <span className="uppercase tracking-[0.2em] text-gold-light text-xs sm:text-sm font-medium">
          Tradition Woven With Elegance
        </span>
        <h1 className="font-display text-4xl sm:text-6xl leading-tight">
          Shree Ganesha Collection
        </h1>
        <p className="max-w-xl text-cream/85 text-sm sm:text-base">
          Discover handpicked Banarasi, Kanjivaram, Cotton & Silk sarees —
          crafted by master weavers and delivered to your doorstep at the
          lowest prices.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
          <Link
            href="/products"
            className="bg-gold text-maroon-dark font-semibold px-6 py-3 rounded-full hover:bg-gold-light transition"
          >
            Shop New Arrivals
          </Link>
          <Link
            href="/products?category=Banarasi"
            className="border border-gold-light text-cream font-medium px-6 py-3 rounded-full hover:bg-cream/10 transition"
          >
            Explore Banarasi Sarees
          </Link>
        </div>
      </div>
    </section>
  );
}
