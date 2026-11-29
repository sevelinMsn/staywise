"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { loginUser } from "@/lib/api";
import { dashboardPath, saveSession } from "@/lib/session";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await loginUser(email, password);
      saveSession(data.token, data.user);
      router.push(dashboardPath(data.user));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-3xl border border-line bg-white p-8"
      >
        <Link href="/" className="font-display text-2xl text-navy">
          StayWise
        </Link>
        <h1 className="mt-4 text-2xl font-semibold text-navy">Sign in</h1>
        <p className="mt-2 text-sm text-muted">
          Administrators onboard tenants. Tenants sign in to list and manage their buildings.
        </p>
        {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
        <label className="mt-6 block text-sm font-medium text-navy">
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          />
        </label>
        <label className="mt-4 block text-sm font-medium text-navy">
          Password
          <input
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-full bg-primary py-2.5 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
        <div className="mt-5 space-y-1 text-xs text-muted">
          <p>Admin: admin@staywise.com / admin123</p>
          <p>Landlord: kigali@staywise.com / tenant123</p>
          <p>Landlord: kivu@staywise.com / tenant123</p>
        </div>
      </form>
    </div>
  );
}
