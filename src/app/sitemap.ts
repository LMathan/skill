import type { MetadataRoute } from "next";
import { agencyCaseStudies } from "@/data/agencyData";
import { PROJECT_CENTER_SERVICES } from "@/data/projectCenter";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://skillforgetechnology.app";
  const lastModified = new Date();

  const coreRoutes = [
    "/about",
    "/products",
    "/products/active-pulse",
    "/privacy/active-pulse",
    "/products/expense-mate",
    "/privacy/expense-mate",
    "/products/mavio",
    "/services",
    "/industries",
    "/technologies",
    "/portfolio",
    "/work",
    "/work/active-pulse-hardware-companion",
    "/work/mavio-campus-transit-platform",
    "/work/expensemate-finance-platform",
    "/work/industrial-iot-telemetry-case-study",
    "/case-studies",
    "/careers",
    "/blog",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const serviceRoutes = [
    "/services/software-development",
    "/services/ai-data-solutions",
    "/services/digital-marketing",
    "/services/embedded-systems",
    "/services/cloud-infrastructure",
  ];

  const blogRoutes = [
    "/blog/modern-microservices-nextjs-erp",
    "/blog/optimize-flutter-cross-platform-apps",
    "/blog/secure-cicd-github-actions-aws",
    "/blog/optimize-woocommerce-core-web-vitals",
    "/blog/micro-frontends-architecture",
    "/blog/agentic-ai-langchain-rag-tuning",
    "/blog/advanced-nextjs-caching-isr",
  ];

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "daily",
      priority: 1,
    },
    ...coreRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...serviceRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...blogRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...agencyCaseStudies.map((cs) => ({
      url: `${baseUrl}/case-studies/${cs.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${baseUrl}/project-center`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/project-center/college-partnerships`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/project-center/contact`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/campus-connect`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/campus-connect/register`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/campus-connect/login`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    ...PROJECT_CENTER_SERVICES.map((srv) => ({
      url: `${baseUrl}/project-center/${srv.slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
  ];
}
