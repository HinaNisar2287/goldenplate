
"use client";

import Link from "next/link";
import {
  ArrowRight,
  ChefHat,
  Clock,
  MapPin,
  UtensilsCrossed,
} from "lucide-react";
import AuthButtons from "@/components/AuthButtons";

const highlights = [
  {
    name: "Signature Dining",
    description: "Carefully prepared dishes with exceptional ingredients.",
    icon: ChefHat,
  },
  {
    name: "Fresh Ingredients",
    description: "Quality ingredients selected for every meal.",
    icon: UtensilsCrossed,
  },
  {
    name: "Easy Ordering",
    description: "Explore our menu and order your favorites online.",
    icon: Clock,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#101010] text-[#F5F1E8]">
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-16">
        <Link href="/" className="text-2xl font-bold tracking-widest text-[#D4AF37]">
          GOLDENPLATE
        </Link>

        <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
          <Link href="/" className="hover:text-[#D4AF37]">Home</Link>
          <Link href="/menu" className="hover:text-[#D4AF37]">Menu</Link>
          <Link href="/account/orders" className="hover:text-[#D4AF37]">
            My Orders
          </Link>
          <AuthButtons />
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <Link
            href="/account/orders"
            className="text-sm text-[#D4AF37] hover:text-white"
          >
            My Orders
          </Link>
          <AuthButtons />
        </div>
      </nav>

      <section className="relative flex min-h-[620px] items-center overflow-hidden px-6 py-24 md:px-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_50%,rgba(212,175,55,0.12),transparent_50%)]" />

        <div className="relative z-10 max-w-3xl">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.4em] text-[#D4AF37]">
            Welcome to GoldenPlate
          </p>

          <h1 className="text-5xl font-bold leading-tight md:text-7xl">
            Taste the Art
            <span className="block text-[#D4AF37]">of Fine Dining.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-gray-400">
            Discover exceptional flavors, elegant dining, and a menu
            crafted to make every meal memorable.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/menu"
              className="flex items-center gap-3 rounded-full bg-[#D4AF37] px-8 py-4 font-semibold text-black transition hover:bg-[#e6c65b]"
            >
              Explore Our Menu <ArrowRight size={19} />
            </Link>

            <Link
              href="/register"
              className="rounded-full border border-white/30 px-8 py-4 transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              Create Account
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 right-16 hidden text-right md:block">
          <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
            Experience
          </p>
          <p className="mt-2 text-2xl font-semibold text-[#D4AF37]">
            Premium Dining
          </p>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-24 md:px-16">
        <div className="mb-14 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#D4AF37]">
            The GoldenPlate Experience
          </p>
          <h2 className="mt-4 text-4xl font-bold">
            Dining Beyond Ordinary
          </h2>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.name}
                className="rounded-2xl border border-white/10 bg-[#1B1B1B] p-8 transition hover:border-[#D4AF37]/60"
              >
                <Icon size={34} className="text-[#D4AF37]" />
                <h3 className="mt-6 text-xl font-semibold">{item.name}</h3>
                <p className="mt-4 leading-7 text-gray-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-16 md:px-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm uppercase tracking-widest text-[#D4AF37]">
              Visit GoldenPlate
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Your next favorite meal awaits.
            </h2>
          </div>

          <Link
            href="/menu"
            className="flex items-center gap-2 text-[#D4AF37] hover:text-white"
          >
            Discover the menu <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <footer className="flex flex-col justify-between gap-5 border-t border-white/10 px-6 py-8 text-sm text-gray-500 md:flex-row md:px-16">
        <p>© 2026 GoldenPlate. All rights reserved.</p>
        <p className="flex items-center gap-2">
          <MapPin size={15} /> Premium Dining Experience
        </p>
      </footer>
    </main>
  );
}
