export const site = {
  name: "Gogu Technologies Inc.",
  shortName: "Gogu Technologies",
  tagline: "Transforming Businesses Through Technology, Innovation, and AI",
  description:
    "Gogu Technologies Inc. helps organizations across North America modernize technology, build scalable software, accelerate cloud transformation, improve delivery, and unlock business value through AI.",
  url: "https://www.gogu-tech.ca",
  foundedYear: 2016,
  legalEffectiveDate: "January 1, 2026",
  jurisdiction: "Province of Ontario, Canada",
  location: "Toronto, Ontario, Canada",
  serviceArea: "Serving organizations across North America",
  email: "thavaganesh@gmail.com",
  phone: "+1 (416) 294-7821",
  linkedin: "https://www.linkedin.com/in/thava-ganesh-gopalakrishnan-2b00994/",
} as const;

export type NavLink = {
  label: string;
  href: string;
};

export const primaryNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "AI Solutions", href: "/ai-solutions" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  services: [
    { label: "Custom Software Development", href: "/services/custom-software-development" },
    { label: "Solution Architecture and Design", href: "/services/solution-architecture-and-design" },
    { label: "DevOps and Cloud Engineering", href: "/services/devops-and-cloud-engineering" },
    { label: "Project and Program Management", href: "/services/project-and-program-management" },
    { label: "Quality Assurance and Test Automation", href: "/services/quality-assurance-and-test-automation" },
    { label: "AI and Intelligent Automation", href: "/services/ai-and-intelligent-automation" },
  ],
  industries: [
    { label: "Retail and E-Commerce", href: "/industries/retail-and-ecommerce" },
    { label: "Financial Services", href: "/industries/financial-services" },
    { label: "Healthcare and Life Sciences", href: "/industries/healthcare-and-life-sciences" },
    { label: "Manufacturing", href: "/industries/manufacturing" },
    { label: "Supply Chain and Logistics", href: "/industries/supply-chain-and-logistics" },
    { label: "Telecommunications", href: "/industries/telecommunications" },
    { label: "Public Sector", href: "/industries/public-sector" },
    { label: "Technology and Digital Services", href: "/industries/technology-and-digital-services" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Our Approach", href: "/our-approach" },
    { label: "Insights", href: "/insights" },
    { label: "Careers", href: "/careers" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Use", href: "/terms-of-use" },
  ],
};
