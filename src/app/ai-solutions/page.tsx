import type { Metadata } from "next";
import {
  Sparkles, MessageSquareText, FileSearch, BarChart4, Workflow,
  Users2, TrendingUp, ShieldCheck, ScrollText, Scale,
} from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { FeatureGrid } from "@/components/FeatureGrid";
import { CTASection } from "@/components/CTASection";
import { Button } from "@/components/Button";
import { HeroVisual } from "@/components/HeroVisual";

export const metadata: Metadata = {
  title: "AI Solutions",
  description:
    "Gogu Technologies helps organizations identify, design, develop, and implement practical AI solutions — with a focus on responsible implementation and measurable business outcomes.",
};

const capabilities = [
  { title: "Generative AI strategy" },
  { title: "AI opportunity assessments" },
  { title: "AI readiness assessments" },
  { title: "Intelligent process automation" },
  { title: "Machine learning solutions" },
  { title: "AI-powered customer experiences" },
  { title: "Enterprise knowledge assistants" },
  { title: "Document intelligence" },
  { title: "Workflow automation" },
  { title: "Predictive analytics" },
  { title: "Natural-language processing" },
  { title: "AI integration" },
  { title: "Responsible AI frameworks" },
  { title: "AI governance" },
  { title: "Proof-of-concept development" },
  { title: "AI solution implementation" },
];

const useCases = [
  { title: "Internal knowledge assistants", icon: MessageSquareText },
  { title: "Customer-service automation", icon: Users2 },
  { title: "Intelligent document processing", icon: FileSearch },
  { title: "Automated reporting", icon: ScrollText },
  { title: "Employee productivity tools", icon: Sparkles },
  { title: "Workflow optimization", icon: Workflow },
  { title: "Recommendation systems", icon: TrendingUp },
  { title: "Demand forecasting", icon: BarChart4 },
  { title: "Operational analytics", icon: BarChart4 },
  { title: "Decision-support systems", icon: Scale },
];

const responsiblePrinciples = [
  {
    title: "Governance",
    description: "AI initiatives are implemented with clear ownership, oversight, and review.",
    icon: ShieldCheck,
  },
  {
    title: "Privacy and security",
    description: "Solutions are designed with data privacy and security requirements in mind from the start.",
    icon: ShieldCheck,
  },
  {
    title: "Adoption",
    description: "We focus on practical adoption by real teams, not proofs of concept that never reach production.",
    icon: Users2,
  },
  {
    title: "Measurable outcomes",
    description: "Every AI initiative is tied to a defined business outcome that can be evaluated over time.",
    icon: TrendingUp,
  },
];

export default function AISolutionsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-32 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-accent-violet/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-[-10%] h-72 w-72 rounded-full bg-accent-blue/20 blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative grid grid-cols-1 items-center gap-16 py-24 sm:py-28 lg:grid-cols-2 lg:py-32">
          <div>
            <span className="inline-flex size-12 items-center justify-center rounded-xl bg-white/5 text-accent-cyan">
              <Sparkles className="size-6" aria-hidden="true" />
            </span>
            <h1 className="font-display mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
              Turn Artificial Intelligence into Measurable Business Value
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
              Gogu Technologies helps organizations identify, design,
              develop, and implement practical AI solutions — grounded in
              responsible implementation and measurable outcomes rather than
              hype.
            </p>
            <div className="mt-9">
              <Button href="/contact" variant="primary">Explore an AI Opportunity</Button>
            </div>
          </div>
          <HeroVisual />
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Capabilities" title="Our AI Capabilities" align="center" />
          <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((capability) => (
              <div
                key={capability.title}
                className="rounded-xl border border-slate-200 bg-paper px-5 py-4 text-sm font-medium text-navy-950"
              >
                {capability.title}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy-950 py-20 text-white sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Example Use Cases"
            title="Practical Applications of AI"
            tone="dark"
            align="center"
          />
          <div className="mt-12">
            <FeatureGrid items={useCases} columns={4} tone="dark" />
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Responsible AI"
            title="Implemented Responsibly, by Design"
            description="Gogu Technologies does not promise that AI will replace employees or guarantee specific savings. We focus on responsible implementation, governance, privacy, security, adoption, and measurable outcomes."
          />
          <div className="mt-12">
            <FeatureGrid items={responsiblePrinciples} columns={4} />
          </div>
        </Container>
      </section>

      <CTASection
        title="Explore an AI Opportunity"
        description="Tell us about your organization's goals and we'll help identify where AI can create measurable value."
        primaryLabel="Explore an AI Opportunity"
      />
    </>
  );
}
