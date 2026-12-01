import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center pt-24">
      <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#38BDF8]">
        404 // ERROR
      </p>
      <h1 className="mt-3 text-4xl font-extrabold text-[#F5F6FA] sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-sm text-[#94A3B8]">
        The requested system route does not exist in the SkillForge Technologies registry.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-6 py-3 text-sm font-semibold text-[#07090F] transition-opacity hover:opacity-90"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return to Studio Home</span>
      </Link>
    </div>
  );
}
