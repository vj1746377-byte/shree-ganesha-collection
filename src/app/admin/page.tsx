"use client";

import { useEffect, useState } from "react";
import { Order } from "@/types";
import { formatPrice } from "@/lib/utils";
import { Package, Phone, MapPin, Loader2 } from "lucide-react";

const STATUS_OPTIONS: Order["status"][] = ["Pending", "Shipped", "Delivered"];

const STATUS_COLORS: Record<Order["status"], string> = {
  Pending: "bg-yellow-100 text-yellow-800",
  Shipped: "bg-blue-100 text-blue-800",
  Delivered: "bg-green-100 text-green-800",
};

export default function AdminPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>("All");

  useEffect(() => {
    fetchOrders();
  }, []);

  function fetchOrders() {
    setLoading(true);
    fetch("/api/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data.orders || []))
      .finally(() => setLoading(false));
  }

  async function updateStatus(orderId: number, status: Order["status"]) {
    setUpdatingId(orderId);
    try {
      await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status } : o))
      );
    } finally {
      setUpdatingId(null);
    }
  }

  const filteredOrders =
    filterStatus === "All" ? orders : orders.filter((o) => o.status === filterStatus);

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "Pending").length,
    shipped: orders.filter((o) => o.status === "Shipped").length,
    delivered: orders.filter((o) => o.status === "Delivered").length,
    revenue: orders.reduce((sum, o) => sum + o.totalAmount, 0),
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="font-display text-2xl sm:text-3xl text-maroon mb-1">
        Admin Dashboard
      </h1>
      <p className="text-sm text-gray-500 mb-6">
        Shree Ganesha Collection — Order Management
      </p>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
        {[
          { label: "Total Orders", value: stats.total },
          { label: "Pending", value: stats.pending },
          { label: "Shipped", value: stats.shipped },
          { label: "Delivered", value: stats.delivered },
          { label: "Revenue", value: formatPrice(stats.revenue) },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white border border-gold-light/40 rounded-xl p-4 text-center"
          >
            <div className="text-xl font-bold text-maroon">{stat.value}</div>
            <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-4 overflow-x-auto">
        {["All", ...STATUS_OPTIONS].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap border ${
              filterStatus === status
                ? "bg-maroon text-white border-maroon"
                : "border-gold-light text-maroon"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="w-8 h-8 animate-spin text-maroon" />
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <Package className="w-12 h-12 mx-auto mb-2 text-maroon/40" />
          No orders found.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white border border-gold-light/40 rounded-xl p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <div className="font-semibold text-maroon">
                    Order #{order.id}
                  </div>
                  <div className="text-xs text-gray-500">
                    {new Date(order.createdAt).toLocaleString("en-IN")}
                  </div>
                </div>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${STATUS_COLORS[order.status]}`}
                >
                  {order.status}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-3 text-sm">
                <div className="flex flex-col gap-1">
                  <div className="font-medium text-maroon">{order.customerName}</div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Phone className="w-3.5 h-3.5" /> {order.mobileNumber}
                  </div>
                  <div className="flex items-start gap-1 text-gray-600">
                    <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    <span>
                      {order.address}, {order.pincode}
                    </span>
                  </div>
                  <div className="text-gray-600">
                    Payment: <span className="font-medium">{order.paymentMethod}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  {order.items.map((item) => (
                    <div key={item.productId} className="flex justify-between text-gray-700">
                      <span className="line-clamp-1 pr-2">
                        {item.title} × {item.quantity}
                      </span>
                      <span className="font-medium shrink-0">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between font-bold text-maroon border-t border-gold-light/40 pt-1 mt-1">
                    <span>Total</span>
                    <span>{formatPrice(order.totalAmount)}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm text-gray-500">Update Status:</span>
                {STATUS_OPTIONS.map((status) => (
                  <button
                    key={status}
                    disabled={updatingId === order.id || order.status === status}
                    onClick={() => updateStatus(order.id, status)}
                    className={`text-xs font-medium px-3 py-1.5 rounded-full border transition disabled:opacity-50 ${
                      order.status === status
                        ? "bg-maroon text-white border-maroon"
                        : "border-gold-light text-maroon hover:bg-offwhite"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
