export type Industry = {
  slug: string;
  icon: "cart" | "landmark" | "heart" | "factory" | "truck" | "radio" | "building" | "cpu";
  title: string;
  summary: string;
  focusAreas: string[];
  note?: string;
};

export const industries: Industry[] = [
  {
    slug: "retail-and-ecommerce",
    icon: "cart",
    title: "Retail and E-Commerce",
    summary:
      "Gogu Technologies helps retail and e-commerce organizations modernize digital platforms and use data and AI to improve customer experiences at scale.",
    focusAreas: [
      "Omnichannel experiences",
      "E-commerce modernization",
      "Customer personalization",
      "Inventory visibility",
      "Order-management integration",
      "AI-powered recommendations",
      "Customer analytics",
      "Platform scalability",
    ],
  },
  {
    slug: "financial-services",
    icon: "landmark",
    title: "Financial Services",
    summary:
      "Gogu Technologies partners with financial services organizations to modernize secure digital platforms and improve operational efficiency through automation and AI.",
    focusAreas: [
      "Secure digital platforms",
      "Application modernization",
      "Process automation",
      "Data integration",
      "Customer experiences",
      "Quality engineering",
      "Risk and compliance support",
      "AI-enabled operations",
    ],
    note: "Gogu Technologies does not claim specific regulatory certifications.",
  },
  {
    slug: "healthcare-and-life-sciences",
    icon: "heart",
    title: "Healthcare and Life Sciences",
    summary:
      "Gogu Technologies helps healthcare and life sciences organizations modernize workflows and systems to improve operational efficiency and experiences for patients and providers.",
    focusAreas: [
      "Secure digital solutions",
      "Workflow modernization",
      "System integration",
      "Data accessibility",
      "Operational efficiency",
      "Quality and reliability",
      "Patient and provider experiences",
      "Intelligent automation",
    ],
    note: "Gogu Technologies does not make medical claims.",
  },
  {
    slug: "manufacturing",
    icon: "factory",
    title: "Manufacturing",
    summary:
      "Gogu Technologies helps manufacturers modernize operations with automation, integration, and data-driven decision-making across the plant floor and back office.",
    focusAreas: [
      "Process automation",
      "Operational visibility",
      "System integration",
      "Predictive maintenance",
      "Supply-chain coordination",
      "Data-driven decision-making",
      "Cloud modernization",
      "Intelligent operations",
    ],
  },
  {
    slug: "supply-chain-and-logistics",
    icon: "truck",
    title: "Supply Chain and Logistics",
    summary:
      "Gogu Technologies helps supply chain and logistics organizations improve visibility, automate workflows, and integrate systems across complex networks.",
    focusAreas: [
      "Shipment visibility",
      "Workflow automation",
      "Route and process optimization",
      "Systems integration",
      "Demand planning",
      "Inventory management",
      "Analytics",
      "Customer portals",
    ],
  },
  {
    slug: "telecommunications",
    icon: "radio",
    title: "Telecommunications",
    summary:
      "Gogu Technologies helps telecommunications providers modernize platforms and scale digital services while improving customer experience and delivery quality.",
    focusAreas: [
      "Platform modernization",
      "Workflow automation",
      "Customer-experience improvement",
      "Application integration",
      "Data platforms",
      "Cloud transformation",
      "Quality engineering",
      "Scalable digital services",
    ],
  },
  {
    slug: "public-sector",
    icon: "building",
    title: "Public Sector",
    summary:
      "Gogu Technologies supports public-sector organizations in modernizing legacy systems and delivering more accessible, efficient digital services to citizens.",
    focusAreas: [
      "Digital-service modernization",
      "Citizen experiences",
      "Legacy-system modernization",
      "Accessibility",
      "Operational efficiency",
      "Secure cloud adoption",
      "Program delivery",
      "Transparent technology transformation",
    ],
    note: "Gogu Technologies does not claim specific government contracts.",
  },
  {
    slug: "technology-and-digital-services",
    icon: "cpu",
    title: "Technology and Digital Services",
    summary:
      "Gogu Technologies partners with technology and digital services companies to scale platforms, accelerate delivery, and integrate AI into their products.",
    focusAreas: [
      "Product engineering",
      "Platform scaling",
      "Cloud-native development",
      "DevOps transformation",
      "Architecture",
      "Quality engineering",
      "AI integration",
      "Delivery acceleration",
    ],
  },
];

export const getIndustryBySlug = (slug: string) =>
  industries.find((industry) => industry.slug === slug);
