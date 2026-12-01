"use client";

import React from "react";
import type { DeviceTier } from "@/hooks/useDeviceTier";
import { CampusBuilding } from "./exterior/CampusBuilding";
import { Walkway } from "./exterior/Walkway";
import { Landscape } from "./exterior/Landscape";

interface BuildingExteriorProps {
  deviceTier?: DeviceTier;
}

export function BuildingExterior({ deviceTier: _deviceTier }: BuildingExteriorProps) {
  return (
    <group position={[0, 0, 0]}>
      <CampusBuilding />
      <Walkway />
      <Landscape />
    </group>
  );
}
