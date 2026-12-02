"use client";

import { useEffect, useState, type SubmitEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ShoppingBag, CheckCircle2 } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { authClient } from "@/lib/auth-client";

type CreatedOrder = {
  id: string;
  status: string;
  total: string;
  createdAt: string;
};

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const { data: session, isPending: sessionLoading } =
    authClient.useSession();

  const [contactPhone, setContactPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [orderNotes, setOrderNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [createdOrder, setCreatedOrder] = useState<CreatedOrder | null>(
    null
  );

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  useEffect(() => {
    const whatsappNumber = (
      session?.user as { whatsappNumber?: string | null } | undefined
    )?.whatsappNumber;

    if (whatsappNumber && !contactPhone) {
      setContactPhone(whatsappNumber);
    }
  }, [session?.user, contactPhone]);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    if (!session?.user) {
      setErrorMessage("Please log in before placing your order.");
      return;
    }

    if (items.length === 0) {
      setErrorMessage("Your cart is empty.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: items.map((item) => ({
            id: item.id,
            quantity: item.quantity,
          })),
          contactPhone,
          deliveryAddress,
          deliveryDate,
          preferredTime,
          orderNotes,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to place your order. Please try again."
        );
      }

      setCreatedOrder(result.order);
      clearCart();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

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
            href="/cart"
            className="flex items-center gap-2 text-sm text-gray-300 hover:text-[#D4AF37]"
          >
            <ArrowLeft size={17} />
            Back to Cart
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-[#D4AF37]">
            Complete Your Order
          </p>

          <h1 className="text-4xl font-bold md:text-5xl">
            Checkout <span className="text-[#D4AF37]">Details</span>
          </h1>
        </div>

        {createdOrder ? (
          <div className="mx-auto max-w-2xl rounded-2xl border border-[#D4AF37]/30 bg-[#1B1B1B] p-10 text-center">
            <CheckCircle2
              size={60}
              className="mx-auto mb-5 text-[#D4AF37]"
            />

            <h2 className="mb-3 text-3xl font-bold">
              Order Placed Successfully!
            </h2>

            <p className="mb-6 text-gray-400">
              Thank you for ordering from GoldenPlate. Your order has been
              saved successfully.
            </p>

            <div className="mb-6 rounded-xl bg-[#101010] p-5 text-left">
              <p className="mb-2 text-sm text-gray-400">Order ID</p>
              <p className="break-all font-semibold text-[#D4AF37]">
                {createdOrder.id}
              </p>

              <div className="mt-4 flex justify-between">
                <span className="text-gray-400">Status</span>
                <span className="font-semibold">
                  {createdOrder.status}
                </span>
              </div>

              <div className="mt-3 flex justify-between">
                <span className="text-gray-400">Total</span>
                <span className="font-semibold text-[#D4AF37]">
                  Rs. {Number(createdOrder.total).toLocaleString("en-PK")}
                </span>
              </div>
            </div>

            <Link
              href="/menu"
              className="inline-block rounded-lg bg-[#D4AF37] px-7 py-3 font-bold text-black transition hover:bg-[#e5c45b]"
            >
              Continue Shopping
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#1B1B1B] p-12 text-center">
            <ShoppingBag
              size={45}
              className="mx-auto mb-4 text-[#D4AF37]"
            />

            <h2 className="mb-3 text-2xl font-semibold">
              Your Cart Is Empty
            </h2>

            <Link
              href="/menu"
              className="inline-block rounded-lg bg-[#D4AF37] px-6 py-3 font-semibold text-black"
            >
              Explore Menu
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            <form
              onSubmit={handleSubmit}
              className="space-y-6 rounded-2xl border border-[#D4AF37]/20 bg-[#1B1B1B] p-7 lg:col-span-2"
            >
              <h2 className="text-2xl font-bold text-[#D4AF37]">
                Delivery Information
              </h2>

              {sessionLoading ? (
                <p className="text-sm text-gray-400">
                  Checking your login session...
                </p>
              ) : !session?.user ? (
                <div className="rounded-lg border border-[#D4AF37]/30 bg-[#101010] p-4">
                  <p className="mb-3 text-sm text-gray-300">
                    Please log in to place your order.
                  </p>
                  <Link
                    href="/login"
                    className="font-semibold text-[#D4AF37] hover:underline"
                  >
                    Go to Login
                  </Link>
                </div>
              ) : null}

              <div>
                <label className="mb-2 block text-sm font-medium">
                  WhatsApp / Contact Number
                </label>

                <input
                  type="tel"
                  required
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="+92 3XX XXXXXXX"
                  className="w-full rounded-lg border border-gray-700 bg-[#101010] px-4 py-3 outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Delivery Address
                </label>

                <textarea
                  required
                  rows={3}
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Enter your complete delivery address"
                  className="w-full rounded-lg border border-gray-700 bg-[#101010] px-4 py-3 outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Delivery Date
                  </label>

                  <input
                    type="date"
                    required
                    min={new Date().toLocaleDateString("en-CA")}
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full rounded-lg border border-gray-700 bg-[#101010] px-4 py-3 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Preferred Delivery Time
                  </label>

                  <input
                    type="time"
                    required
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full rounded-lg border border-gray-700 bg-[#101010] px-4 py-3 outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Order Notes (Optional)
                </label>

                <textarea
                  rows={3}
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder="Any special instructions?"
                  className="w-full rounded-lg border border-gray-700 bg-[#101010] px-4 py-3 outline-none focus:border-[#D4AF37]"
                />
              </div>

              {errorMessage && (
                <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting || sessionLoading || !session?.user}
                className="w-full rounded-lg bg-[#D4AF37] px-6 py-4 font-bold text-black transition hover:bg-[#e5c45b] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? "Placing Your Order..." : "Place Order"}
              </button>
            </form>

            <aside className="h-fit rounded-2xl border border-[#D4AF37]/30 bg-[#1B1B1B] p-6">
              <h2 className="mb-6 text-xl font-bold">Order Summary</h2>

              <div className="mb-5 space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between gap-3 text-sm"
                  >
                    <span className="text-gray-400">
                      {item.name} × {item.quantity}
                    </span>

                    <span className="shrink-0 text-[#D4AF37]">
                      Rs.{" "}
                      {(item.price * item.quantity).toLocaleString("en-PK")}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-5">
                <div className="flex justify-between text-lg font-bold">
                  <span>Estimated Total</span>
                  <span className="text-[#D4AF37]">
                    Rs. {total.toLocaleString("en-PK")}
                  </span>
                </div>

                <p className="mt-3 text-xs text-gray-500">
                  Final order total is calculated securely by the server.
                </p>
              </div>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}