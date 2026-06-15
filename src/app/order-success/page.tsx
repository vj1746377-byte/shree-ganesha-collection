"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 flex flex-col items-center text-center gap-4">
      <CheckCircle2 className="w-20 h-20 text-green-600" />
      <h1 className="font-display text-2xl sm:text-3xl text-maroon">
        Order Placed Successfully!
      </h1>
      <p className="text-gray-600">
        Thank you for shopping with Shree Ganesha Collection. Your order
        {orderId && (
          <>
            {" "}
            <span className="font-semibold text-maroon">#{orderId}</span>
          </>
        )}{" "}
        has been received and is being processed.
      </p>
      <p className="text-sm text-gray-500">
        We will contact you on your registered mobile number for delivery updates.
      </p>
      <div className="flex flex-wrap gap-3 mt-4">
        <Link
          href="/products"
          className="bg-maroon text-white px-6 py-3 rounded-full font-medium hover:bg-maroon-dark transition"
        >
          Continue Shopping
        </Link>
        <Link
          href="/"
          className="border border-gold-light text-maroon px-6 py-3 rounded-full font-medium hover:bg-offwhite transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="max-w-2xl mx-auto px-4 py-16 text-center">Loading...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}
