
import Link from "next/link";
import {
  ChartNoAxesCombined,
  ShoppingBag,
  Users,
  Utensils,
  Settings,
  LayoutDashboard,
  ExternalLink,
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
      title: "Dashboard",
      href: "/admin",
      icon: LayoutDashboard,
    },
    {
      title: "Menu Management",
      href: "/admin/menu",
      icon: Utensils,
    },
    {
      title: "Order Management",
      href: "/admin/orders",
      icon: ShoppingBag,
    },
    {
      title: "Customer Management",
      href: "/admin/customers",
      icon: Users,
    },
    {
      title: "Sales & Reports",
      href: "/admin/reports",
      icon: ChartNoAxesCombined,
    },
    {
      title: "Settings",
      href: "/admin/settings",
      icon: Settings,
    },
  ];

  return (
    <div className="min-h-screen bg-[#101010] text-[#F5F1E8] md:flex">

      {/* Sidebar */}
      <aside className="w-full border-b border-[#D4AF37]/20 bg-[#171717] md:fixed md:inset-y-0 md:left-0 md:w-72 md:border-b-0 md:border-r">
        <div className="border-b border-white/10 p-6">
          <h1 className="text-2xl font-bold tracking-wider text-[#D4AF37]">
            GOLDENPLATE
          </h1>
          <p className="mt-2 text-xs tracking-widest text-gray-400">
            ADMINISTRATION
          </p>
        </div>

        <nav className="flex gap-2 overflow-x-auto p-4 md:flex-col">
          {modules.map((module) => {
            const Icon = module.icon;
            const isDashboard = module.href === "/admin";

            return (
              <Link
                key={module.href}
                href={module.href}
                className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 transition ${
                  isDashboard
                    ? "bg-[#D4AF37] font-semibold text-black"
                    : "text-gray-300 hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]"
                }`}
              >
                <Icon size={20} />
                <span className="text-sm">{module.title}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden border-t border-white/10 p-4 md:block">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-400 transition hover:text-[#D4AF37]"
          >
            <ExternalLink size={19} />
            <span className="text-sm">Visit Website</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1 p-5 md:ml-72 md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm tracking-widest text-[#D4AF37]">
              GOLDENPLATE MANAGEMENT
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              Admin Dashboard
            </h2>

            <p className="mt-2 text-gray-400">
              Manage your restaurant operations from one place.
            </p>
          </div>

          <Link
            href="/"
            className="rounded-lg border border-[#D4AF37] px-5 py-3 text-sm text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black"
          >
            Visit Website
          </Link>
        </div>

        {/* Statistics */}
        <section className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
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

        <section className="mt-10 rounded-2xl border border-white/10 bg-[#1B1B1B] p-7">
          <h3 className="text-xl font-bold text-[#D4AF37]">
            Welcome to GoldenPlate Admin
          </h3>

          <p className="mt-3 leading-7 text-gray-400">
            Select a management module from the sidebar to manage
            your restaurant. You can manage menu items, customer
            orders, registered customers, sales reports and settings.
          </p>
        </section>
      </main>
    </div>
  );
}
