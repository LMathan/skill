"use client";

import React from "react";
import type { DeviceTier } from "@/hooks/useDeviceTier";
import { CampusBuilding } from "./exterior/CampusBuilding";
import { Walkway } from "./exterior/Walkway";
import { Landscape } from "./exterior/Landscape";

interface BuildingExteriorProps {
  deviceTier?: DeviceTier;
  lightsOn?: boolean;
}

export function BuildingExterior({ deviceTier: _deviceTier, lightsOn }: BuildingExteriorProps) {
  return (
    <group position={[0, 0, 0]}>
      <CampusBuilding lightsOn={lightsOn} />
      <Walkway lightsOn={lightsOn} />
      <Landscape />
    </group>
  );
}
