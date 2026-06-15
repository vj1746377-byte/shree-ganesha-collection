import Link from "next/link";
import Image from "next/image";

const categories = [
  { name: "Banarasi", image: "https://picsum.photos/seed/cat-banarasi/400/500", tagline: "Royal Heritage Weaves" },
  { name: "Kanjivaram", image: "https://picsum.photos/seed/cat-kanjivaram/400/500", tagline: "South Silk Splendour" },
  { name: "Cotton", image: "https://picsum.photos/seed/cat-cotton/400/500", tagline: "Everyday Comfort" },
  { name: "Silk", image: "https://picsum.photos/seed/cat-silk/400/500", tagline: "Timeless Luxury" },
  { name: "Party Wear", image: "https://picsum.photos/seed/cat-party/400/500", tagline: "Glamour & Sparkle" },
];

export default function CategoryBanners() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="font-display text-2xl sm:text-3xl text-maroon text-center mb-6">
        Shop by Category
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
        {categories.map((cat) => (
          <Link
            key={cat.name}
            href={`/products?category=${encodeURIComponent(cat.name)}`}
            className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-gold-light/40 hover:shadow-lg transition"
          >
            <Image
              src={cat.image}
              alt={cat.name}
              fill
              sizes="(max-width: 640px) 50vw, 20vw"
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-3 text-cream">
              <div className="font-display text-lg sm:text-xl">{cat.name}</div>
              <div className="text-[11px] sm:text-xs text-gold-light">{cat.tagline}</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
