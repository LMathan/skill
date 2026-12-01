import type { MetadataRoute } from "next";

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
    "/case-studies",
    "/careers",
    "/blog",
    "/contact",
  ];

  const serviceRoutes = [
    "/services/software-development",
    "/services/enterprise-development",
    "/services/saas-development",
    "/services/web-development",
    "/services/mobile-development",
    "/services/flutter-development",
    "/services/react-development",
    "/services/wordpress-development",
    "/services/php-development",
    "/services/dotnet-development",
    "/services/ui-ux-design",
    "/services/ai-solutions",
    "/services/cloud-devops",
    "/services/seo-marketing",
    "/services/iot-embedded",
    "/services/real-estate-creative",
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
  ];
}
