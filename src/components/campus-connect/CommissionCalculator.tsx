"use client";

import React, { useState } from "react";
import { Calculator } from "lucide-react";

const PRESETS = [2500, 5000, 10000, 15000, 20000];

export function CommissionCalculator() {
  const [amount, setAmount] = useState(10000);
  const commission = Math.round(amount * 0.05);

  return (
    <div className="rounded-3xl bg-[#0B1224] p-6 sm:p-10 text-white shadow-xl border border-white/10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Calculator className="h-3.5 w-3.5" />
            Interactive Commission Calculator
          </span>
          <h2 className="mt-4 text-2xl sm:text-4xl font-extrabold tracking-tight">
            Your Connections Can Earn You More.
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300">
            Formula: <strong className="text-white">Project eligible revenue × 5%</strong>.
            Commissions are calculated strictly on verified collected payments.
          </p>

          {/* Slider */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
              <span>₹2,500</span>
              <span className="text-sm font-bold text-cyan-300">
                Selected: ₹{amount.toLocaleString("en-IN")}
              </span>
              <span>₹25,000</span>
            </div>
            <input
              type="range"
              min={2500}
              max={25000}
              step={500}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              aria-label="Select project valuation"
              className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/15 accent-[#2563EB]"
            />
          </div>

          {/* Quick Presets */}
          <div className="mt-4 flex flex-wrap gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setAmount(preset)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  amount === preset
                    ? "bg-[#2563EB] text-white"
                    : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                ₹{preset.toLocaleString("en-IN")}
              </button>
            ))}
          </div>
        </div>

        {/* Result Card */}
        <div className="rounded-2xl border border-cyan-400/25 bg-[#111C35] p-6 text-center lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">
            Your 5% Commission
          </p>
          <p className="mt-3 text-4xl sm:text-5xl font-extrabold text-white">
            ₹{commission.toLocaleString("en-IN")}
          </p>
          <p className="mt-2 text-xs text-slate-300">
            On a ₹{amount.toLocaleString("en-IN")} verified project payment
          </p>
        </div>
      </div>
    </div>
  );
}
