
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Utensils,
  ShoppingBag,
  Users,
  ChartNoAxesCombined,
  Settings,
  Store,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Menu Management", href: "/admin/menu", icon: Utensils },
  { name: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { name: "Customers", href: "/admin/customers", icon: Users },
  { name: "Sales & Reports", href: "/admin/reports", icon: ChartNoAxesCombined },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="border-b border-white/10 bg-[#171717] md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0 md:border-b-0 md:border-r">
      <div className="border-b border-white/10 px-6 py-6">
        <Link href="/admin" className="flex items-center gap-3">
          <Store className="text-[#D4AF37]" size={28} />
          <div>
            <h2 className="font-bold tracking-widest text-[#D4AF37]">
              GOLDENPLATE
            </h2>
            <p className="text-xs text-gray-500">ADMIN PANEL</p>
          </div>
        </Link>
      </div>

      <nav className="flex gap-2 overflow-x-auto p-4 md:flex-col">
        {navigation.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
                active
                  ? "bg-[#D4AF37] font-semibold text-black"
                  : "text-gray-400 hover:bg-white/5 hover:text-[#D4AF37]"
              }`}
            >
              <Icon size={19} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="hidden border-t border-white/10 p-4 md:block">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-400 transition hover:text-[#D4AF37]"
        >
          <Store size={19} />
          Visit Website
        </Link>
      </div>
    </aside>
  );
}
