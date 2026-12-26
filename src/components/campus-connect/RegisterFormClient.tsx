"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";

export function RegisterFormClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const refCode = searchParams.get("ref") || "";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [college, setCollege] = useState("");
  const [department, setDepartment] = useState("CSE / IT");
  const [yearOfStudy, setYearOfStudy] = useState("Final Year");
  const [password, setPassword] = useState("");
  const [referredByCode, setReferredByCode] = useState(refCode);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/campus-connect/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          mobile,
          college,
          department,
          yearOfStudy,
          password,
          referredByCode: referredByCode.trim() || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Registration failed.");
      }
      router.push("/campus-connect/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      {referredByCode && (
        <div className="rounded-xl border border-cyan-200 bg-cyan-50 px-4 py-2.5 text-xs font-semibold text-cyan-900">
          Referral Code Applied: {referredByCode}
        </div>
      )}

      <input
        type="text"
        required
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        placeholder="Full Name *"
        className="h-12 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3.5 text-sm"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address *"
          className="h-12 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3.5 text-sm"
        />
        <input
          type="tel"
          required
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          placeholder="Mobile Number *"
          className="h-12 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3.5 text-sm"
        />
      </div>

      <input
        type="text"
        required
        value={college}
        onChange={(e) => setCollege(e.target.value)}
        placeholder="College Name *"
        className="h-12 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3.5 text-sm"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="h-12 rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3 text-sm"
        >
          <option>CSE / IT</option>
          <option>ECE / EEE</option>
          <option>Biomedical</option>
          <option>Mechanical / Mechatronics</option>
          <option>Diploma / Polytechnic</option>
          <option>Arts &amp; Science</option>
          <option>Other</option>
        </select>

        <select
          value={yearOfStudy}
          onChange={(e) => setYearOfStudy(e.target.value)}
          className="h-12 rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3 text-sm"
        >
          <option>1st Year</option>
          <option>2nd Year</option>
          <option>3rd Year</option>
          <option>Final Year</option>
          <option>Diploma</option>
          <option>Other</option>
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password (min 6 chars) *"
          className="h-12 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3.5 text-sm"
        />
        <input
          type="text"
          value={referredByCode}
          onChange={(e) => setReferredByCode(e.target.value)}
          placeholder="Referral Code (Optional)"
          className="h-12 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFF] px-3.5 text-sm"
        />
      </div>

      {error && <p className="text-sm font-medium text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#155EEF] text-sm font-semibold text-white hover:bg-[#1249C7] disabled:opacity-60 cursor-pointer"
      >
        <span>{loading ? "Creating Account..." : "Create Campus Partner Account"}</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
