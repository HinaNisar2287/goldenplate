
"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Utensils,
} from "lucide-react";
import { useCartStore } from "@/store/cart-store";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const formatPrice = (price: number) =>
    `Rs. ${price.toLocaleString("en-PK")}`;

  return (
    <main className="min-h-screen bg-[#101010] text-[#F5F1E8]">
      <header className="border-b border-[#D4AF37]/20 bg-[#151515]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="text-2xl font-bold tracking-wider text-[#D4AF37]"
          >
            GOLDENPLATE
          </Link>

          <Link
            href="/menu"
            className="flex items-center gap-2 text-sm text-gray-300 transition hover:text-[#D4AF37]"
          >
            <ArrowLeft size={17} />
            Continue Shopping
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-[#D4AF37]">
            Your Selection
          </p>

          <h1 className="text-4xl font-bold md:text-5xl">
            Shopping <span className="text-[#D4AF37]">Cart</span>
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#1B1B1B] px-6 py-16 text-center">
            <ShoppingBag
              size={55}
              className="mx-auto mb-5 text-[#D4AF37]"
            />

            <h2 className="mb-3 text-2xl font-semibold">
              Your Cart Is Empty
            </h2>

            <p className="mb-7 text-gray-400">
              Explore our delicious menu and add your favourite dishes.
            </p>

            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-7 py-3 font-semibold text-black transition hover:bg-[#e5c45b]"
            >
              <Utensils size={18} />
              Explore Menu
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-5 lg:col-span-2">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col gap-5 rounded-2xl border border-[#D4AF37]/20 bg-[#1B1B1B] p-5 sm:flex-row sm:items-center"
                >
                  <div
                    className="h-28 w-full shrink-0 rounded-xl bg-cover bg-center sm:w-28"
                    style={{
                      backgroundImage: item.image
                        ? `url("${item.image}")`
                        : "none",
                      backgroundColor: "#292929",
                    }}
                  />

                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{item.name}</h3>

                    <p className="mt-2 text-[#D4AF37]">
                      {formatPrice(item.price)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-5 sm:justify-end">
                    <div className="flex items-center gap-3 rounded-lg border border-white/10 px-3 py-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        aria-label={`Decrease ${item.name} quantity`}
                        className="text-gray-300 hover:text-[#D4AF37]"
                      >
                        <Minus size={16} />
                      </button>

                      <span className="min-w-5 text-center">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        aria-label={`Increase ${item.name} quantity`}
                        className="text-gray-300 hover:text-[#D4AF37]"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="text-red-400 transition hover:text-red-300"
                    >
                      <Trash2 size={19} />
                    </button>
                  </div>

                  <div className="text-right font-semibold text-[#D4AF37] sm:w-28">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                </article>
              ))}

              <button
                onClick={clearCart}
                className="text-sm text-red-400 transition hover:text-red-300"
              >
                Clear Entire Cart
              </button>
            </div>

            <aside className="h-fit rounded-2xl border border-[#D4AF37]/30 bg-[#1B1B1B] p-6">
              <h2 className="mb-6 text-xl font-bold">Order Summary</h2>

              <div className="mb-4 flex justify-between text-gray-400">
                <span>Items</span>
                <span>
                  {items.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              </div>

              <div className="mb-4 flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              <div className="mb-5 border-t border-white/10 pt-5">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-[#D4AF37]">
                    {formatPrice(subtotal)}
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="block w-full rounded-lg bg-[#D4AF37] px-5 py-3 text-center font-bold text-black transition hover:bg-[#e5c45b]"
              >
                Proceed to Checkout
              </Link>

              <p className="mt-4 text-center text-xs text-gray-500">
                Delivery charges, if applicable, will be confirmed at checkout.
              </p>
            </aside>
          </div>
        )}
      </section>

      <footer className="border-t border-[#D4AF37]/20 bg-[#151515] px-6 py-8 text-center">
        <p className="text-sm text-gray-500">
          GOLDENPLATE — Exceptional Food. Unforgettable Experience.
        </p>
      </footer>
    </main>
  );
}
