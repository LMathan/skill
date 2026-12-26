"use client";

import React from "react";
import { Share2 } from "lucide-react";

export function ShareCampusConnectButton() {
  const shareUrl = "https://skillforgetechnology.app/campus-connect";
  const shareText =
    "Check out SkillForge Campus Connect! Refer engineering students for final-year & mini projects (AI, IoT, Embedded, Robotics, Software) and earn 5% commission on verified collected project revenue. Join here:";

  const handleShare = () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      void navigator.share({
        title: "SkillForge Campus Connect | Refer. Build. Earn.",
        text: shareText,
        url: shareUrl,
      });
    } else {
      window.open(
        `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`,
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 text-sm font-bold text-white hover:bg-white/20 transition-colors cursor-pointer"
    >
      <Share2 className="h-4 w-4" />
      <span>Share Campus Connect</span>
    </button>
  );
}
