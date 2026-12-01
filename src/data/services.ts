import type { ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    slug: "software-development",
    number: "01",
    title: "Software Development",
    shortTitle: "Software",
    tagline: "Resilient, type-safe applications engineered for scale.",
    description:
      "We architect and build full-stack web platforms, cross-platform mobile apps, custom enterprise software, and high-throughput API backends tailored to your operational workflows.",
    capabilities: [
      "Web Application Development",
      "Mobile Application Development",
      "Custom Software",
      "API Development",
      "Backend Systems",
    ],
    architectureSummary:
      "Modular service boundaries, strict type contracts, clean domain separation, and automated verification pipelines.",
    visualType: "modules",
    accentColor: "#526FE5",
  },
  {
    slug: "ai-data-solutions",
    number: "02",
    title: "AI & Data Solutions",
    shortTitle: "AI & Data",
    tagline: "Applied intelligence integrated into practical systems.",
    description:
      "We design and deploy machine learning pipelines, computer vision workflows, and intelligent automation that transform raw operational data into reliable decisions.",
    capabilities: [
      "AI Integration",
      "Machine Learning",
      "Computer Vision",
      "Intelligent Automation",
      "Data-driven Applications",
    ],
    architectureSummary:
      "Structured data ingestion, model inference services, evaluation harnesses, and observable decision pipelines.",
    visualType: "neural",
    accentColor: "#8170C9",
  },
  {
    slug: "embedded-systems",
    number: "03",
    title: "Embedded Systems",
    shortTitle: "Embedded",
    tagline: "Precision firmware and hardware-software co-engineering.",
    description:
      "From bare-metal microcontroller firmware to connected sensor architectures, we bridge physical hardware with dependable software control.",
    capabilities: [
      "Embedded Firmware",
      "IoT Hardware Integration",
      "Sensor Systems",
      "Microcontroller Development",
      "Hardware-Software Integration",
    ],
    architectureSummary:
      "Deterministic real-time firmware, low-power peripheral drivers, hardware abstraction layers, and field diagnostics.",
    visualType: "pcb",
    accentColor: "#526FE5",
  },
  {
    slug: "automation-iot",
    number: "04",
    title: "Automation & IoT",
    shortTitle: "Automation & IoT",
    tagline: "Connected devices and automated operational telemetry.",
    description:
      "We build end-to-end IoT monitoring networks, device communication protocols, and automated process integrations that keep distributed systems synchronized.",
    capabilities: [
      "Workflow Automation",
      "IoT Monitoring",
      "Device Communication",
      "Smart Systems",
      "Process Integration",
    ],
    architectureSummary:
      "Bidirectional telemetry brokers, edge-to-cloud state synchronization, alerting engines, and automated control loops.",
    visualType: "iot",
    accentColor: "#8170C9",
  },
  {
    slug: "digital-solutions",
    number: "05",
    title: "Digital Solutions",
    shortTitle: "Digital Solutions",
    tagline: "Cohesive platforms and interfaces for modern operations.",
    description:
      "We deliver unified business platforms, custom operational dashboards, and management systems that streamline complex organizational processes.",
    capabilities: [
      "Business Platforms",
      "Custom Dashboards",
      "Digital Transformation",
      "Management Systems",
      "Workflow Applications",
    ],
    architectureSummary:
      "Role-aware interfaces, real-time operational views, audit-ready workflows, and unified data models.",
    visualType: "platform",
    accentColor: "#526FE5",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
