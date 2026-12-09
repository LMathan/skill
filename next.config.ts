import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  images: {
    unoptimized: false,
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.skillforgetechnology.app" }],
        destination: "https://skillforgetechnology.app/:path*",
        permanent: true,
      },
      {
        source: "/services/seo-marketing",
        destination: "/services/digital-marketing",
        permanent: true,
      },
      {
        source: "/services/iot-embedded",
        destination: "/services/embedded-systems",
        permanent: true,
      },
      {
        source: "/services/embedded-iot",
        destination: "/services/embedded-systems",
        permanent: true,
      },
      {
        source: "/services/automation-iot",
        destination: "/services/embedded-systems",
        permanent: true,
      },
      {
        source: "/services/digital-solutions",
        destination: "/services/digital-marketing",
        permanent: true,
      },
      {
        source: "/services/ai-solutions",
        destination: "/services/ai-data-solutions",
        permanent: true,
      },
      {
        source: "/services/cloud-devops",
        destination: "/services/cloud-infrastructure",
        permanent: true,
      },
      {
        source: "/services/enterprise-development",
        destination: "/services/software-development",
        permanent: true,
      },
      {
        source: "/services/saas-development",
        destination: "/services/software-development",
        permanent: true,
      },
      {
        source: "/services/web-development",
        destination: "/services/software-development",
        permanent: true,
      },
      {
        source: "/services/mobile-development",
        destination: "/services/software-development",
        permanent: true,
      },
      {
        source: "/services/flutter-development",
        destination: "/services/software-development",
        permanent: true,
      },
      {
        source: "/services/react-development",
        destination: "/services/software-development",
        permanent: true,
      },
      {
        source: "/services/wordpress-development",
        destination: "/services/software-development",
        permanent: true,
      },
      {
        source: "/services/php-development",
        destination: "/services/software-development",
        permanent: true,
      },
      {
        source: "/services/dotnet-development",
        destination: "/services/software-development",
        permanent: true,
      },
      {
        source: "/services/ui-ux-design",
        destination: "/services/software-development",
        permanent: true,
      },
      {
        source: "/services/real-estate-creative",
        destination: "/services/software-development",
        permanent: true,
      },
    ];
  },
  transpilePackages: ["three"],
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "framer-motion",
      "three",
      "@react-three/drei",
    ],
  },
};

export default nextConfig;
