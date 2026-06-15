"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Truck, Smartphone, Loader2 } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const { items, totalPrice, totalOriginalPrice, totalItems, clearCart } = useCart();
  const router = useRouter();

  const [form, setForm] = useState({
    customerName: "",
    mobileNumber: "",
    address: "",
    pincode: "",
  });
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "UPI">("COD");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const savings = totalOriginalPrice - totalPrice;

  function validate() {
    const newErrors: Record<string, string> = {};
    if (!form.customerName.trim()) newErrors.customerName = "Name is required";
    if (!/^\d{10}$/.test(form.mobileNumber))
      newErrors.mobileNumber = "Enter a valid 10-digit mobile number";
    if (!form.address.trim()) newErrors.address = "Shipping address is required";
    if (!/^\d{6}$/.test(form.pincode)) newErrors.pincode = "Enter a valid 6-digit pincode";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          paymentMethod,
          items: items.map((i) => ({
            productId: i.productId,
            title: i.title,
            image: i.image,
            price: i.price,
            quantity: i.quantity,
          })),
          totalAmount: totalPrice,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Something went wrong. Please try again.");
        setSubmitting(false);
        return;
      }

      clearCart();
      router.push(`/order-success?orderId=${data.orderId}`);
    } catch {
      alert("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="font-display text-2xl text-maroon mb-2">Your cart is empty</h1>
        <p className="text-gray-500">Add some sarees to your cart before checking out.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h1 className="font-display text-2xl sm:text-3xl text-maroon mb-6">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Shipping form */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-white border border-gold-light/40 rounded-xl p-5">
            <h2 className="font-display text-xl text-maroon mb-4">Shipping Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1 sm:col-span-2">
                <label className="text-sm font-medium text-maroon">Full Name</label>
                <input
                  type="text"
                  value={form.customerName}
                  onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  className="border border-gold-light rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                  placeholder="Enter your full name"
                />
                {errors.customerName && (
                  <span className="text-xs text-red-600">{errors.customerName}</span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-maroon">Mobile Number</label>
                <input
                  type="tel"
                  value={form.mobileNumber}
                  onChange={(e) =>
                    setForm({ ...form, mobileNumber: e.target.value.replace(/\D/g, "").slice(0, 10) })
                  }
                  className="border border-gold-light rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                  placeholder="10-digit mobile number"
                />
                {errors.mobileNumber && (
                  <span className="text-xs text-red-600">{errors.mobileNumber}</span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-maroon">Pincode</label>
                <input
                  type="text"
                  value={form.pincode}
                  onChange={(e) =>
                    setForm({ ...form, pincode: e.target.value.replace(/\D/g, "").slice(0, 6) })
                  }
                  className="border border-gold-light rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                  placeholder="6-digit pincode"
                />
                {errors.pincode && (
                  <span className="text-xs text-red-600">{errors.pincode}</span>
                )}
              </div>

              <div className="flex flex-col gap-1 sm:col-span-2">
                <label className="text-sm font-medium text-maroon">Shipping Address</label>
                <textarea
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  rows={3}
                  className="border border-gold-light rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none"
                  placeholder="House no, street, locality, city, state"
                />
                {errors.address && (
                  <span className="text-xs text-red-600">{errors.address}</span>
                )}
              </div>
            </div>
          </div>

          {/* Payment options */}
          <div className="bg-white border border-gold-light/40 rounded-xl p-5">
            <h2 className="font-display text-xl text-maroon mb-4">Payment Method</h2>
            <div className="flex flex-col gap-3">
              <label
                className={`flex items-center gap-3 border rounded-lg p-3 cursor-pointer ${
                  paymentMethod === "COD" ? "border-maroon bg-offwhite" : "border-gold-light"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "COD"}
                  onChange={() => setPaymentMethod("COD")}
                  className="accent-maroon"
                />
                <Truck className="w-5 h-5 text-maroon" />
                <div>
                  <div className="font-medium text-sm">Cash on Delivery (COD)</div>
                  <div className="text-xs text-gray-500">Pay when your order arrives</div>
                </div>
              </label>

              <label
                className={`flex items-center gap-3 border rounded-lg p-3 cursor-pointer ${
                  paymentMethod === "UPI" ? "border-maroon bg-offwhite" : "border-gold-light"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "UPI"}
                  onChange={() => setPaymentMethod("UPI")}
                  className="accent-maroon"
                />
                <Smartphone className="w-5 h-5 text-maroon" />
                <div>
                  <div className="font-medium text-sm">UPI / Online Payment</div>
                  <div className="text-xs text-gray-500">
                    Pay via GPay, PhonePe, Paytm & more (mock)
                  </div>
                </div>
              </label>

              {paymentMethod === "UPI" && (
                <div className="text-xs text-gray-500 bg-offwhite border border-gold-light/40 rounded-lg p-3">
                  This is a demo store. No real payment will be processed. Your
                  order will be recorded as &quot;UPI&quot; and marked Pending
                  for the shop owner to confirm.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Order summary */}
        <div className="bg-white border border-gold-light/40 rounded-xl p-5 h-fit sticky top-24">
          <h2 className="font-display text-xl text-maroon mb-4">Order Summary</h2>

          <div className="flex flex-col gap-3 max-h-64 overflow-y-auto mb-4">
            {items.map((item) => (
              <div key={item.productId} className="flex gap-3">
                <div className="relative w-14 h-18 shrink-0 rounded-lg overflow-hidden bg-offwhite">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium line-clamp-2">{item.title}</p>
                  <p className="text-xs text-gray-500">
                    Qty: {item.quantity} × {formatPrice(item.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <hr className="border-gold-light/50 mb-3" />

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
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-5 bg-maroon text-white py-3 rounded-full font-medium hover:bg-maroon-dark transition disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            {paymentMethod === "COD" ? "Place Order (COD)" : "Pay & Place Order"}
          </button>
        </div>
      </form>
    </div>
  );
}
