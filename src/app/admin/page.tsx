
import Link from "next/link";
import {
  ChartNoAxesCombined,
  ShoppingBag,
  Users,
  Utensils,
  Settings,
} from "lucide-react";
import { requireAdmin } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
  await requireAdmin();

  const [totalMenuItems, totalOrders, totalCustomers] =
    await Promise.all([
      prisma.menuItem.count(),
      prisma.order.count(),
      prisma.user.count({
        where: { role: "CUSTOMER" },
      }),
    ]);

  const stats = [
    { title: "Menu Items", value: totalMenuItems },
    { title: "Total Orders", value: totalOrders },
    { title: "Customers", value: totalCustomers },
  ];

  const modules = [
    {
      title: "Menu Management",
      description: "Add, edit, view and delete restaurant food items.",
      href: "/admin/menu",
      icon: Utensils,
    },
    {
      title: "Order Management",
      description: "View customer orders and update their status.",
      href: "/admin/orders",
      icon: ShoppingBag,
    },
    {
      title: "Customer Management",
      description: "View registered customers and their order history.",
      href: "/admin/customers",
      icon: Users,
    },
    {
      title: "Sales & Reports",
      description: "Review restaurant revenue, sales and order statistics.",
      href: "/admin/reports",
      icon: ChartNoAxesCombined,
    },
    {
      title: "Settings",
      description: "Manage restaurant administration settings.",
      href: "/admin/settings",
      icon: Settings,
    },
  ];

  return (
    <main className="min-h-screen bg-[#101010] p-6 text-[#F5F1E8] md:p-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm tracking-widest text-[#D4AF37]">
              GOLDENPLATE MANAGEMENT
            </p>
            <h1 className="mt-2 text-3xl font-bold">
              Admin Dashboard
            </h1>
            <p className="mt-2 text-gray-400">
              Manage your restaurant operations.
            </p>
          </div>

          <Link
            href="/"
            className="rounded-lg border border-[#D4AF37] px-5 py-3 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black"
          >
            Visit Website
          </Link>
        </div>

        <section className="mt-10 grid gap-6 md:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="rounded-2xl border border-[#D4AF37]/30 bg-[#1B1B1B] p-7"
            >
              <p className="text-gray-400">{stat.title}</p>
              <p className="mt-4 text-4xl font-bold text-[#D4AF37]">
                {stat.value}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-10">
          <h2 className="mb-6 text-2xl font-bold">Management Modules</h2>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {modules.map((module) => {
              const Icon = module.icon;

              return (
                <Link
                  key={module.href}
                  href={module.href}
                  className="rounded-2xl border border-white/10 bg-[#1B1B1B] p-8 transition hover:border-[#D4AF37]"
                >
                  <Icon size={30} className="text-[#D4AF37]" />

                  <h3 className="mt-5 text-xl font-bold text-[#D4AF37]">
                    {module.title}
                  </h3>

                  <p className="mt-3 text-gray-400">
                    {module.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
