
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft, ShoppingBag, Utensils } from "lucide-react";
import AddToCartButton from "@/components/AddToCartButton";

export const dynamic = "force-dynamic";

export default async function MenuPage() {
  const menuItems = await prisma.menuItem.findMany({
    where: { available: true },
    orderBy: { createdAt: "desc" },
  });

  const categories = Array.from(
    new Set(menuItems.map((item) => item.category))
  ).sort();

  return (
    <main className="min-h-screen bg-[#101010] text-[#F5F1E8]">
      <header className="border-b border-[#D4AF37]/20 bg-[#151515]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold tracking-wider text-[#D4AF37]">
            GOLDENPLATE
          </Link>

          <div className="flex items-center gap-5">
            <Link
              href="/cart"
              className="flex items-center gap-2 text-sm text-[#D4AF37] transition hover:text-white"
            >
              <ShoppingBag size={18} />
              Cart
            </Link>

            <Link
              href="/"
              className="flex items-center gap-2 text-sm text-gray-300 transition hover:text-[#D4AF37]"
            >
              <ArrowLeft size={17} />
              Home
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-[#D4AF37]">
            Discover Our Taste
          </p>

          <h1 className="mb-4 text-4xl font-bold md:text-6xl">
            Our <span className="text-[#D4AF37]">Menu</span>
          </h1>

          <p className="mx-auto max-w-xl text-gray-400">
            Discover delicious dishes prepared with quality ingredients
            and served with excellence.
          </p>
        </div>

        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <a
              key={category}
              href={`#${category.replace(/\s+/g, "-")}`}
              className="rounded-full border border-[#D4AF37]/40 px-5 py-2 text-sm text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black"
            >
              {category}
            </a>
          ))}
        </div>

        {menuItems.length === 0 ? (
          <div className="rounded-2xl border border-[#D4AF37]/20 p-12 text-center">
            <Utensils className="mx-auto mb-4 text-[#D4AF37]" size={40} />
            <h2 className="text-2xl font-semibold">Menu Coming Soon</h2>
            <p className="mt-2 text-gray-400">
              Our delicious menu will be available shortly.
            </p>
          </div>
        ) : (
          <div className="space-y-16">
            {categories.map((category) => {
              const items = menuItems.filter(
                (item) => item.category === category
              );

              return (
                <section
                  key={category}
                  id={category.replace(/\s+/g, "-")}
                  className="scroll-mt-8"
                >
                  <div className="mb-7 flex items-center gap-4">
                    <h2 className="text-2xl font-bold text-[#D4AF37] md:text-3xl">
                      {category}
                    </h2>
                    <div className="h-px flex-1 bg-[#D4AF37]/20" />
                  </div>

                  <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => (
                      <article
                        key={item.id}
                        className="group overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#1B1B1B] transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-xl hover:shadow-[#D4AF37]/10"
                      >
                        <div
                          role="img"
                          aria-label={item.name}
                          className="h-56 bg-cover bg-center transition duration-500 group-hover:scale-[1.02]"
                          style={{
                            backgroundImage: item.image
                              ? `url("${item.image}")`
                              : "none",
                            backgroundColor: "#292929",
                          }}
                        />

                        <div className="p-6">
                          <div className="mb-3 flex items-start justify-between gap-3">
                            <h3 className="text-xl font-semibold">
                              {item.name}
                            </h3>

                            <span className="shrink-0 text-lg font-bold text-[#D4AF37]">
                              Rs. {Number(item.price).toLocaleString("en-PK")}
                            </span>
                          </div>

                          <p className="mb-5 min-h-12 text-sm leading-6 text-gray-400">
                            {item.description || "Prepared fresh for you."}
                          </p>

                          <div className="mb-5 flex items-center justify-between border-t border-white/10 pt-4">
                            <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
                              Available
                            </span>

                            <span className="text-xs text-gray-500">
                              {item.category}
                            </span>
                          </div>

                          <AddToCartButton
                            id={item.id}
                            name={item.name}
                            price={Number(item.price)}
                            image={item.image}
                          />
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </section>

      <footer className="border-t border-[#D4AF37]/20 bg-[#151515] px-6 py-8 text-center">
        <div className="mb-2 flex items-center justify-center gap-2 text-[#D4AF37]">
          <ShoppingBag size={18} />
          <span className="font-bold tracking-widest">GOLDENPLATE</span>
        </div>
        <p className="text-sm text-gray-500">
          Exceptional Food. Unforgettable Experience.
        </p>
      </footer>
    </main>
  );
}
