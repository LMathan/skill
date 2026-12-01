"use client";

import { useEffect, useState } from "react";

export type DeviceTier = "desktop" | "tablet" | "mobile";

export function useDeviceTier(): DeviceTier {
  const [tier, setTier] = useState<DeviceTier>("desktop");

  useEffect(() => {
    const updateTier = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setTier("mobile");
      } else if (width < 1024) {
        setTier("tablet");
      } else {
        setTier("desktop");
      }
    };

    updateTier();
    window.addEventListener("resize", updateTier);
    return () => window.removeEventListener("resize", updateTier);
  }, []);

  return tier;
}
