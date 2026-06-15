import Hero from "@/components/Hero";
import CategoryBanners from "@/components/CategoryBanners";
import HomeSections from "@/components/HomeSections";

export default function Home() {
  return (
    <div>
      <Hero />
      <CategoryBanners />
      <HomeSections />

      {/* Trust badges */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          {[
            { title: "Free Delivery", desc: "On orders above ₹999" },
            { title: "Easy Returns", desc: "7-day return policy" },
            { title: "Authentic Weaves", desc: "Sourced from artisans" },
            { title: "COD Available", desc: "Pay on delivery" },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white border border-gold-light/40 rounded-xl p-4"
            >
              <div className="font-semibold text-maroon text-sm sm:text-base">
                {item.title}
              </div>
              <div className="text-xs text-gray-500 mt-1">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
