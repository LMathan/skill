export interface NavChild {
  label: string;
  href: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  capabilities: string[];
  architectureSummary: string;
  visualType: "modules" | "neural" | "pcb" | "iot" | "platform";
  accentColor: string;
}

export interface ProductScreen {
  title: string;
  caption: string;
  type: "mobile" | "web" | "hardware";
  isPlaceholder: boolean;
}

export interface ProductItem {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  overview: string;
  highlights: string[];
  screens: ProductScreen[];
  accentColor: string;
}

export interface ProjectItem {
  slug: string;
  name: string;
  category: string;
  description: string;
  challenge: string;
  solution: string;
  technologies: string[];
  statusLabel: string;
  isPlaceholderAsset: boolean;
}

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
  detail: string;
}
