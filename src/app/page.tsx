
"use client";

import Link from "next/link";
import {
  ArrowRight,
  ChefHat,
  Clock,
  MapPin,
  UtensilsCrossed,
  Star,
  Sparkles,
} from "lucide-react";
import AuthButtons from "@/components/AuthButtons";

const highlights = [
  {
    name: "Signature Dining",
    description: "Experience thoughtfully crafted dishes prepared with passion and premium ingredients.",
    icon: ChefHat,
    image:
      "https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=900&q=85",
  },
  {
    name: "Fresh Ingredients",
    description: "Every plate celebrates quality ingredients, freshness, and exceptional flavor.",
    icon: UtensilsCrossed,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=85",
  },
  {
    name: "Memorable Moments",
    description: "Discover an effortless dining experience, from browsing to ordering.",
    icon: Clock,
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900&q=85",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0b0b0b] text-[#f5f0e6]">

      {/* NAVIGATION */}
      <nav className="relative z-20 flex items-center justify-between border-b border-[#c9a84c]/20 bg-[#0b0b0b]/95 px-6 py-6 backdrop-blur-xl md:px-16">
        <Link href="/" className="group">
          <span className="text-2xl font-bold tracking-[0.18em] text-[#d4af55] transition group-hover:text-[#f3d98b]">
            GOLDENPLATE
          </span>
          <span className="mt-1 block text-[9px] tracking-[0.45em] text-gray-500">
            THE ART OF FINE DINING
          </span>
        </Link>

        <div className="hidden items-center gap-9 text-sm md:flex">
          <Link href="/" className="text-[#d4af55] transition hover:text-white">
            Home
          </Link>
          <Link href="/menu" className="text-gray-300 transition hover:text-[#d4af55]">
            Our Menu
          </Link>
          <Link href="/account/orders" className="text-gray-300 transition hover:text-[#d4af55]">
            My Orders
          </Link>
          <AuthButtons />
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <Link href="/menu" className="text-sm text-[#d4af55]">
            Menu
          </Link>
          <AuthButtons />
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative flex min-h-[720px] items-center overflow-hidden">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=2000&q=90')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/90 to-[#080808]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-transparent to-[#0b0b0b]/30" />

        <div className="absolute left-0 top-1/4 h-80 w-80 rounded-full bg-[#c9a84c]/10 blur-[120px]" />

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 py-28 md:px-16">

          <div className="max-w-3xl">

            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-12 bg-[#d4af55]" />
              <p className="text-xs font-semibold uppercase tracking-[0.45em] text-[#d4af55]">
                Welcome to GoldenPlate
              </p>
            </div>

            <h1 className="font-serif text-6xl leading-[1.08] tracking-tight md:text-8xl">
              A Taste of
              <span className="mt-2 block italic text-[#d4af55]">
                Luxury.
              </span>
            </h1>

            <p className="mt-9 max-w-xl text-base leading-8 text-gray-300 md:text-lg">
              Where extraordinary flavors meet timeless elegance.
              Discover a beautiful dining experience, crafted for
              those who appreciate the art of exceptional food.
            </p>

            <div className="mt-11 flex flex-wrap gap-5">

              <Link
                href="/menu"
                className="group flex items-center gap-4 rounded-sm bg-gradient-to-r from-[#b8943e] to-[#e5ca78] px-8 py-4 text-sm font-bold tracking-wide text-[#15110a] shadow-[0_8px_35px_rgba(212,175,85,0.2)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(212,175,85,0.35)]"
              >
                EXPLORE OUR MENU
                <ArrowRight size={18} className="transition group-hover:translate-x-1" />
              </Link>

              <Link
                href="/register"
                className="flex items-center gap-3 border border-[#d4af55]/60 px-8 py-4 text-sm font-semibold tracking-wide text-[#e8d7a5] transition hover:bg-[#d4af55] hover:text-black"
              >
                CREATE ACCOUNT
              </Link>

            </div>

            <div className="mt-16 flex flex-wrap gap-10 border-t border-white/15 pt-8">

              <div>
                <p className="font-serif text-3xl text-[#d4af55]">01</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-gray-400">
                  Exceptional Taste
                </p>
              </div>

              <div>
                <p className="font-serif text-3xl text-[#d4af55]">02</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-gray-400">
                  Premium Quality
                </p>
              </div>

              <div>
                <p className="font-serif text-3xl text-[#d4af55]">03</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-gray-400">
                  Memorable Moments
                </p>
              </div>

            </div>
          </div>
        </div>

        <div className="absolute bottom-12 right-16 hidden items-center gap-3 text-xs tracking-[0.3em] text-[#d4af55] lg:flex">
          <Sparkles size={17} />
          AN EXPERIENCE WORTH TASTING
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="relative px-6 py-28 md:px-16">

        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d4af55]/5 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl text-center">

          <div className="mb-6 flex justify-center">
            <Star size={22} className="fill-[#d4af55] text-[#d4af55]" />
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.5em] text-[#d4af55]">
            The GoldenPlate Philosophy
          </p>

          <h2 className="mt-7 font-serif text-4xl leading-tight md:text-6xl">
            More Than a Meal.
            <span className="block italic text-[#d4af55]">
              An Experience.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-gray-400">
            We believe great food brings people together. Every dish
            is an opportunity to discover something special, enjoy
            beautiful flavors, and create moments worth remembering.
          </p>

          <div className="mx-auto mt-10 h-px w-24 bg-gradient-to-r from-transparent via-[#d4af55] to-transparent" />

        </div>
      </section>

      {/* EXPERIENCE CARDS */}
      <section className="border-y border-[#d4af55]/15 bg-[#101010] px-6 py-24 md:px-16">

        <div className="mx-auto max-w-[1400px]">

          <div className="mb-16 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#d4af55]">
              Discover the Difference
            </p>

            <h2 className="mt-5 font-serif text-4xl md:text-5xl">
              The GoldenPlate Experience
            </h2>

            <p className="mt-5 text-sm text-gray-500">
              Thoughtful details. Beautiful flavors. Exceptional experiences.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">

            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.name}
                  className="group overflow-hidden border border-white/10 bg-[#151515] transition duration-500 hover:-translate-y-2 hover:border-[#d4af55]/60 hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
                >

                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />

                    <div className="absolute bottom-5 left-6 flex h-12 w-12 items-center justify-center border border-[#d4af55]/60 bg-black/70 text-[#d4af55] backdrop-blur-md">
                      <Icon size={23} />
                    </div>

                    <span className="absolute right-6 top-5 font-serif text-3xl text-white/70">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="p-8">
                    <h3 className="font-serif text-2xl text-[#e9d8a5] transition group-hover:text-[#d4af55]">
                      {item.name}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-gray-400">
                      {item.description}
                    </p>

                    <Link
                      href="/menu"
                      className="mt-7 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#d4af55]"
                    >
                      Discover More
                      <ArrowRight size={16} className="transition group-hover:translate-x-2" />
                    </Link>
                  </div>

                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="relative overflow-hidden px-6 py-28 md:px-16">

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,85,0.12),transparent_65%)]" />

        <div className="relative mx-auto max-w-4xl border border-[#d4af55]/30 bg-[#111]/90 px-7 py-16 text-center shadow-2xl md:px-16">

          <p className="text-xs font-semibold uppercase tracking-[0.45em] text-[#d4af55]">
            Your Table Awaits
          </p>

          <h2 className="mt-6 font-serif text-4xl leading-tight md:text-6xl">
            Make Every Meal
            <span className="block italic text-[#d4af55]">
              Extraordinary.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-gray-400">
            Explore our carefully selected menu and discover your
            next favorite dish at GoldenPlate.
          </p>

          <Link
            href="/menu"
            className="mt-10 inline-flex items-center gap-4 bg-gradient-to-r from-[#b8943e] to-[#e5ca78] px-9 py-4 text-sm font-bold tracking-wider text-black transition hover:-translate-y-1 hover:shadow-[0_10px_35px_rgba(212,175,85,0.25)]"
          >
            DISCOVER THE MENU
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#d4af55]/20 bg-[#080808] px-6 py-12 md:px-16">

        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-10 md:flex-row md:items-center">

          <div>
            <Link href="/" className="font-serif text-2xl font-bold tracking-[0.2em] text-[#d4af55]">
              GOLDENPLATE
            </Link>
            <p className="mt-3 text-xs tracking-widest text-gray-500">
              THE ART OF FINE DINING
            </p>
          </div>

          <div className="flex flex-wrap gap-7 text-sm text-gray-400">
            <Link href="/" className="transition hover:text-[#d4af55]">Home</Link>
            <Link href="/menu" className="transition hover:text-[#d4af55]">Menu</Link>
            <Link href="/account/orders" className="transition hover:text-[#d4af55]">My Orders</Link>
            <Link href="/register" className="transition hover:text-[#d4af55]">Register</Link>
          </div>

          <div className="text-sm text-gray-500">
            <p className="flex items-center gap-2">
              <MapPin size={16} className="text-[#d4af55]" />
              Premium Dining Experience
            </p>
          </div>

        </div>

        <div className="mx-auto mt-10 max-w-[1400px] border-t border-white/10 pt-7 text-center text-xs tracking-wider text-gray-600">
          © 2026 GoldenPlate. All rights reserved.
        </div>

      </footer>
    </main>
  );
}
