import type { ApproachStep } from "@/types";

export const COMPANY_INFO = {
  name: "SkillForge Technologies",
  category: "IT Services and Digital Product Engineering",
  positioning:
    "SkillForge Technologies designs, develops and delivers software, intelligent systems, embedded solutions and digital products.",
  location: "Perundurai R&D Hub, Tamil Nadu, India",
  phone: "+91 93455 18760",
  email: "info@skillforgetechnology.app",
  hours: "Mon - Fri: 9:00 AM - 6:00 PM (IST)",
  domain: "skillforgetechnology.app",
};

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "Understand the problem and requirements.",
    detail:
      "We map operational constraints, technical boundaries, and user workflows before writing a single line of code.",
  },
  {
    number: "02",
    title: "Design",
    description: "Plan the architecture and solution.",
    detail:
      "We define system boundaries, data schemas, hardware interfaces, and clean UI architecture built for longevity.",
  },
  {
    number: "03",
    title: "Develop",
    description: "Build and integrate the technology.",
    detail:
      "We engineer software, firmware, AI pipelines, and connected interfaces with strict typing and modular discipline.",
  },
  {
    number: "04",
    title: "Deliver",
    description: "Test, deploy and refine the solution.",
    detail:
      "We verify system behavior under real conditions, deploy cleanly, and iterate based on operational feedback.",
  },
];
