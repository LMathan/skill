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
      "Custom Software Development",
      "Web Application Development",
      "Mobile App Development",
      "SaaS Product Development",
      "CRM & ERP Solutions",
      "API & Backend Development",
    ],
    architectureSummary:
      "Modular service boundaries, strict type contracts, clean domain separation, and automated verification pipelines.",
    visualType: "modules",
    accentColor: "#526FE5",
  },
  {
    slug: "ai-data-solutions",
    number: "02",
    title: "Artificial Intelligence & Machine Learning",
    shortTitle: "AI & ML",
    tagline: "Applied intelligence integrated into practical systems.",
    description:
      "We design and deploy AI applications, machine learning pipelines, computer vision workflows, and generative AI integrations that turn operational data into reliable decisions.",
    capabilities: [
      "AI Application Development",
      "Machine Learning Solutions",
      "Computer Vision",
      "Generative AI & LLM Integration",
      "AI Automation",
      "Predictive Analytics",
    ],
    architectureSummary:
      "Structured data ingestion, model inference services, evaluation harnesses, and observable decision pipelines.",
    visualType: "neural",
    accentColor: "#8170C9",
  },
  {
    slug: "digital-marketing",
    number: "03",
    title: "Digital Marketing & Branding",
    shortTitle: "Digital Marketing",
    tagline: "Data-driven growth, brand identity, and creative production.",
    description:
      "We drive measurable organic and paid growth through SEO, social media marketing, Google & Meta ads, content strategy, and high-converting creative production.",
    capabilities: [
      "Search Engine Optimization (SEO)",
      "Social Media Marketing",
      "Google & Meta Ads",
      "Content Marketing",
      "Brand Identity & Strategy",
      "Website Performance Optimization",
    ],
    architectureSummary:
      "Technical SEO audits, conversion-focused landing systems, multi-channel attribution, and creative asset pipelines.",
    visualType: "platform",
    accentColor: "#526FE5",
  },
  {
    slug: "embedded-systems",
    number: "04",
    title: "Embedded Systems & IoT Solutions",
    shortTitle: "Embedded & IoT",
    tagline: "Precision firmware, hardware prototyping, and connected IoT.",
    description:
      "From bare-metal microcontroller firmware to industrial automation, smart monitoring, and RFID/NFC systems, we bridge physical hardware with dependable cloud control.",
    capabilities: [
      "Embedded Firmware Development",
      "IoT Product Development",
      "Industrial Automation",
      "Smart Monitoring Systems",
      "RFID & NFC Solutions",
      "Hardware Prototyping",
    ],
    architectureSummary:
      "Deterministic real-time firmware, low-power peripheral drivers, telemetry brokers, and field diagnostics.",
    visualType: "pcb",
    accentColor: "#8170C9",
  },
  {
    slug: "cloud-infrastructure",
    number: "05",
    title: "Cloud Computing & IT Infrastructure",
    shortTitle: "Cloud & IT",
    tagline: "Resilient cloud architecture, DevOps, and cybersecurity.",
    description:
      "We architect, deploy, and manage scalable cloud infrastructure with automated CI/CD pipelines, hardened database operations, and proactive cybersecurity consulting.",
    capabilities: [
      "Cloud Application Deployment",
      "Cloud Architecture",
      "DevOps & CI/CD",
      "Server Management",
      "Database Management",
      "Cybersecurity & IT Consulting",
    ],
    architectureSummary:
      "Infrastructure as code, zero-downtime CI/CD pipelines, high-availability clusters, and defense-in-depth security.",
    visualType: "iot",
    accentColor: "#526FE5",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
