import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ArticleCard } from "@/components/ArticleCard";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Perspectives from Gogu Technologies on AI, digital transformation, cloud and DevOps, software engineering, architecture, quality engineering, program delivery, and industry trends.",
};

const categories = [
  "Artificial Intelligence",
  "Digital Transformation",
  "Cloud and DevOps",
  "Software Engineering",
  "Architecture",
  "Quality Engineering",
  "Program Delivery",
  "Industry Trends",
];

const draftArticles = [
  {
    category: "Artificial Intelligence",
    title: "Where AI Creates Real Value in Enterprise Operations",
    description:
      "A practical look at how organizations are moving from AI experimentation to measurable operational impact.",
  },
  {
    category: "Digital Transformation",
    title: "Modernizing Legacy Systems Without Disrupting the Business",
    description:
      "Approaches for sequencing modernization work so critical systems stay reliable throughout the transition.",
  },
  {
    category: "Cloud and DevOps",
    title: "Building a Delivery Pipeline That Scales with Your Team",
    description:
      "What separates a CI/CD pipeline that supports growth from one that becomes a bottleneck.",
  },
  {
    category: "Software Engineering",
    title: "Reducing Technical Debt Without Stopping Feature Delivery",
    description:
      "Practical patterns for paying down technical debt incrementally alongside ongoing product work.",
  },
  {
    category: "Architecture",
    title: "Aligning Solution Architecture with Business Strategy",
    description:
      "Why architecture decisions made in isolation from business goals tend to create long-term constraints.",
  },
  {
    category: "Quality Engineering",
    title: "Making Quality a Continuous Practice, Not a Final Gate",
    description:
      "How integrating quality engineering earlier in the lifecycle reduces risk and improves release confidence.",
  },
  {
    category: "Program Delivery",
    title: "What Transparent Delivery Governance Looks Like in Practice",
    description:
      "Practical mechanisms for keeping stakeholders informed without slowing down delivery teams.",
  },
  {
    category: "Industry Trends",
    title: "How Enterprise Technology Priorities Are Shifting",
    description:
      "Observations on how organizations are rebalancing investment across modernization, AI, and delivery capability.",
  },
];

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title="Perspectives on Technology and Transformation"
        description="Thinking from the Gogu Technologies team on AI, digital transformation, cloud, engineering, architecture, quality, and delivery."
      />

      <section className="bg-white py-14">
        <Container>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-slate-200 px-4 py-1.5 text-xs font-medium text-slate-600"
              >
                {category}
              </span>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper pb-20 sm:pb-24">
        <Container>
          <p className="mb-8 max-w-2xl text-sm text-slate-500">
            The articles below are draft placeholders illustrating planned
            content categories. Publishing will begin once articles are
            written and approved.
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {draftArticles.map((article) => (
              <ArticleCard key={article.title} {...article} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        title="Have a Technology Challenge to Discuss?"
        description="Speak with Gogu Technologies about your next initiative."
      />
    </>
  );
}
