export interface ServiceGalleryItem {
  src: string;
  title: string;
  category: string;
}

export const SERVICE_GALLERY: Record<string, ServiceGalleryItem[]> = {
  "software-development": [
    {
      src: "/gallery/web-development/aura-wellness-sanctuary.png",
      title: "Aura Wellness Sanctuary",
      category: "Web Application",
    },
    {
      src: "/gallery/web-development/dentist-clinic-prototype.png",
      title: "Dental Clinic Portal",
      category: "Healthcare Web",
    },
    {
      src: "/gallery/web-development/luxe-skincare-cosmetics-store.png",
      title: "Luxe Skincare Store",
      category: "E-Commerce",
    },
    {
      src: "/gallery/software-development/enterprise-erp-dashboard.png",
      title: "Enterprise ERP Dashboard",
      category: "SaaS Platform",
    },
    {
      src: "/gallery/software-development/healthcare-management-dashboard.png",
      title: "Healthcare Management",
      category: "Enterprise Software",
    },
    {
      src: "/gallery/wordpress-development/wordpress-coffee-woocommerce.png",
      title: "Artisan Coffee WooCommerce",
      category: "WordPress / WooCommerce",
    },
  ],
  "ai-data-solutions": [
    {
      src: "/gallery/ai-solutions/ai-chat-assistant-page.png",
      title: "AI Chat Assistant",
      category: "Conversational AI",
    },
    {
      src: "/gallery/ai-solutions/ai_agent_mockup.jpeg",
      title: "Autonomous AI Agent",
      category: "Workflow Intelligence",
    },
    {
      src: "/gallery/ai-solutions/ai_agent_mobile.png",
      title: "Mobile AI Copilot",
      category: "Mobile AI",
    },
  ],
  "embedded-systems": [
    {
      src: "/gallery/iot/eye-blink-car-obstacle-avoidance-front-view.jpeg",
      title: "Driver Drowsiness & Obstacle Avoidance",
      category: "Embedded Safety",
    },
    {
      src: "/gallery/iot/f450-quadcopter-drone-uav-assembly.jpeg",
      title: "F450 Quadcopter UAV",
      category: "Autonomous Hardware",
    },
    {
      src: "/gallery/iot/iot-smart-drainage-system-hardware-solenoid-valve.png",
      title: "Smart Drainage & Solenoid IoT",
      category: "Industrial IoT",
    },
    {
      src: "/gallery/iot/quadcopter-drone-uav-outdoor-flight-test.jpeg",
      title: "UAV Outdoor Flight Telemetry",
      category: "Field Testing",
    },
    {
      src: "/gallery/iot/telemetry_mobile.png",
      title: "Real-Time IoT Telemetry App",
      category: "Connected Mobile",
    },
  ],
  "digital-marketing": [
    {
      src: "/gallery/seo-marketing/seo_metrics_mockup.png",
      title: "SEO & Organic Growth Analytics",
      category: "SEO & Performance",
    },
    {
      src: "/gallery/real-estate-creative/real_estate_mockup.png",
      title: "Brand Campaign & Creative Suite",
      category: "Social Media & Brand",
    },
    {
      src: "/gallery/real-estate-creative/hdr_after.jpg",
      title: "HDR Architectural Retouching",
      category: "Photo Editing",
    },
    {
      src: "/gallery/real-estate-creative/twilight_after.jpg",
      title: "Day-to-Twilight Conversion",
      category: "Creative Editing",
    },
    {
      src: "/gallery/real-estate-creative/staging_after.jpg",
      title: "Virtual Interior Staging",
      category: "Visual Production",
    },
  ],
  "cloud-infrastructure": [
    {
      src: "/gallery/software-development/saas_dashboard_mockup.png",
      title: "Cloud Infrastructure & Monitoring",
      category: "Cloud Architecture",
    },
    {
      src: "/gallery/software-development/react_spa_mockup.png",
      title: "CI/CD & Automated Deployment",
      category: "DevOps & CI/CD",
    },
    {
      src: "/gallery/web-development/vortex-task-dashboard.png",
      title: "Server & Database Operations",
      category: "Infrastructure",
    },
  ],
};
