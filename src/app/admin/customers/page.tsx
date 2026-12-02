
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Users,
  RefreshCw,
  Search,
  Mail,
  Phone,
  ShoppingBag,
  CalendarDays,
  UserRound,
} from "lucide-react";

type Customer = {
  id: string;
  name: string | null;
  email: string;
  whatsappNumber: string | null;
  createdAt: string;
  totalOrders: number;
};

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const loadCustomers = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/customers", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load customers.");
      }

      setCustomers(result.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCustomers();
  }, [loadCustomers]);

  const filteredCustomers = customers.filter((customer) => {
    const searchableText = [
      customer.name || "",
      customer.email,
      customer.whatsappNumber || "",
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(search.toLowerCase());
  });

  const totalOrders = customers.reduce(
    (total, customer) => total + customer.totalOrders,
    0
  );

  const customersWithOrders = customers.filter(
    (customer) => customer.totalOrders > 0
  ).length;

  return (
    <main className="min-h-screen bg-[#101010] px-4 py-8 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
              GoldenPlate Administration
            </p>

            <h1 className="text-3xl font-bold sm:text-4xl">
              Customer Management
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              View and manage your registered restaurant customers.
            </p>
          </div>

          <button
            onClick={loadCustomers}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-[#D4AF37]/40 px-4 py-3 text-sm hover:bg-[#D4AF37]/10 disabled:opacity-50"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#181818] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">Total Customers</p>
              <Users className="text-[#D4AF37]" />
            </div>
            <p className="mt-3 text-3xl font-bold">{customers.length}</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#181818] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">Customers With Orders</p>
              <UserRound className="text-green-400" />
            </div>
            <p className="mt-3 text-3xl font-bold">
              {customersWithOrders}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#181818] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">Total Orders</p>
              <ShoppingBag className="text-[#D4AF37]" />
            </div>
            <p className="mt-3 text-3xl font-bold">{totalOrders}</p>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-white/10 bg-[#181818] px-4">
          <Search size={19} className="text-gray-500" />

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by customer name, email or WhatsApp..."
            className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-gray-500"
          />
        </div>

        {/* Error */}
        {error && (
          <div className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="py-20 text-center text-gray-400">
            Loading customer records...
          </div>
        ) : filteredCustomers.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-[#181818] py-20 text-center">
            <Users
              size={42}
              className="mx-auto mb-4 text-[#D4AF37]"
            />
            <h2 className="font-semibold">No customers found</h2>
            <p className="mt-2 text-sm text-gray-500">
              Registered customer records will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#181818]">
            <table className="w-full min-w-[850px] text-left">
              <thead className="border-b border-white/10 bg-[#202020] text-xs uppercase text-gray-400">
                <tr>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">WhatsApp</th>
                  <th className="p-4">Registered</th>
                  <th className="p-4">Total Orders</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr
                    key={customer.id}
                    className="border-b border-white/5 hover:bg-white/[0.03]"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37]/10 text-[#D4AF37]">
                          <UserRound size={19} />
                        </div>

                        <div>
                          <p className="font-semibold">
                            {customer.name || "Unnamed Customer"}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            ID: {customer.id.slice(0, 8)}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Mail size={15} className="text-gray-500" />
                        {customer.email}
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Phone size={15} className="text-gray-500" />
                        {customer.whatsappNumber || "Not provided"}
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <CalendarDays
                          size={15}
                          className="text-gray-500"
                        />
                        {new Date(customer.createdAt).toLocaleDateString(
                          "en-PK",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </div>
                    </td>

                    <td className="p-4">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37]/10 px-3 py-1 text-sm font-semibold text-[#D4AF37]">
                        <ShoppingBag size={14} />
                        {customer.totalOrders}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p className="mt-5 text-xs text-gray-500">
          Showing {filteredCustomers.length} of {customers.length} registered
          customers.
        </p>
      </div>
    </main>
  );
}
