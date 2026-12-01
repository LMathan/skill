import type { ProductItem } from "@/types";

export const PRODUCTS: ProductItem[] = [
  {
    slug: "active-pulse",
    name: "Active Pulse",
    category: "Hardware & Mobile Companion",
    tagline: "Smart workspace anti-idle device & companion mobile app.",
    description:
      "A smart workspace anti-idle device and companion mobile application engineered for seamless hardware-software control.",
    overview:
      "Active Pulse pairs a compact physical workspace hardware unit with an intuitive companion mobile application, giving users direct, configurable control over workspace presence and scheduling.",
    highlights: [
      "Dedicated physical anti-idle hardware unit",
      "Companion mobile application for configuration and control",
      "Wireless device pairing and status monitoring",
      "Customizable activity intervals and power profiles",
    ],
    screens: [
      {
        title: "Hardware Unit Stage",
        caption: "Placeholder — Replace with official Active Pulse hardware render or photo",
        type: "hardware",
        isPlaceholder: true,
      },
      {
        title: "Companion Mobile Control",
        caption: "Placeholder — Replace with Active Pulse mobile app screenshot",
        type: "mobile",
        isPlaceholder: true,
      },
    ],
    accentColor: "#526FE5",
  },
  {
    slug: "expensemate",
    name: "ExpenseMate",
    category: "FinTech Mobile & Web Application",
    tagline: "Personal finance management and group expense splitting.",
    description:
      "A personal finance management and group expense splitting application designed for clarity across individual budgets and shared settlements.",
    overview:
      "ExpenseMate brings personal expense tracking and group bill splitting into one structured interface, eliminating manual reconciliation for households, trips, and teams.",
    highlights: [
      "Personal expense logging and category breakdown",
      "Group expense splitting and balance calculation",
      "Clear settlement summaries across participants",
      "Clean, distraction-free financial overview",
    ],
    screens: [
      {
        title: "Expense Tracking Interface",
        caption: "Architectural Demo — Replace with ExpenseMate personal tracking screenshot",
        type: "mobile",
        isPlaceholder: true,
      },
      {
        title: "Group Expense Splitting",
        caption: "Architectural Demo — Replace with ExpenseMate group settlement screenshot",
        type: "mobile",
        isPlaceholder: true,
      },
    ],
    accentColor: "#8170C9",
  },
  {
    slug: "mavio",
    name: "Mavio",
    category: "Transit & Fleet Platform",
    tagline: "Campus transit and fleet management platform.",
    description:
      "A campus transit and fleet management platform providing live tracking, route visibility, and coordinated fleet operations.",
    overview:
      "Mavio connects campus commuters, drivers, and fleet coordinators through real-time vehicle tracking, route schedules, and centralized operational oversight.",
    highlights: [
      "Live vehicle location and route tracking interface",
      "Centralized fleet status and schedule management",
      "Commuter-facing arrival and route visibility",
      "Designed for campus and institutional transit networks",
    ],
    screens: [
      {
        title: "Live Tracking Interface",
        caption: "Architectural Demo — Replace with Mavio live map tracking screenshot",
        type: "web",
        isPlaceholder: true,
      },
      {
        title: "Fleet Management Console",
        caption: "Architectural Demo — Replace with Mavio fleet operations screenshot",
        type: "web",
        isPlaceholder: true,
      },
    ],
    accentColor: "#526FE5",
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}
