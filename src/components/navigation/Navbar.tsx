"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { GlobalNavbar } from "./GlobalNavbar";

export function Navbar() {
  const pathname = usePathname();

  // On the 3D game walkthrough homepage, the conventional top corporate bar is handled
  // by CinematicPreloader before entering 3D and by VirtualOfficeHUD inside 3D.
  if (pathname === "/") {
    return null;
  }

  return <GlobalNavbar position="fixed" />;
}
