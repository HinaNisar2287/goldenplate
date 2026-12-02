
import Link from "next/link";
import { requireCustomer } from "@/lib/permissions";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export default async function AccountPage() {
  const user = await requireCustomer();

  async function logout() {
    "use server";

    await auth.api.signOut({
      headers: await headers(),
    });

    const { redirect } = await import("next/navigation");
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-[#101010] px-6 py-12 text-[#F5F1E8]">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="text-3xl font-bold text-[#D4AF37]">
            GoldenPlate
          </Link>

          <form action={logout}>
            <button className="rounded-lg border border-[#D4AF37] px-5 py-2 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black">
              Logout
            </button>
          </form>
        </div>

        <section className="mt-12 rounded-2xl border border-[#D4AF37]/30 bg-[#1B1B1B] p-8">
          <p className="text-sm text-[#D4AF37]">CUSTOMER DASHBOARD</p>

          <h1 className="mt-3 text-3xl font-bold">
            <p className="mt-4 text-red-500 text-2xl">TEST PAGE 123</p>
            Welcome, {user.name || "Customer"}!
          </h1>

          <div className="mt-6 space-y-3 text-gray-300">
            <p>Email: {user.email}</p>
            <p>Account role: {user.role}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/menu"
              className="rounded-lg bg-[#D4AF37] px-6 py-3 font-semibold text-black"
            >
              Explore Menu
            </Link>

            <Link
              href="/account/orders"
              className="rounded-lg border border-[#D4AF37] px-6 py-3 font-semibold text-[#D4AF37]"
            >
              My Order History
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
