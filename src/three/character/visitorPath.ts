import * as THREE from "three";

/**
 * 5 Specialized Engineering Workstations & Core Services:
 * Exact service names and descriptions requested by user.
 */
export interface WorkstationService {
  id: string;
  number: string;
  title: string;
  tagline: string;
  details: string;
  tags: string[];
  color: string;
  pos: [number, number, number];
  deskSide: "left" | "right";
  cameraTargetLook: [number, number, number];
  cameraOffset: [number, number, number];
  scrollRange: [number, number];
}

export const WORKSTATION_SERVICES: WorkstationService[] = [
  {
    id: "software-dev",
    number: "01",
    title: "Software Development",
    tagline: "Modern, responsive and scalable websites built around business needs.",
    details: "High-performance enterprise web applications, responsive interfaces, and resilient frontend architectures built with modern engineering rigor.",
    tags: ["Next.js & React", "TypeScript", "Responsive Web", "Cloud Hosting"],
    color: "#0EA5E9",
    pos: [-2.6, 0, -12.5],
    deskSide: "left",
    cameraTargetLook: [-2.4, 1.15, -12.5],
    cameraOffset: [0.2, 1.62, -10.4],
    scrollRange: [0.265, 0.305],
  },
  {
    id: "ai-ml",
    number: "02",
    title: "AI & Machine Learning",
    tagline: "Powerful Android and iOS experiences with intuitive interfaces.",
    details: "Native and cross-platform mobile applications engineered for smooth performance, offline reliability, and seamless device integration.",
    tags: ["iOS & Android", "React Native", "Mobile UX", "App Store Delivery"],
    color: "#6366F1",
    pos: [2.6, 0, -15.5],
    deskSide: "right",
    cameraTargetLook: [2.4, 1.15, -15.5],
    cameraOffset: [-0.2, 1.62, -13.4],
    scrollRange: [0.310, 0.350],
  },
  {
    id: "embedded-iot",
    number: "03",
    title: "Digital Marketing & Branding",
    tagline: "Scalable software products and cloud-based business platforms.",
    details: "Multi-tenant SaaS architectures, subscription billing, role-based access control, and real-time analytics dashboards.",
    tags: ["Multi-Tenant SaaS", "Cloud Architecture", "Analytics", "Role-Based Auth"],
    color: "#2563EB",
    pos: [-2.6, 0, -18.5],
    deskSide: "left",
    cameraTargetLook: [-2.4, 1.15, -18.5],
    cameraOffset: [0.2, 1.62, -16.4],
    scrollRange: [0.355, 0.395],
  },
  {
    id: "automation-solutions",
    number: "04",
    title: "Embedded Systems & IoT",
    tagline: "Thoughtful user experiences and visually consistent digital products.",
    details: "Design systems, interactive prototypes, component libraries, and user-centered interfaces across desktop and mobile.",
    tags: ["Design Systems", "Wireframing", "Prototyping", "Component Libraries"],
    color: "#7C3AED",
    pos: [2.6, 0, -21.5],
    deskSide: "right",
    cameraTargetLook: [2.4, 1.15, -21.5],
    cameraOffset: [-0.2, 1.62, -19.4],
    scrollRange: [0.400, 0.440],
  },
  {
    id: "digital-marketing",
    number: "05",
    title: "Cloud & IT Infrastructure",
    tagline: "Reliable APIs, secure backend systems and scalable integrations.",
    details: "REST and GraphQL APIs, database schema design, authentication pipelines, and third-party enterprise integrations.",
    tags: ["REST & GraphQL", "PostgreSQL", "System Integrations", "API Security"],
    color: "#0284C7",
    pos: [-2.6, 0, -24.5],
    deskSide: "left",
    cameraTargetLook: [-2.4, 1.15, -24.5],
    cameraOffset: [0.2, 1.62, -22.4],
    scrollRange: [0.445, 0.505],
  },
];

/**
 * Complete Full-Company Architectural Walkthrough Waypoints:
 * The visitor character physically steps up to each developer's workstation in sequence:
 * Plaza -> Entrance -> Receptionist -> Desk 1 (Left) -> Desk 2 (Right) -> Desk 3 (Left) -> Desk 4 (Right) -> Desk 5 (Left) -> Meeting Room -> Lab & Showroom -> Terrace
 */
