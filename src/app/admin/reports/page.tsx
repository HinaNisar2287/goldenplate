
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  BarChart3,
  RefreshCw,
  ShoppingBag,
  CheckCircle2,
  Clock,
  Truck,
  XCircle,
  Wallet,
  CalendarDays,
} from "lucide-react";

type ReportData = {
  totalOrders: number;
  completedOrders: number;
  pendingOrders: number;
  processingOrders: number;
  cancelledOrders: number;
  totalRevenue: number;
  dailySales: {
    date: string;
    revenue: number;
    orders: number;
  }[];
  recentOrders: {
    id: string;
    status: string;
    total: number;
    createdAt: string;
    customerName: string | null;
    customerEmail: string;
  }[];
};

const money = (amount: number) =>
  `Rs. ${amount.toLocaleString("en-PK", {
    maximumFractionDigits: 2,
  })}`;

const statusColors: Record<string, string> = {
  PENDING: "text-yellow-400 bg-yellow-400/10",
  PROCESSING: "text-blue-400 bg-blue-400/10",
  COMPLETED: "text-green-400 bg-green-400/10",
  CANCELLED: "text-red-400 bg-red-400/10",
};

export default function ReportsPage() {
  const [data, setData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadReports = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/admin/reports", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load reports.");
      }

      setData(result.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  const stats = [
    {
      label: "Total Orders",
      value: data?.totalOrders ?? 0,
      icon: ShoppingBag,
      color: "text-white",
    },
    {
      label: "Completed Orders",
      value: data?.completedOrders ?? 0,
      icon: CheckCircle2,
      color: "text-green-400",
    },
    {
      label: "Pending Orders",
      value: data?.pendingOrders ?? 0,
      icon: Clock,
      color: "text-yellow-400",
    },
    {
      label: "Processing Orders",
      value: data?.processingOrders ?? 0,
      icon: Truck,
      color: "text-blue-400",
    },
    {
      label: "Cancelled Orders",
      value: data?.cancelledOrders ?? 0,
      icon: XCircle,
      color: "text-red-400",
    },
  ];

  const maxRevenue = Math.max(
    ...(data?.dailySales.map((day) => day.revenue) ?? [0]),
    1
  );

  return (
    <main className="min-h-screen bg-[#101010] p-4 text-white sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-[#D4AF37]">GOLDENPLATE ADMIN</p>
            <h1 className="mt-2 text-3xl font-bold">
              Sales & Reports
            </h1>
            <p className="mt-2 text-sm text-gray-400">
              Business performance and order analytics
            </p>
          </div>

          <button
            onClick={loadReports}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-[#D4AF37]/40 px-4 py-2 text-sm text-[#D4AF37] hover:bg-[#D4AF37]/10 disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </header>

        {error && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-300">
            {error}
          </div>
        )}

        {loading && !data ? (
          <div className="rounded-xl border border-white/10 p-10 text-center text-gray-400">
            Loading sales reports...
          </div>
        ) : data ? (
          <>
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <div className="rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#292213] to-[#171717] p-6 sm:col-span-2 xl:col-span-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-300">
                    Completed Order Revenue
                  </p>
                  <Wallet className="text-[#D4AF37]" />
                </div>
                <p className="mt-5 text-3xl font-bold text-[#D4AF37]">
                  {money(data.totalRevenue)}
                </p>
                <p className="mt-2 text-xs text-gray-400">
                  Revenue from completed orders only
                </p>
              </div>

              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-[#181818] p-6"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-400">
                        {stat.label}
                      </p>
                      <Icon className={stat.color} size={21} />
                    </div>
                    <p className="mt-5 text-3xl font-bold">
                      {stat.value.toLocaleString()}
                    </p>
                  </div>
                );
              })}
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#181818] p-6">
              <div className="mb-6 flex items-center gap-3">
                <BarChart3 className="text-[#D4AF37]" />
                <div>
                  <h2 className="text-lg font-semibold">
                    Seven-Day Sales Summary
                  </h2>
                  <p className="text-xs text-gray-400">
                    Completed orders by order creation date
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {data.dailySales.map((day) => (
                  <div key={day.date}>
                    <div className="mb-2 flex flex-wrap justify-between gap-2 text-sm">
                      <span className="text-gray-300">
                        {new Date(
                          `${day.date}T00:00:00`
                        ).toLocaleDateString("en-PK", {
                          day: "numeric",
                          month: "short",
                        })}
                      </span>
                      <span className="text-[#D4AF37]">
                        {money(day.revenue)} · {day.orders} orders
                      </span>
                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full bg-[#D4AF37] transition-all"
                        style={{
                          width: `${(day.revenue / maxRevenue) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#181818]">
              <div className="flex items-center gap-3 border-b border-white/10 p-6">
                <CalendarDays className="text-[#D4AF37]" />
                <h2 className="text-lg font-semibold">Recent Orders</h2>
              </div>

              {data.recentOrders.length === 0 ? (
                <p className="p-8 text-center text-gray-400">
                  No orders found.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[650px] text-left text-sm">
                    <thead className="bg-white/5 text-gray-400">
                      <tr>
                        <th className="p-4">Order ID</th>
                        <th className="p-4">Customer</th>
                        <th className="p-4">Date</th>
                        <th className="p-4">Total</th>
                        <th className="p-4">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.recentOrders.map((order) => (
                        <tr
                          key={order.id}
                          className="border-t border-white/5"
                        >
                          <td className="p-4 font-mono text-xs text-[#D4AF37]">
                            {order.id.slice(0, 10)}
                          </td>
                          <td className="p-4">
                            <p>{order.customerName || "Customer"}</p>
                            <p className="text-xs text-gray-500">
                              {order.customerEmail}
                            </p>
                          </td>
                          <td className="p-4 text-gray-400">
                            {new Date(order.createdAt).toLocaleDateString(
                              "en-PK"
                            )}
                          </td>
                          <td className="p-4 font-medium">
                            {money(order.total)}
                          </td>
                          <td className="p-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs ${
                                statusColors[order.status] ??
                                "bg-white/10 text-gray-300"
                              }`}
                            >
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        ) : null}
      </div>
    </main>
  );
}
