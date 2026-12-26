"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

export default function CampusConnectLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/campus-connect/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Invalid credentials.");
      }
      router.push("/campus-connect/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFF] pt-24 pb-20 text-[#111827]">
      <div className="mx-auto max-w-md px-5">
        <div className="rounded-3xl border border-[#DCE5F2] bg-white p-6 sm:p-8 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-[2px] text-[#155EEF]">
            SKILLFORGE CAMPUS CONNECT
          </p>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold">Partner Login</h1>
          <p className="mt-1.5 text-sm text-[#475569]">
            Access your referral dashboard, link, and payout status.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="h-12 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3.5 text-sm"
            />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="h-12 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3.5 text-sm"
            />

            {error && <p className="text-sm font-medium text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#155EEF] text-sm font-semibold text-white hover:bg-[#1249C7] disabled:opacity-60 cursor-pointer"
            >
              <span>{loading ? "Signing In..." : "Sign In"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-[#475569]">
            New to Campus Connect?{" "}
            <Link href="/campus-connect/register" className="font-semibold text-[#155EEF] hover:underline">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
