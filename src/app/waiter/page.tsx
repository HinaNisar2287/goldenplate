
import { requireWaiter } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";

type WaiterOrder = {
  id: string;
  status: string;
  total: number;
  customerName: string;
  customerEmail: string;
  createdAt: string;
  items: { name: string; quantity: number }[];
};

function WaiterOrders({ initialOrders }: { initialOrders: WaiterOrder[] }) {
  if (initialOrders.length === 0) {
    return <p className="text-gray-400">No orders yet.</p>;
  }

  return (
    <div className="space-y-4">
      {initialOrders.map((order) => (
        <section
          key={order.id}
          className="rounded-lg border border-gray-700 bg-[#181818] p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">{order.customerName}</h2>
              <p className="text-sm text-gray-400">{order.customerEmail}</p>
              <p className="mt-1 text-sm text-gray-400">
                {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>
            <div className="text-right">
              <p className="font-medium text-[#D4AF37]">{order.status}</p>
              <p>${order.total.toFixed(2)}</p>
            </div>
          </div>
          <ul className="mt-4 space-y-1 text-gray-300">
            {order.items.map((item, index) => (
              <li key={`${item.name}-${index}`}>
                {item.quantity} × {item.name}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export default async function WaiterPage() {
  await requireWaiter();

  const orders = await prisma.order.findMany({
    include: {
      user: {
        select: {
          name: true,
          email: true,
        },
      },
      items: {
        include: {
          menuItem: {
            select: {
              name: true,
            },
          },
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const formattedOrders = orders.map((order) => ({
    id: order.id,
    status: order.status,
    total: Number(order.total),
    customerName: order.user.name || "Customer",
    customerEmail: order.user.email,
    createdAt: order.createdAt.toISOString(),
    items: order.items.map((item) => ({
      name: item.menuItem.name,
      quantity: item.quantity,
    })),
  }));

  return (
    <main className="min-h-screen bg-[#101010] p-6 text-white">
      <h1 className="mb-2 text-3xl font-bold text-[#D4AF37]">
        Waiter Dashboard
      </h1>

      <p className="mb-8 text-gray-400">
        View customer orders and complete them.
      </p>

      <WaiterOrders initialOrders={formattedOrders} />
    </main>
  );
}

