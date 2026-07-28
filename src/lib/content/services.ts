export type Service = {
  slug: string;
  icon: "code" | "network" | "cloud" | "clipboard" | "shield" | "sparkles";
  title: string;
  summary: string;
  benefit: string;
  heroDescription: string;
  capabilities: string[];
  benefits: string[];
  focusNote?: string;
  ctaLabel: string;
};

export const services: Service[] = [
  {
    slug: "custom-software-development",
    icon: "code",
    title: "Custom Software Development",
    summary:
      "Scalable, secure, cloud-native applications designed and built around your business needs.",
    benefit: "Faster delivery, stronger reliability",
    heroDescription:
      "Gogu Technologies designs and builds scalable, secure, cloud-native applications tailored to business needs — from new products to the modernization of systems your organization already depends on.",
    capabilities: [
      "Enterprise application development",
      "Web application development",
      "Mobile application development",
      "API development and integration",
      "Legacy application modernization",
      "Microservices architecture",
      "Cloud-native application development",
      "System integration",
      "Application support and enhancement",
      "Product development",
      "Proof-of-concept development",
      "Platform modernization",
    ],
    benefits: [
      "Improved scalability",
      "Faster delivery",
      "Better user experiences",
      "Lower technical debt",
      "Stronger system integration",
      "Improved maintainability",
      "Increased reliability",
    ],
    ctaLabel: "Discuss Your Software Initiative",
  },
  {
    slug: "solution-architecture-and-design",
    icon: "network",
    title: "Solution Architecture and Design",
    summary:
      "Secure, scalable, resilient, and future-ready system design aligned with business strategy.",
    benefit: "Architecture built for what's next",
    heroDescription:
      "Gogu Technologies helps organizations design secure, scalable, resilient, and future-ready systems — aligning architecture decisions with business strategy so technology investments compound over time instead of creating constraints.",
    capabilities: [
      "Enterprise architecture",
      "Solution architecture",
      "Cloud architecture",
      "Application architecture",
      "Integration architecture",
      "API strategy",
      "Microservices design",
      "Data architecture",
      "Security architecture",
      "Architecture assessments",
      "Technology roadmaps",
      "Modernization planning",
      "Architecture governance",
    ],
    benefits: [
      "Architecture aligned to business goals",
      "Reduced integration risk",
      "Clearer technology roadmaps",
      "Stronger security posture",
      "Improved scalability planning",
      "More confident modernization decisions",
    ],
    ctaLabel: "Request an Architecture Assessment",
  },
  {
    slug: "devops-and-cloud-engineering",
    icon: "cloud",
    title: "DevOps and Cloud Engineering",
    summary:
      "Improve software delivery speed, infrastructure reliability, scalability, and automation.",
    benefit: "Faster, more reliable delivery",
    heroDescription:
      "Gogu Technologies helps organizations improve software delivery, infrastructure reliability, scalability, and automation — bringing modern engineering practices to cloud environments of any size.",
    capabilities: [
      "Cloud migration",
      "Cloud modernization",
      "CI/CD implementation",
      "Infrastructure as code",
      "Containerization",
      "Kubernetes",
      "Platform engineering",
      "Release automation",
      "Cloud governance",
      "Cloud cost optimization",
      "Monitoring and observability",
      "Environment automation",
      "DevSecOps",
      "Site reliability engineering",
      "Disaster recovery planning",
    ],
    benefits: [
      "Faster deployments",
      "Improved reliability",
      "Reduced manual work",
      "Better scalability",
      "More consistent environments",
      "Improved engineering productivity",
    ],
    ctaLabel: "Modernize Your Cloud and Delivery Platform",
  },
  {
    slug: "project-and-program-management",
    icon: "clipboard",
    title: "Project and Program Management",
    summary:
      "Complex technology initiatives delivered with Agile, Scrum, waterfall, and hybrid methods.",
    benefit: "Predictable, transparent delivery",
    heroDescription:
      "Gogu Technologies delivers complex technology initiatives using Agile, Scrum, waterfall, and hybrid methodologies — bringing structure, transparency, and accountability to programs of any scale.",
    capabilities: [
      "Project management",
      "Program management",
      "Delivery leadership",
      "Agile transformation",
      "Scrum leadership",
      "Product delivery",
      "Stakeholder management",
      "Risk management",
      "Budget and timeline oversight",
      "Vendor coordination",
      "Delivery governance",
      "Program recovery",
      "Portfolio management",
      "PMO support",
      "Change management",
    ],
    benefits: [
      "Transparency",
      "Accountability",
      "Business alignment",
      "Risk management",
      "Quality",
      "Predictable delivery",
    ],
    ctaLabel: "Strengthen Your Technology Delivery",
  },
  {
    slug: "quality-assurance-and-test-automation",
    icon: "shield",
    title: "Quality Assurance and Test Automation",
    summary:
      "Improve software quality, reliability, performance, and customer confidence.",
    benefit: "Fewer defects, faster releases",
    heroDescription:
      "Gogu Technologies improves software quality, reliability, performance, and customer confidence by integrating quality engineering throughout the software-development lifecycle rather than treating it as a final checkpoint.",
    capabilities: [
      "Quality engineering strategy",
      "Functional testing",
      "Test automation",
      "API testing",
      "Integration testing",
      "Regression testing",
      "Performance testing",
      "Load testing",
      "Security testing coordination",
      "Mobile testing",
      "Accessibility testing",
      "Continuous testing",
      "Test-data management",
      "Quality governance",
      "Defect management",
    ],
    benefits: [
      "Higher release confidence",
      "Fewer production defects",
      "Faster feedback cycles",
      "Improved application performance",
      "Stronger regression coverage",
      "Better customer experiences",
    ],
    focusNote:
      "Quality is integrated throughout the software-development lifecycle, not treated as a final gate.",
    ctaLabel: "Improve Software Quality",
  },
  {
    slug: "ai-and-intelligent-automation",
    icon: "sparkles",
    title: "AI and Intelligent Automation",
    summary:
      "Identify, design, develop, and implement practical AI solutions that create measurable value.",
    benefit: "AI focused on measurable outcomes",
    heroDescription:
      "Gogu Technologies helps organizations identify, design, develop, and implement practical AI solutions — with a focus on responsible implementation, governance, and measurable business outcomes rather than hype.",
    capabilities: [
      "Generative AI strategy",
      "AI opportunity assessments",
      "AI readiness assessments",
      "Intelligent process automation",
      "Machine learning solutions",
      "AI-powered customer experiences",
      "Enterprise knowledge assistants",
      "Document intelligence",
      "Workflow automation",
      "Predictive analytics",
      "Natural-language processing",
      "AI integration",
      "Responsible AI frameworks",
      "AI governance",
      "Proof-of-concept development",
      "AI solution implementation",
    ],
    benefits: [
      "Improved decision-making",
      "Increased automation",
      "Improved employee productivity",
      "Enhanced customer engagement",
      "Modernized knowledge management",
      "Improved operational efficiency",
    ],
    ctaLabel: "Explore an AI Opportunity",
  },
];

export const getServiceBySlug = (slug: string) =>
  services.find((service) => service.slug === slug);
