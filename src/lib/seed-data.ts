export type SeedProduct = {
  title: string;
  slug: string;
  category: string;
  fabric: string;
  color: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  ratingCount: number;
  description: string;
  fabricCare: string;
  images: string[];
  isBestSeller: boolean;
  isTrending: boolean;
  stock: number;
};

const careInstructions =
  "Dry clean recommended for first wash. Store wrapped in muslin cloth. Iron on medium heat from the reverse side. Avoid direct sunlight for prolonged periods to preserve color and zari work.";

function img(seed: string, w = 600, h = 800) {
  return `https://picsum.photos/seed/${seed}/${w}/${h}`;
}

export const seedProducts: SeedProduct[] = [
  {
    title: "Banarasi Silk Saree with Zari Border",
    slug: "banarasi-silk-zari-border-maroon",
    category: "Banarasi",
    fabric: "Silk",
    color: "Maroon",
    price: 2499,
    originalPrice: 5999,
    discountPercent: 58,
    rating: 4.6,
    ratingCount: 312,
    description:
      "An exquisite handwoven Banarasi silk saree featuring intricate gold zari work along the border and pallu. Crafted by skilled artisans from Varanasi, this saree brings timeless elegance to weddings, festivals, and special occasions.",
    fabricCare: careInstructions,
    images: [img("banarasi-maroon-1"), img("banarasi-maroon-2"), img("banarasi-maroon-3"), img("banarasi-maroon-4")],
    isBestSeller: true,
    isTrending: true,
    stock: 24,
  },
  {
    title: "Kanjivaram Pure Silk Saree - Royal Gold",
    slug: "kanjivaram-pure-silk-royal-gold",
    category: "Kanjivaram",
    fabric: "Silk",
    color: "Gold",
    price: 4299,
    originalPrice: 8999,
    discountPercent: 52,
    rating: 4.8,
    ratingCount: 540,
    description:
      "A magnificent Kanjivaram silk saree woven in the traditional South Indian style, featuring a rich gold body with contrasting temple border design. Perfect for weddings and grand celebrations.",
    fabricCare: careInstructions,
    images: [img("kanjivaram-gold-1"), img("kanjivaram-gold-2"), img("kanjivaram-gold-3"), img("kanjivaram-gold-4")],
    isBestSeller: true,
    isTrending: true,
    stock: 18,
  },
  {
    title: "Soft Cotton Handloom Saree - Daily Wear",
    slug: "cotton-handloom-saree-blue",
    category: "Cotton",
    fabric: "Cotton",
    color: "Blue",
    price: 699,
    originalPrice: 1499,
    discountPercent: 53,
    rating: 4.3,
    ratingCount: 891,
    description:
      "Breathable and lightweight handloom cotton saree, ideal for everyday wear and office. Features a simple woven border with a subtle checkered pattern across the body.",
    fabricCare:
      "Machine washable in cold water. Wash dark colors separately. Tumble dry low or air dry in shade. Iron on medium heat.",
    images: [img("cotton-blue-1"), img("cotton-blue-2"), img("cotton-blue-3")],
    isBestSeller: true,
    isTrending: false,
    stock: 60,
  },
  {
    title: "Designer Party Wear Saree with Sequin Work",
    slug: "designer-party-wear-sequin-black",
    category: "Party Wear",
    fabric: "Georgette",
    color: "Black",
    price: 1899,
    originalPrice: 4499,
    discountPercent: 58,
    rating: 4.4,
    ratingCount: 203,
    description:
      "A glamorous georgette saree adorned with shimmering sequin work all over, paired with a contrast embroidered blouse piece. A showstopper for cocktail parties and evening events.",
    fabricCare: careInstructions,
    images: [img("party-black-1"), img("party-black-2"), img("party-black-3")],
    isBestSeller: false,
    isTrending: true,
    stock: 35,
  },
  {
    title: "Mysore Silk Saree with Temple Border",
    slug: "mysore-silk-temple-border-green",
    category: "Silk",
    fabric: "Silk",
    color: "Green",
    price: 3199,
    originalPrice: 6499,
    discountPercent: 51,
    rating: 4.7,
    ratingCount: 178,
    description:
      "Classic Mysore silk saree in a rich emerald green with a traditional temple-motif border and contrast pallu. Lightweight yet luxurious, perfect for pujas and festive gatherings.",
    fabricCare: careInstructions,
    images: [img("mysore-green-1"), img("mysore-green-2"), img("mysore-green-3")],
    isBestSeller: false,
    isTrending: true,
    stock: 22,
  },
  {
    title: "Banarasi Silk Saree - Royal Blue with Gold Motifs",
    slug: "banarasi-silk-royal-blue-gold",
    category: "Banarasi",
    fabric: "Silk",
    color: "Blue",
    price: 2799,
    originalPrice: 6299,
    discountPercent: 55,
    rating: 4.5,
    ratingCount: 264,
    description:
      "Stunning royal blue Banarasi silk saree featuring all-over woven gold floral motifs and a heavy zari pallu. A regal choice for weddings and receptions.",
    fabricCare: careInstructions,
    images: [img("banarasi-blue-1"), img("banarasi-blue-2"), img("banarasi-blue-3")],
    isBestSeller: true,
    isTrending: false,
    stock: 16,
  },
  {
    title: "Pure Cotton Linen Saree - Pastel Pink",
    slug: "cotton-linen-pastel-pink",
    category: "Cotton",
    fabric: "Linen",
    color: "Pink",
    price: 999,
    originalPrice: 2199,
    discountPercent: 55,
    rating: 4.2,
    ratingCount: 156,
    description:
      "Elegant pastel pink linen-cotton blend saree with a minimalist zari border. Soft, breathable, and perfect for summer days at the office or casual outings.",
    fabricCare:
      "Hand wash separately in cold water with mild detergent. Do not bleach. Dry in shade. Iron on low heat.",
    images: [img("cotton-pink-1"), img("cotton-pink-2"), img("cotton-pink-3")],
    isBestSeller: false,
    isTrending: false,
    stock: 48,
  },
  {
    title: "Kanjivaram Silk Saree - Maroon and Gold",
    slug: "kanjivaram-silk-maroon-gold",
    category: "Kanjivaram",
    fabric: "Silk",
    color: "Maroon",
    price: 3999,
    originalPrice: 8499,
    discountPercent: 53,
    rating: 4.9,
    ratingCount: 412,
    description:
      "Traditional Kanjivaram silk saree in deep maroon with a contrasting gold zari border and rich pallu featuring woven peacock motifs. An heirloom piece for life's biggest moments.",
    fabricCare: careInstructions,
    images: [img("kanjivaram-maroon-1"), img("kanjivaram-maroon-2"), img("kanjivaram-maroon-3")],
    isBestSeller: true,
    isTrending: true,
    stock: 12,
  },
  {
    title: "Georgette Party Wear Saree - Wine with Embroidery",
    slug: "georgette-party-wear-wine-embroidery",
    category: "Party Wear",
    fabric: "Georgette",
    color: "Maroon",
    price: 1599,
    originalPrice: 3999,
    discountPercent: 60,
    rating: 4.3,
    ratingCount: 98,
    description:
      "Wine-colored georgette saree with delicate thread embroidery and stone work along the border, completed with a matching embroidered blouse. Effortlessly elevates any festive look.",
    fabricCare: careInstructions,
    images: [img("georgette-wine-1"), img("georgette-wine-2"), img("georgette-wine-3")],
    isBestSeller: false,
    isTrending: false,
    stock: 40,
  },
  {
    title: "Tussar Silk Saree with Hand-Painted Motifs",
    slug: "tussar-silk-hand-painted-saffron",
    category: "Silk",
    fabric: "Tussar Silk",
    color: "Saffron",
    price: 2299,
    originalPrice: 4999,
    discountPercent: 54,
    rating: 4.5,
    ratingCount: 87,
    description:
      "Rustic tussar silk saree in warm saffron tones, hand-painted with traditional Madhubani-inspired motifs. A unique artisanal piece for the connoisseur of handcrafted textiles.",
    fabricCare:
      "Dry clean only. Keep away from moisture during storage. Iron on low heat from reverse side to protect hand-painted design.",
    images: [img("tussar-saffron-1"), img("tussar-saffron-2"), img("tussar-saffron-3")],
    isBestSeller: false,
    isTrending: true,
    stock: 20,
  },
  {
    title: "Chanderi Cotton Saree with Silver Zari",
    slug: "chanderi-cotton-silver-zari-white",
    category: "Cotton",
    fabric: "Chanderi Cotton",
    color: "White",
    price: 1299,
    originalPrice: 2799,
    discountPercent: 54,
    rating: 4.4,
    ratingCount: 134,
    description:
      "Sheer and lightweight Chanderi cotton saree in pristine white with delicate silver zari butis scattered across the body and a woven border. Graceful and versatile.",
    fabricCare:
      "Dry clean recommended. If hand washing, use cold water and mild detergent, avoid wringing. Dry flat in shade.",
    images: [img("chanderi-white-1"), img("chanderi-white-2"), img("chanderi-white-3")],
    isBestSeller: false,
    isTrending: false,
    stock: 30,
  },
  {
    title: "Banarasi Organza Saree - Peach with Floral Weave",
    slug: "banarasi-organza-peach-floral",
    category: "Banarasi",
    fabric: "Organza",
    color: "Peach",
    price: 1999,
    originalPrice: 4299,
    discountPercent: 53,
    rating: 4.2,
    ratingCount: 76,
    description:
      "Lightweight Banarasi organza saree in a soft peach hue with all-over woven floral jaal and a rich contrast border. Ideal for daytime weddings and receptions.",
    fabricCare: careInstructions,
    images: [img("organza-peach-1"), img("organza-peach-2"), img("organza-peach-3")],
    isBestSeller: false,
    isTrending: false,
    stock: 28,
  },
  {
    title: "Bridal Kanjivaram Saree - Red and Gold Heavy Zari",
    slug: "bridal-kanjivaram-red-gold-heavy-zari",
    category: "Kanjivaram",
    fabric: "Silk",
    color: "Red",
    price: 6999,
    originalPrice: 14999,
    discountPercent: 53,
    rating: 4.9,
    ratingCount: 221,
    description:
      "A breathtaking bridal Kanjivaram saree in classic red with heavy gold zari weaving covering the border and pallu. Comes with a matching unstitched blouse piece. The perfect choice for your big day.",
    fabricCare: careInstructions,
    images: [img("bridal-red-1"), img("bridal-red-2"), img("bridal-red-3"), img("bridal-red-4")],
    isBestSeller: true,
    isTrending: true,
    stock: 8,
  },
  {
    title: "Printed Cotton Saree - Floral Summer Collection",
    slug: "printed-cotton-floral-summer-yellow",
    category: "Cotton",
    fabric: "Cotton",
    color: "Yellow",
    price: 599,
    originalPrice: 1299,
    discountPercent: 54,
    rating: 4.1,
    ratingCount: 410,
    description:
      "Cheerful yellow cotton saree with an all-over floral print, designed for comfortable everyday wear. Comes with a matching plain blouse piece.",
    fabricCare:
      "Machine washable. Wash separately for first 2 washes. Dry in shade to prevent color fading. Iron on medium heat.",
    images: [img("printed-yellow-1"), img("printed-yellow-2"), img("printed-yellow-3")],
    isBestSeller: true,
    isTrending: false,
    stock: 75,
  },
  {
    title: "Silk Saree with Sequin Pallu - Party Edit",
    slug: "silk-sequin-pallu-navy",
    category: "Party Wear",
    fabric: "Silk",
    color: "Navy",
    price: 2199,
    originalPrice: 4799,
    discountPercent: 54,
    rating: 4.3,
    ratingCount: 65,
    description:
      "Navy blue silk saree featuring a heavily sequinned pallu and border, balanced by a minimal plain body. Pairs beautifully with statement jewelry for evening functions.",
    fabricCare: careInstructions,
    images: [img("silk-navy-1"), img("silk-navy-2"), img("silk-navy-3")],
    isBestSeller: false,
    isTrending: true,
    stock: 32,
  },
];
