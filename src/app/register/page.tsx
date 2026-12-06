
"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const callbackURL = searchParams.get("callbackURL");

  const destination =
    callbackURL?.startsWith("/") && !callbackURL.startsWith("//")
      ? callbackURL
      : "/";

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await authClient.signUp.email({
        name,
        email,
        password,
        ...({ whatsappNumber } as Record<string, string>),
      });

      if (result.error) {
        setError(result.error.message || "Registration failed.");
        return;
      }

      router.push(destination);
      router.refresh();
    } catch {
      setError("Unable to create your account. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#101010] px-4 py-12 text-[#F5F1E8]">
      <div className="w-full max-w-md rounded-2xl border border-[#D4AF37]/30 bg-[#1B1B1B] p-8 shadow-2xl">
        <Link
          href="/"
          className="mb-8 block text-center text-3xl font-bold text-[#D4AF37]"
        >
          GoldenPlate
        </Link>

        <h1 className="text-center text-2xl font-semibold">
          Create Your Account
        </h1>

        <p className="mt-2 text-center text-sm text-gray-400">
          Join GoldenPlate and enjoy online ordering.
        </p>

        <form onSubmit={handleRegister} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-gray-700 bg-[#101010] px-4 py-3 outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-700 bg-[#101010] px-4 py-3 outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              WhatsApp Number
            </label>
            <input
              type="tel"
              required
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="+92 3XX XXXXXXX"
              autoComplete="tel"
              className="w-full rounded-lg border border-gray-700 bg-[#101010] px-4 py-3 outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Password</label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password (minimum 8 characters)"
              className="w-full rounded-lg border border-gray-700 bg-[#101010] px-4 py-3 outline-none focus:border-[#D4AF37]"
            />
          </div>

          {error && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#D4AF37] px-4 py-3 font-semibold text-black transition hover:bg-[#e5c45b] disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link
            href={`/login?callbackURL=${encodeURIComponent(destination)}`}
            className="font-semibold text-[#D4AF37] hover:underline"
          >
            Sign In
          </Link>
        </p>

        <Link
          href="/menu"
          className="mt-5 block text-center text-sm text-gray-400 hover:text-[#D4AF37]"
        >
          Browse Menu
        </Link>
      </div>
    </main>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#101010] text-[#D4AF37]">
          Loading registration...
        </main>
      }
    >
      <RegisterForm />
    </Suspense>
  );
}
