import type { NavItem } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Software Development",
        href: "/services/software-development",
        description: "Web, mobile, custom software, APIs & backend systems",
      },
      {
        label: "AI & Data Solutions",
        href: "/services/ai-data-solutions",
        description: "AI integration, machine learning & computer vision",
      },
      {
        label: "Embedded Systems",
        href: "/services/embedded-systems",
        description: "Firmware, IoT hardware & microcontroller engineering",
      },
      {
        label: "Automation & IoT",
        href: "/services/automation-iot",
        description: "Workflow automation, telemetry & smart systems",
      },
      {
        label: "Digital Solutions",
        href: "/services/digital-solutions",
        description: "Business platforms, dashboards & management systems",
      },
    ],
  },
  { label: "Products", href: "/products" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
