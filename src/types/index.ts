export type Product = {
  id: number;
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
  createdAt: string;
};

export type CartItem = {
  productId: number;
  title: string;
  slug: string;
  image: string;
  price: number;
  originalPrice: number;
  quantity: number;
};

export type OrderItem = {
  productId: number;
  title: string;
  image: string;
  price: number;
  quantity: number;
};

export type Order = {
  id: number;
  customerName: string;
  mobileNumber: string;
  address: string;
  pincode: string;
  paymentMethod: "COD" | "UPI";
  items: OrderItem[];
  totalAmount: number;
  status: "Pending" | "Shipped" | "Delivered";
  createdAt: string;
};

export const CATEGORIES = ["Banarasi", "Kanjivaram", "Cotton", "Silk", "Party Wear"] as const;
export const FABRICS = ["Silk", "Cotton", "Georgette", "Linen", "Chanderi Cotton", "Tussar Silk", "Organza"] as const;
export const COLORS = ["Maroon", "Gold", "Blue", "Black", "Green", "Pink", "Red", "Saffron", "White", "Peach", "Yellow", "Navy"] as const;
