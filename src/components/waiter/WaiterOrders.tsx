
"use client";

import { useState } from "react";
import { CheckCircle, Clock, Loader2 } from "lucide-react";

type WaiterOrder = {
  id: string;
  status: string;
  total: number;
  customerName: string;
  customerEmail: string;
  createdAt: string;
  items: {
    name: string;
    quantity: number;
  }[];
};

export default function WaiterOrders({
  initialOrders,
}: {
  initialOrders: WaiterOrder[];
}) {
  const [orders, setOrders] = useState(initialOrders);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function completeOrder(id: string) {
    setLoadingId(id);
    setError("");

    try {
      const response = await fetch("/api/waiter/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: id,
          status: "COMPLETED",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not complete order");
      }

      setOrders((current) =>
        current.map((order) =>
          order.id === id
            ? { ...order, status: "COMPLETED" }
            : order
        )
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <div className="space-y-6">
      {error && (
        <p className="rounded-lg bg-red-900/30 p-3 text-red-300">
          {error}
        </p>
      )}

      {orders.length === 0 ? (
        <p className="rounded-xl border border-white/10 p-6 text-gray-400">
          No orders available.
        </p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-xl border border-[#D4AF37]/20 bg-[#191919] p-5"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <span className="font-semibold text-[#D4AF37]">
                  Order #{order.id.slice(-6)}
                </span>

                <span className="rounded-full bg-white/10 px-3 py-1 text-xs">
                  {order.status}
                </span>
              </div>

              <p className="text-white">{order.customerName}</p>
              <p className="text-sm text-gray-400">
                {order.customerEmail}
              </p>

              <div className="my-4 border-t border-white/10 pt-4">
                <p className="mb-2 font-medium">Order Items</p>

                {order.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between py-1 text-sm text-gray-300"
                  >
                    <span>{item.name}</span>
                    <span>× {item.quantity}</span>
                  </div>
                ))}
              </div>

              <p className="mb-4 font-semibold text-[#D4AF37]">
                Total: Rs. {order.total.toLocaleString("en-PK")}
              </p>

              {order.status === "COMPLETED" ? (
                <div className="flex items-center gap-2 text-green-400">
                  <CheckCircle size={18} />
                  <span>Completed</span>
                </div>
              ) : order.status === "CANCELLED" ? (
                <p className="text-red-400">Cancelled order</p>
              ) : (
                <button
                  onClick={() => completeOrder(order.id)}
                  disabled={loadingId !== null}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-3 font-semibold text-black hover:bg-[#e8c75a] disabled:opacity-50"
                >
                  {loadingId === order.id ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <CheckCircle size={18} />
                  )}
                  Mark Completed
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
