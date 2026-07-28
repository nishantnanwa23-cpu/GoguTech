export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand the organization, business goals, challenges, systems, and priorities.",
  },
  {
    number: "02",
    title: "Assess",
    description:
      "Evaluate the existing technology environment, opportunities, risks, and delivery requirements.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Create a scalable technology strategy, solution architecture, roadmap, and implementation plan.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Build, test, deploy, and manage the solution using modern engineering and delivery practices.",
  },
  {
    number: "05",
    title: "Optimize",
    description:
      "Continuously improve performance, reliability, security, automation, and business value.",
  },
];
