export type TimeOfDay = "morning" | "afternoon" | "evening" | "night";

export interface AtmosphereConfig {
  mode: TimeOfDay;
  skyColor: string;
  fogColor: string;
  ambientColor: string;
  ambientIntensity: number;
  sunColor: string;
  sunIntensity: number;
  sunPosition: [number, number, number];
  /** True during morning, evening, and night when plaza & interior lights glow */
  lightsOn: boolean;
  /** True during night when moon & stars are shown instead of sun */
  isNight: boolean;
  celestialColor: string;
  celestialPosition: [number, number, number];
}

export function getTimeOfDay(hour: number = new Date().getHours()): TimeOfDay {
  if (hour >= 6 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 18) return "evening";
  return "night";
}

export function getAtmosphereConfig(hour: number = new Date().getHours()): AtmosphereConfig {
  const mode = getTimeOfDay(hour);
  return getAtmosphereConfigForMode(mode);
}

export function getAtmosphereConfigForMode(modeOrAuto: TimeOfDay | "auto"): AtmosphereConfig {
  const mode = modeOrAuto === "auto" ? getTimeOfDay() : modeOrAuto;

  switch (mode) {
    case "morning":
      return {
        mode,
        skyColor: "#FDE8D7",
        fogColor: "#FDE8D7",
        ambientColor: "#FFF3E0",
        ambientIntensity: 0.95,
        sunColor: "#FFCC80",
        sunIntensity: 1.45,
        sunPosition: [18, 12, 22],
        lightsOn: true,
        isNight: false,
        celestialColor: "#FFD54F",
        celestialPosition: [14, 15, -35],
      };
    case "afternoon":
      return {
        mode,
        skyColor: "#E8F4FA",
        fogColor: "#F7F8F5",
        ambientColor: "#FFFFFF",
        ambientIntensity: 1.2,
        sunColor: "#FFFDF9",
        sunIntensity: 1.5,
        sunPosition: [15, 28, 22],
        lightsOn: false,
        isNight: false,
        celestialColor: "#FFF59D",
        celestialPosition: [10, 19, -35],
      };
    case "evening":
      return {
        mode,
        skyColor: "#2D1E3E",
        fogColor: "#3B2648",
        ambientColor: "#FFB88C",
        ambientIntensity: 0.65,
        sunColor: "#FF8A50",
        sunIntensity: 1.1,
        sunPosition: [-22, 7, 18],
        lightsOn: true,
        isNight: false,
        celestialColor: "#FF7043",
        celestialPosition: [-15, 13, -35],
      };
    case "night":
      return {
        mode,
        skyColor: "#070B19",
        fogColor: "#0A1024",
        ambientColor: "#64748B",
        ambientIntensity: 0.45,
        sunColor: "#94A3B8",
        sunIntensity: 0.65,
        sunPosition: [-12, 22, 18],
        lightsOn: true,
        isNight: true,
        celestialColor: "#E2E8F0",
        celestialPosition: [-12, 16, -35],
      };
  }
}
