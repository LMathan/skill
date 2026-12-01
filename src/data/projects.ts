import type { ProjectItem } from "@/types";

export const PROJECTS: ProjectItem[] = [
  {
    slug: "active-pulse-hardware-companion",
    name: "Active Pulse — Hardware & Companion App",
    category: "Embedded Systems & Mobile",
    description:
      "End-to-end engineering of a compact workspace anti-idle hardware device paired with a cross-platform mobile control application.",
    challenge:
      "Delivering reliable, low-power hardware behavior with effortless wireless pairing and responsive mobile controls.",
    solution:
      "Engineered custom microcontroller firmware with a clean Bluetooth communication protocol and a focused companion mobile interface.",
    technologies: ["Embedded C", "BLE Protocol", "Mobile App", "Hardware Design"],
    statusLabel: "In-House Product Engineering",
    isPlaceholderAsset: true,
  },
  {
    slug: "mavio-campus-transit-platform",
    name: "Mavio — Campus Transit & Fleet Platform",
    category: "Automation, IoT & Digital Platforms",
    description:
      "Real-time fleet telemetry and route management platform built to coordinate campus transit operations and commuter visibility.",
    challenge:
      "Providing continuous, low-latency vehicle position updates and clear route schedules across institutional transit fleets.",
    solution:
      "Built a unified telemetry ingestion pipeline, live map tracking interface, and fleet administration dashboard.",
    technologies: ["TypeScript", "Next.js", "Real-Time Telemetry", "Geospatial UI"],
    statusLabel: "In-House Product Engineering",
    isPlaceholderAsset: true,
  },
  {
    slug: "expensemate-finance-platform",
    name: "ExpenseMate — Personal & Group Finance",
    category: "Software Development",
    description:
      "Structured personal finance and group expense splitting application focused on transparent shared balances and fast entry.",
    challenge:
      "Simplifying multi-person expense splits and settlement calculations without cluttering daily personal expense tracking.",
    solution:
      "Designed a unified ledger model supporting both individual categorization and automated group balance simplification.",
    technologies: ["React", "TypeScript", "REST API", "Relational Data Model"],
    statusLabel: "In-House Product Engineering",
    isPlaceholderAsset: true,
  },
  {
    slug: "industrial-iot-telemetry-case-study",
    name: "Connected Sensor & Telemetry Architecture",
    category: "IoT & Digital Solutions",
    description:
      "Placeholder case study slot for an enterprise IoT monitoring and automated dashboard deployment.",
    challenge:
      "Placeholder — Replace with verified project challenge details when ready for publication.",
    solution:
      "Placeholder — Replace with verified architecture and delivery details when ready for publication.",
    technologies: ["IoT Sensors", "MQTT", "Custom Dashboard", "Cloud Backend"],
    statusLabel: "Case Study Placeholder",
    isPlaceholderAsset: true,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
