
import Link from "next/link";
import { requireCustomer } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";
import { ArrowLeft, Package } from "lucide-react";

export default async function OrdersPage() {
  const user = await requireCustomer();

  const orders = await prisma.order.findMany({
    where: {
      userId: user.id,
    },
    include: {
      items: {
        include: {
          menuItem: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="min-h-screen bg-[#101010] px-6 py-12 text-[#F5F1E8]">
      <div className="mx-auto max-w-5xl">

        {/* Back to Dashboard */}
        <Link
          href="/account"
          className="mb-8 inline-flex items-center gap-2 text-gray-400 hover:text-[#D4AF37]"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        {/* Page Heading */}
        <div className="mb-10">
          <p className="text-sm font-semibold tracking-widest text-[#D4AF37]">
            GOLDENPLATE CUSTOMER
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            My <span className="text-[#D4AF37]">Orders</span>
          </h1>

          <p className="mt-3 text-gray-400">
            View your previous orders and track their status.
          </p>
        </div>

        {/* Empty Orders */}
        {orders.length === 0 ? (
          <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#1B1B1B] p-12 text-center">
            <Package
              size={48}
              className="mx-auto mb-4 text-[#D4AF37]"
            />

            <h2 className="text-2xl font-bold">
              No Orders Yet
            </h2>

            <p className="mt-3 text-gray-400">
              Your orders will appear here after you place them.
            </p>

            <Link
              href="/menu"
              className="mt-6 inline-block rounded-lg bg-[#D4AF37] px-6 py-3 font-semibold text-black hover:bg-[#e5c45b]"
            >
              Explore Menu
            </Link>
          </div>
        ) : (

          /* Order List */
          <div className="space-y-6">
            {orders.map((order) => (
              <section
                key={order.id}
                className="rounded-2xl border border-[#D4AF37]/20 bg-[#1B1B1B] p-6"
              >

                {/* Order Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <p className="text-sm text-gray-400">
                      Order ID
                    </p>

                    <p className="mt-1 break-all font-semibold text-[#D4AF37]">
                      {order.id}
                    </p>

                    <p className="mt-2 text-sm text-gray-400">
                      {order.createdAt.toLocaleString("en-PK", {
                        timeZone: "Asia/Karachi",
                      })}
                    </p>
                  </div>

                  {/* Status Badge */}
                  <span
                    className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                      order.status === "COMPLETED"
                        ? "border-green-500/40 bg-green-500/10 text-green-400"
                        : order.status === "CANCELLED"
                        ? "border-red-500/40 bg-red-500/10 text-red-400"
                        : order.status === "PROCESSING"
                        ? "border-blue-500/40 bg-blue-500/10 text-blue-400"
                        : "border-yellow-500/40 bg-yellow-500/10 text-yellow-400"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                {/* Order Items */}
                <div className="space-y-3 py-5">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between gap-4 text-sm"
                    >
                      <span className="text-gray-300">
                        {item.menuItem.name} × {item.quantity}
                      </span>

                      <span className="shrink-0 text-[#D4AF37]">
                        Rs.{" "}
                        {(
                          Number(item.unitPrice) * item.quantity
                        ).toLocaleString("en-PK")}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Order Total */}
                <div className="mt-5 flex justify-between border-t border-white/10 pt-5 text-lg font-bold">
                  <span>Total</span>

                  <span className="text-[#D4AF37]">
                    Rs.{" "}
                    {Number(order.total).toLocaleString("en-PK")}
                  </span>
                </div>

                {/* Delivery Details */}
                <div className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm text-gray-400">
                  <p>
                    <span className="text-gray-200">Phone:</span>{" "}
                    {order.contactPhone}
                  </p>

                  <p>
                    <span className="text-gray-200">Address:</span>{" "}
                    {order.deliveryAddress}
                  </p>

                  <p>
                    <span className="text-gray-200">Order Time:</span>{" "}
                    {order.preferredTime}
                  </p>
                </div>

              </section>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
