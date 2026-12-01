export interface OfficeHotspot {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  link?: string;
  position: [number, number, number];
}

export interface OfficeSceneConfig {
  id: string;
  index: number;
  numberStr: string;
  name: string;
  headline: string;
  tagline: string;
  description: string;
  scrollStart: number;
  scrollEnd: number;
  cameraPos: [number, number, number];
  cameraLookAt: [number, number, number];
  hotspots?: OfficeHotspot[];
}

export const VIRTUAL_OFFICE_SCENES: OfficeSceneConfig[] = [
  {
    id: "exterior",
    index: 0,
    numberStr: "01",
    name: "Headquarters Exterior",
    headline: "WE DON'T JUST BUILD TECHNOLOGY.",
    tagline: "WE BUILD WHAT'S NEXT.",
    description:
      "From software engineering to intelligent automation, we transform ambitious ideas into meaningful digital products.",
    scrollStart: 0.0,
    scrollEnd: 0.1,
    cameraPos: [0, 2.2, 16],
    cameraLookAt: [0, 2.5, 0],
    hotspots: [
      {
        id: "hq-facade",
        title: "Perundurai R&D Headquarters",
        category: "Architecture",
        description:
          "SkillForge commercial innovation facility engineered with modern glass and aluminum architecture.",
        tags: ["HQ", "Tamil Nadu", "R&D Facility"],
        position: [0, 4.5, 3.5],
      },
    ],
  },
  {
    id: "entrance",
    index: 1,
    numberStr: "02",
    name: "Main Entrance",
    headline: "ENTERING SKILLFORGE",
    tagline: "WHERE IDEAS CONVERGE.",
    description:
      "Step inside our virtual headquarters. Automatic glass doors open to reveal an integrated studio of software architects and engineers.",
    scrollStart: 0.1,
    scrollEnd: 0.18,
    cameraPos: [0, 1.7, 7.5],
    cameraLookAt: [0, 1.7, 0],
  },
  {
    id: "reception",
    index: 2,
    numberStr: "03",
    name: "Reception & Welcome Lounge",
    headline: "EVERY GREAT IDEA",
    tagline: "STARTS WITH A CONVERSATION.",
    description:
      "We listen, understand your operational challenges, and turn your vision into a clear, resilient technology roadmap.",
    scrollStart: 0.18,
    scrollEnd: 0.28,
    cameraPos: [0, 1.5, 0.5],
    cameraLookAt: [0, 1.5, -7.0],
    hotspots: [
      {
        id: "reception-desk",
        title: "Welcome Concierge & Briefing",
        category: "Orientation",
        description:
          "Interactive briefing terminal coordinating technology discovery sessions and project intake.",
        tags: ["Discovery", "Consultation", "Planning"],
        position: [0, 1.2, -4.5],
      },
      {
        id: "capabilities-display",
        title: "Core Capabilities Display",
        category: "Services",
        description:
          "Comprehensive engineering disciplines: Software, AI, Embedded, Marketing, Automation, and Mobile.",
        tags: ["End-to-End", "Full Stack", "Turnkey"],
        position: [-3.2, 2.1, -5.0],
      },
    ],
  },
  {
    id: "software",
    index: 3,
    numberStr: "04",
    name: "Software Engineering Studio",
    headline: "IDEAS BECOME REALITY",
    tagline: "THROUGH ENGINEERING.",
    description:
      "We design and develop reliable digital products, scalable applications, and software experiences built around real business needs.",
    scrollStart: 0.28,
    scrollEnd: 0.38,
    cameraPos: [-2.2, 1.4, -9.5],
    cameraLookAt: [-2.2, 1.3, -16.0],
    hotspots: [
      {
        id: "web-dev",
        title: "Web & Cloud Architecture",
        category: "Software Development",
        description:
          "Modern enterprise web platforms with strict typing, micro-frontends, and cloud-native resilience.",
        tags: ["Next.js", "TypeScript", "Tailwind", "Cloud"],
        link: "/services/software-development",
        position: [-3.8, 1.3, -12.5],
      },
      {
        id: "mobile-dev",
        title: "Mobile Application Development",
        category: "Mobile",
        description:
          "High-performance native and cross-platform mobile apps built with fluid 60fps UX and offline sync.",
        tags: ["iOS", "Android", "React Native", "Flutter"],
        link: "/services/software-development",
        position: [-0.6, 1.3, -12.5],
      },
      {
        id: "saas-platforms",
        title: "SaaS Platforms & API Design",
        category: "Backend",
        description:
          "Scalable multi-tenant backends, GraphQL / REST APIs, microservices, and database clustering.",
        tags: ["Node.js", "PostgreSQL", "Docker", "APIs"],
        link: "/services/software-development",
        position: [-2.2, 1.3, -15.5],
      },
    ],
  },
  {
    id: "ai-data",
    index: 4,
    numberStr: "05",
    name: "AI & Machine Learning Lab",
    headline: "INTELLIGENCE THAT",
    tagline: "SOLVES REAL PROBLEMS.",
    description:
      "We develop intelligent solutions that help businesses automate decisions, understand data, and create better experiences.",
    scrollStart: 0.38,
    scrollEnd: 0.48,
    cameraPos: [2.2, 1.4, -18.5],
    cameraLookAt: [2.2, 1.3, -25.0],
    hotspots: [
      {
        id: "computer-vision",
        title: "Computer Vision & Edge Inference",
        category: "AI & ML",
        description:
          "Real-time object recognition, automated defect classification, and spatial telemetry.",
        tags: ["PyTorch", "OpenCV", "TensorRT", "Edge AI"],
        link: "/services/ai-data-solutions",
        position: [0.6, 1.3, -21.5],
      },
      {
        id: "data-analytics",
        title: "Data Pipelines & Neural Models",
        category: "Intelligent Systems",
        description:
          "Predictive analytics, custom LLM fine-tuning, retrieval systems, and real-time sensor ingestion.",
        tags: ["LLMs", "RAG", "Data Pipelines", "MLOps"],
        link: "/services/ai-data-solutions",
        position: [3.8, 1.3, -21.5],
      },
    ],
  },
  {
    id: "embedded-lab",
    index: 5,
    numberStr: "06",
    name: "Embedded Systems & Hardware Lab",
    headline: "WHERE SOFTWARE MEETS",
    tagline: "THE PHYSICAL WORLD.",
    description:
      "We bring intelligent ideas into the real world through embedded engineering, connected devices, and hardware innovation.",
    scrollStart: 0.48,
    scrollEnd: 0.58,
    cameraPos: [-2.2, 1.4, -27.5],
    cameraLookAt: [-2.2, 1.3, -34.0],
    hotspots: [
      {
        id: "pcb-design",
        title: "PCB Design & Firmware",
        category: "Embedded Systems",
        description:
          "Custom multi-layer PCB layout, component selection, deterministic C/C++ and Rust firmware.",
        tags: ["ESP32", "STM32", "ARM Cortex", "KiCad"],
        link: "/services/embedded-systems",
        position: [-3.8, 1.2, -30.5],
      },
      {
        id: "hardware-prototyping",
        title: "Hardware Prototyping & Testing",
        category: "Hardware",
        description:
          "Oscilloscope telemetry, signal integrity verification, RF compliance, and sensor calibration.",
        tags: ["Oscilloscopes", "Logic Analyzers", "Testing"],
        link: "/services/embedded-systems",
        position: [-0.6, 1.2, -30.5],
      },
    ],
  },
  {
    id: "marketing-studio",
    index: 6,
    numberStr: "07",
    name: "Digital Marketing Studio",
    headline: "CREATING VISIBILITY.",
    tagline: "BUILDING CONNECTIONS.",
    description:
      "Great technology deserves to be discovered. We help businesses strengthen their digital presence and connect with the right audience.",
    scrollStart: 0.58,
    scrollEnd: 0.67,
    cameraPos: [2.2, 1.4, -36.5],
    cameraLookAt: [2.2, 1.3, -43.0],
    hotspots: [
      {
        id: "brand-identity",
        title: "Brand Identity & Product Strategy",
        category: "Creative Direction",
        description:
          "Cohesive digital design systems, user personas, brand collateral, and conversion-focused storytelling.",
        tags: ["Brand Identity", "Design Systems", "Strategy"],
        position: [0.6, 1.3, -39.5],
      },
      {
        id: "digital-campaigns",
        title: "Performance Marketing & SEO",
        category: "Growth",
        description:
          "Search engine optimization, content strategy, social engagement, and analytics measurement.",
        tags: ["SEO", "Campaigns", "Analytics", "Growth"],
        position: [3.8, 1.3, -39.5],
      },
    ],
  },
  {
    id: "automation-iot",
    index: 7,
    numberStr: "08",
    name: "Automation & IoT Workspace",
    headline: "LESS MANUAL WORK.",
    tagline: "MORE INTELLIGENT SYSTEMS.",
    description:
      "We connect devices, systems, and workflows to help businesses work smarter with automated telemetry and alerts.",
    scrollStart: 0.67,
    scrollEnd: 0.76,
    cameraPos: [-2.2, 1.4, -45.5],
    cameraLookAt: [-2.2, 1.3, -52.0],
    hotspots: [
      {
        id: "iot-gateways",
        title: "Industrial IoT Gateways",
        category: "IoT",
        description:
          "MQTT / Modbus telemetry nodes streaming industrial parameters to resilient cloud dashboards.",
        tags: ["MQTT", "Sensors", "Modbus", "Gateways"],
        link: "/services/automation-iot",
        position: [-3.8, 1.3, -48.5],
      },
      {
        id: "workflow-automation",
        title: "WhatsApp & Business Automation",
        category: "Automation",
        description:
          "Automated conversational agents, webhook orchestration, CRM sync, and operational triggers.",
        tags: ["WhatsApp API", "Webhooks", "Integrations"],
        link: "/services/automation-iot",
        position: [-0.6, 1.3, -48.5],
      },
    ],
  },
  {
    id: "product-showroom",
    index: 8,
    numberStr: "09",
    name: "Digital Product Showroom",
    headline: "ENGINEERED PRODUCTS",
    tagline: "BUILT FOR IMPACT.",
    description:
      "Explore SkillForge's authentic flagship digital products engineered from ground up for performance and reliability.",
    scrollStart: 0.76,
    scrollEnd: 0.85,
    cameraPos: [0, 1.5, -54.5],
    cameraLookAt: [0, 1.4, -62.0],
    hotspots: [
      {
        id: "prod-active-pulse",
        title: "Active Pulse",
        category: "Hardware + Companion App",
        description:
          "Smart workspace anti-idle hardware companion with desktop tracking interface.",
        tags: ["USB Device", "Desktop App", "Companion"],
        link: "/products/active-pulse",
        position: [-3.0, 1.2, -58.5],
      },
      {
        id: "prod-expensemate",
        title: "ExpenseMate",
        category: "Financial Software",
        description:
          "Personal finance and group expense reconciliation platform with multi-currency tracking.",
        tags: ["Finance", "Group Expenses", "Reports"],
        link: "/products/expensemate",
        position: [0, 1.2, -58.5],
      },
      {
        id: "prod-mavio",
        title: "MAVIO",
        category: "Mobility & Transit Platform",
        description:
          "Campus transit and fleet operations system with real-time routing and passenger tracking.",
        tags: ["Fleet", "GPS Tracking", "Transit"],
        link: "/products/mavio",
        position: [3.0, 1.2, -58.5],
      },
    ],
  },
  {
    id: "collaboration-room",
    index: 9,
    numberStr: "10",
    name: "Project Collaboration Suite",
    headline: "FROM FIRST CONVERSATION",
    tagline: "TO FINAL DELIVERY.",
    description:
      "Our proven 6-stage engineering lifecycle: 01 Discover -> 02 Plan -> 03 Design -> 04 Develop -> 05 Deliver -> 06 Support.",
    scrollStart: 0.85,
    scrollEnd: 0.93,
    cameraPos: [0, 1.4, -64.5],
    cameraLookAt: [0, 1.4, -72.0],
    hotspots: [
      {
        id: "lifecycle-screen",
        title: "Engineering Delivery Framework",
        category: "Process",
        description:
          "Rigorous code reviews, static typing, automated CI/CD, hardware-in-the-loop verification, and SLAs.",
        tags: ["Discover", "Design", "Develop", "Deliver"],
        position: [0, 2.2, -69.5],
      },
    ],
  },
  {
    id: "outro-contact",
    index: 10,
    numberStr: "11",
    name: "Outdoor Terrace & Contact Portal",
    headline: "YOUR NEXT BIG IDEA",
    tagline: "STARTS HERE.",
    description:
      "Let's build something meaningful together. Discuss your software, hardware, or AI initiative with our solutions team.",
    scrollStart: 0.93,
    scrollEnd: 1.0,
    cameraPos: [0, 2.0, -75.0],
    cameraLookAt: [0, 2.2, -88.0],
    hotspots: [
      {
        id: "contact-terminal",
        title: "Connect with Solutions Architects",
        category: "Contact",
        description:
          "Perundurai R&D Hub, Tamil Nadu, India. Phone: +91 93455 18760, Email: info@skillforgetechnology.app",
        tags: ["Contact", "India", "R&D"],
        link: "/contact",
        position: [0, 1.2, -81.0],
      },
    ],
  },
];
