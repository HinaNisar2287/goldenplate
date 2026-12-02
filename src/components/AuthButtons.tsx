
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function AuthButtons() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  async function handleLogout() {
    await authClient.signOut();
    router.refresh();
    router.push("/");
  }

  if (isPending) {
    return <div className="text-sm text-gray-400">Loading...</div>;
  }

  if (session) {
    const role = (
      session.user as typeof session.user & { role?: string }
    ).role;

    const isAdmin = role === "ADMIN";
    const isWaiter = role === "WAITER";

    return (
      <div className="flex flex-wrap items-center gap-3">
        {isAdmin && (
          <Link
            href="/admin"
            className="rounded-lg border border-[#D4AF37] px-4 py-2 text-sm font-semibold text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black"
          >
            Admin Dashboard
          </Link>
        )}

        {isWaiter && (
          <Link
            href="/waiter"
            className="rounded-lg border border-[#D4AF37] px-4 py-2 text-sm font-semibold text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black"
          >
            Waiter Dashboard
          </Link>
        )}

        {role === "CUSTOMER" && (
          <Link
            href="/account"
            className="rounded-lg border border-[#D4AF37] px-4 py-2 text-sm text-[#D4AF37]"
          >
            My Account
          </Link>
        )}

        <button
          onClick={handleLogout}
          className="rounded-lg bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-black hover:bg-[#e5c45b]"
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <Link
        href="/login"
        className="rounded-lg border border-[#D4AF37] px-4 py-2 text-sm text-[#D4AF37]"
      >
        Login
      </Link>

      <Link
        href="/register"
        className="rounded-lg bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-black"
      >
        Register
      </Link>
    </div>
  );
}
