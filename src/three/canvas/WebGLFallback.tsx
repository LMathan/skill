"use client";

import React from "react";

export function WebGLFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F7F8F5]"
    >
      <div
        className="absolute right-[-6%] top-[12%] h-[560px] w-[560px] rounded-full opacity-25 blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, rgba(33,140,131,0.2) 0%, rgba(82,107,122,0.1) 45%, rgba(247,248,245,0) 75%)",
        }}
      />
      <div
        className="absolute right-[8%] top-[6%] h-px w-[360px] opacity-20"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(23,43,58,0.4), transparent)",
        }}
      />
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(rgba(23,43,58,0.12) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
    </div>
  );
}