export const VISITOR_WAYPOINTS: THREE.Vector3[] = [
  // 0. Exterior Plaza
  new THREE.Vector3(0.0, 0, 16.0),
  new THREE.Vector3(0.0, 0, 11.0),
  new THREE.Vector3(0.0, 0, 5.0),
  new THREE.Vector3(0.0, 0, 1.8),
  new THREE.Vector3(0.0, 0, -0.4),
  // 1. Reception & Receptionist
  new THREE.Vector3(0.0, 0, -2.5),
  new THREE.Vector3(0.0, 0, -3.5),
  new THREE.Vector3(2.2, 0, -3.1),   // Turn right toward receptionist
  new THREE.Vector3(2.95, 0, -3.15), // Stand face-to-face cleanly in front of desk
  new THREE.Vector3(0.0, 0, -5.8),   // Return to red mat
  new THREE.Vector3(0.0, 0, -7.2),   // Walk straight on mat
  new THREE.Vector3(0.0, 0, -9.0),   // Studio entrance
  // 2. Station 1 (Software Development - Left Desk at z=-12.5)
  new THREE.Vector3(-1.1, 0, -11.2),
  new THREE.Vector3(-1.4, 0, -12.5),
  new THREE.Vector3(-1.1, 0, -13.8),
  // 3. Station 2 (AI & ML - Right Desk at z=-15.5)
  new THREE.Vector3(1.1, 0, -14.5),
  new THREE.Vector3(1.4, 0, -15.5),
  new THREE.Vector3(1.1, 0, -16.8),
  // 4. Station 3 (Embedded Systems - Left Desk at z=-18.5)
  new THREE.Vector3(-1.1, 0, -17.5),
  new THREE.Vector3(-1.4, 0, -18.5),
  new THREE.Vector3(-1.1, 0, -19.8),
  // 5. Station 4 (Automation Solutions - Right Desk at z=-21.5)
  new THREE.Vector3(1.1, 0, -20.5),
  new THREE.Vector3(1.4, 0, -21.5),
  new THREE.Vector3(1.1, 0, -22.8),
  // 6. Station 5 (Digital Marketing - Left Desk at z=-24.5)
  new THREE.Vector3(-1.1, 0, -23.5),
  new THREE.Vector3(-1.4, 0, -24.5),
  new THREE.Vector3(-0.8, 0, -25.5),
  // 7. Meeting Room (Aisle entry & clear walkway beside conference table)
  new THREE.Vector3(0.0, 0, -27.5),
  new THREE.Vector3(2.6, 0, -31.5),
  new THREE.Vector3(2.6, 0, -34.5),
  new THREE.Vector3(2.6, 0, -37.5),
  // 8. Exit Meeting Room -> Stand Outside Marketing/Media Studio (Left) -> Embedded Lab (Right) -> Product Showcase
  new THREE.Vector3(0.0, 0, -42.5),
  new THREE.Vector3(-1.35, 0, -45.5), // Turn left toward Marketing / Media Studio
  new THREE.Vector3(-1.55, 0, -46.5), // Stand outside Marketing / Media Studio
  new THREE.Vector3(0.0, 0, -46.5),   // Turn back to corridor
  new THREE.Vector3(1.35, 0, -46.5),  // Move toward Embedded Systems Lab
  new THREE.Vector3(1.55, 0, -46.5),  // Stand outside Embedded Systems Lab
  new THREE.Vector3(0.0, 0, -49.0),   // Turn back to corridor
  new THREE.Vector3(0.0, 0, -54.0),   // Enter Product Showcase
  new THREE.Vector3(3.5, 0, -54.5),
  new THREE.Vector3(5.5, 0, -55.0),
  // Curve tail to preserve exact total length for earlier room timings
  new THREE.Vector3(14.0, 0, -55.0),
  new THREE.Vector3(24.0, 0, -55.0),
];

export const visitorCurve = new THREE.CatmullRomCurve3(
  VISITOR_WAYPOINTS,
  false,
  "centripetal",
  0.5
);

/**
 * Story subtitles for the third-person game walkthrough
 */
export interface NarrativeStoryStep {
  scrollRange: [number, number];
  location: string;
  headline: string;
  subtext: string;
}

export const NARRATIVE_STORY_STEPS: NarrativeStoryStep[] = [
  {
    scrollRange: [0.0, 0.12],
    location: "CAMPUS EXTERIOR // PERUNDURAI R&D HUB",
    headline: "Every great idea begins somewhere.",
    subtext: "SkillForge Technologies engineering campus, where ideas transform into production systems.",
  },
  {
    scrollRange: [0.12, 0.18],
    location: "MAIN ENTRANCE // MOTION SENSOR PORTAL",
    headline: "Welcome to SkillForge Technologies.",
    subtext: "Automatic entrance doors glide open into our multidisciplinary engineering headquarters.",
  },
  {
    scrollRange: [0.18, 0.27],
    location: "RECEPTION CABIN // CENTRAL ARRIVAL",
    headline: "Welcome to SkillForge Technologies.",
    subtext: "Meet our reception concierge before exploring engineering studios and laboratories.",
  },
  {
    scrollRange: [0.27, 0.53],
    location: "SOFTWARE STUDIO // 5 ACTIVE WORKSTATIONS",
    headline: "Where ideas become digital products.",
    subtext: "Explore our 5 specialized workstations: Software Development, AI, Embedded Systems, Automation, and Creative Growth.",
  },
  {
    scrollRange: [0.53, 0.68],
    location: "EXECUTIVE BOARDROOM // SPRINT COLLABORATION",
    headline: "Disciplined engineering lifecycle.",
    subtext: "Our engineering leads align technical architecture, release schedules, and system deliverables.",
  },
  {
    scrollRange: [0.68, 0.85],
    location: "HARDWARE & PRODUCT LAB // LIVE SHOWROOM",
    headline: "Where software meets the physical world.",
    subtext: "Proprietary connected hardware units (Active Pulse), financial platforms (ExpenseMate), and transit IoT (MAVIO).",
  },
  {
    scrollRange: [0.85, 1.0],
    location: "OUTDOOR TERRACE // DISCOVERY PORTAL",
    headline: "Book a Technical Discovery Call.",
    subtext: "Connect directly with our solutions design coordinators to discuss your deployment stacks and requirements.",
  },
];
