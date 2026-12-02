
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  RefreshCw,
  ShoppingBag,
  User,
  MapPin,
  Clock,
  CalendarDays,
  Package,
} from "lucide-react";

type OrderStatus =
  | "PENDING"
  | "PROCESSING"
  | "COMPLETED"
  | "CANCELLED";

type AdminOrder = {
  id: string;
  status: OrderStatus;
  total: string;
  contactPhone: string;
  deliveryAddress: string;
  deliveryDate: string;
  preferredTime: string;
  orderNotes: string | null;
  createdAt: string;
  customer: {
    id: string;
    name: string | null;
    email: string;
    whatsappNumber: string | null;
  };
  items: {
    id: string;
    quantity: number;
    unitPrice: string;
    menuItem: {
      id: string;
      name: string;
      image: string | null;
      category: string;
    };
  }[];
};

const statuses: OrderStatus[] = [
  "PENDING",
  "PROCESSING",
  "COMPLETED",
  "CANCELLED",
];

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatCurrency(value: string) {
  return `Rs. ${Number(value).toLocaleString("en-PK")}`;
}

function statusStyle(status: OrderStatus) {
  switch (status) {
    case "COMPLETED":
      return "border-green-500/30 bg-green-500/10 text-green-400";
    case "PROCESSING":
      return "border-blue-500/30 bg-blue-500/10 text-blue-400";
    case "CANCELLED":
      return "border-red-500/30 bg-red-500/10 text-red-400";
    default:
      return "border-yellow-500/30 bg-yellow-500/10 text-yellow-400";
  }
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState("ALL");

  const loadOrders = useCallback(async () => {
    try {
      setError("");

      const response = await fetch("/api/admin/orders", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load orders.");
      }

      setOrders(data.orders || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  async function updateStatus(orderId: string, status: OrderStatus) {
    try {
      setUpdatingId(orderId);
      setError("");
      setMessage("");

      const response = await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ orderId, status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to update order.");
      }

      setOrders((current) =>
        current.map((order) =>
          order.id === orderId
            ? { ...order, status: data.order.status }
            : order
        )
      );

      setMessage("Order status updated successfully.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setUpdatingId(null);
    }
  }

  const filteredOrders =
    filter === "ALL"
      ? orders
      : orders.filter((order) => order.status === filter);

  const pendingCount = orders.filter(
    (order) => order.status === "PENDING"
  ).length;

  const processingCount = orders.filter(
    (order) => order.status === "PROCESSING"
  ).length;

  const completedCount = orders.filter(
    (order) => order.status === "COMPLETED"
  ).length;

  return (
    <main className="min-h-screen p-5 text-[#F5F1E8] md:p-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm tracking-widest text-[#D4AF37]">
              GOLDENPLATE MANAGEMENT
            </p>
            <h1 className="mt-2 text-3xl font-bold">
              Order Management
            </h1>
            <p className="mt-2 text-gray-400">
              Manage customer orders and update their status.
            </p>
          </div>

          <button
            onClick={loadOrders}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-[#D4AF37]/40 px-4 py-3 text-sm text-[#D4AF37] hover:bg-[#D4AF37]/10 disabled:opacity-50"
          >
            <RefreshCw size={17} />
            Refresh Orders
          </button>
        </div>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Orders", value: orders.length, icon: ShoppingBag },
            { label: "Pending", value: pendingCount, icon: Clock },
            { label: "Processing", value: processingCount, icon: Package },
            { label: "Completed", value: completedCount, icon: CalendarDays },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-[#1B1B1B] p-5"
              >
                <Icon className="text-[#D4AF37]" size={24} />
                <p className="mt-4 text-sm text-gray-400">{stat.label}</p>
                <p className="mt-2 text-3xl font-bold text-[#D4AF37]">
                  {stat.value}
                </p>
              </div>
            );
          })}
        </section>

        <div className="mt-8 flex flex-wrap gap-2">
          {["ALL", ...statuses].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`rounded-lg px-4 py-2 text-sm transition ${
                filter === status
                  ? "bg-[#D4AF37] font-semibold text-black"
                  : "border border-white/10 text-gray-400 hover:border-[#D4AF37]"
              }`}
            >
              {status === "ALL" ? "All Orders" : status}
            </button>
          ))}
        </div>

        {message && (
          <p className="mt-5 rounded-lg border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-400">
            {message}
          </p>
        )}

        {error && (
          <p className="mt-5 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </p>
        )}

        {loading ? (
          <div className="py-20 text-center text-gray-400">
            Loading customer orders...
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="mt-8 rounded-xl border border-white/10 bg-[#1B1B1B] p-12 text-center">
            <ShoppingBag
              size={42}
              className="mx-auto text-[#D4AF37]"
            />
            <h2 className="mt-4 text-xl font-semibold">
              No orders found
            </h2>
            <p className="mt-2 text-gray-400">
              Orders matching this filter will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-5">
            {filteredOrders.map((order) => (
              <article
                key={order.id}
                className="overflow-hidden rounded-xl border border-white/10 bg-[#1B1B1B]"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-5">
                  <div>
                    <p className="text-xs text-gray-500">ORDER ID</p>
                    <p className="mt-1 break-all font-semibold text-[#D4AF37]">
                      {order.id}
                    </p>
                    <p className="mt-2 text-xs text-gray-400">
                      Placed: {formatDate(order.createdAt)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyle(order.status)}`}
                    >
                      {order.status}
                    </span>

                    <select
                      value={order.status}
                      disabled={updatingId === order.id}
                      onChange={(event) =>
                        updateStatus(
                          order.id,
                          event.target.value as OrderStatus
                        )
                      }
                      className="rounded-lg border border-[#D4AF37]/40 bg-[#101010] px-3 py-2 text-sm text-white outline-none disabled:opacity-50"
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>

                    {updatingId === order.id && (
                      <span className="text-xs text-gray-400">
                        Updating...
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid gap-6 p-5 lg:grid-cols-2">
                  <div>
                    <h3 className="flex items-center gap-2 font-semibold text-[#D4AF37]">
                      <User size={18} /> Customer Information
                    </h3>

                    <div className="mt-4 space-y-2 text-sm text-gray-300">
                      <p>
                        Name: {order.customer.name || "Not provided"}
                      </p>
                      <p>Email: {order.customer.email}</p>
                      <p>Phone: {order.contactPhone}</p>
                      <p>
                        WhatsApp:{" "}
                        {order.customer.whatsappNumber || "Not provided"}
                      </p>
                    </div>

                    <h3 className="mt-6 flex items-center gap-2 font-semibold text-[#D4AF37]">
                      <MapPin size={18} /> Delivery Information
                    </h3>

                    <div className="mt-4 space-y-2 text-sm text-gray-300">
                      <p>Address: {order.deliveryAddress}</p>
                      <p>Delivery date: {formatDate(order.deliveryDate)}</p>
                      <p>Preferred time: {order.preferredTime}</p>
                      {order.orderNotes && (
                        <p>Notes: {order.orderNotes}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#D4AF37]">
                      Ordered Items
                    </h3>

                    <div className="mt-4 space-y-3">
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-3 rounded-lg bg-[#101010] p-3"
                        >
                          <div className="min-w-0">
                            <p className="font-medium">
                              {item.menuItem.name}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                              {item.menuItem.category} · Qty: {item.quantity}
                            </p>
                          </div>

                          <p className="shrink-0 text-sm text-[#D4AF37]">
                            {formatCurrency(
                              String(Number(item.unitPrice) * item.quantity)
                            )}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="font-semibold">Order Total</span>
                      <span className="text-xl font-bold text-[#D4AF37]">
                        {formatCurrency(order.total)}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
