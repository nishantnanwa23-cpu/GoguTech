import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { FeatureGrid } from "@/components/FeatureGrid";
import { CTASection } from "@/components/CTASection";
import { site } from "@/lib/site";
import {
  HeartHandshake, ShieldCheck, Lightbulb, Target, Users,
  Eye, RefreshCw, Gem, BarChart3, Handshake,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Gogu Technologies Inc. is a Toronto-based IT consulting and technology solutions company serving organizations across North America.",
};

const values = [
  {
    title: "Client partnership",
    description: "We treat every engagement as a partnership, aligning our work to your goals rather than a fixed scope of tasks.",
    icon: HeartHandshake,
  },
  {
    title: "Integrity",
    description: "We give clients an honest view of what technology can and cannot do, even when it isn't the easy answer.",
    icon: ShieldCheck,
  },
  {
    title: "Innovation",
    description: "We apply modern engineering practices and AI where they create real advantage, not because they're trending.",
    icon: Lightbulb,
  },
  {
    title: "Technical excellence",
    description: "Our consultants and engineers hold their own work to a standard that supports long-term reliability.",
    icon: Target,
  },
  {
    title: "Accountability",
    description: "We take ownership of outcomes, not just deliverables, and are clear about progress and risk.",
    icon: Users,
  },
  {
    title: "Transparency",
    description: "Clients see how decisions are made — on architecture, timelines, budgets, and trade-offs.",
    icon: Eye,
  },
  {
    title: "Continuous improvement",
    description: "We refine our delivery approach based on what we learn from every engagement.",
    icon: RefreshCw,
  },
  {
    title: "Business value",
    description: "Every recommendation is grounded in the outcome it produces for your organization.",
    icon: BarChart3,
  },
  {
    title: "Quality",
    description: "Quality is built into our engineering and delivery practices from the start, not inspected in at the end.",
    icon: Gem,
  },
  {
    title: "Collaboration",
    description: "We work alongside your teams, sharing knowledge so capability remains with your organization.",
    icon: Handshake,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Gogu Technologies"
        title="A Technology Partner Focused on Business Outcomes"
        description="Gogu Technologies Inc. is a Toronto-based IT consulting and technology solutions company serving organizations across North America."
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-slate-300">
          Established {site.foundedYear}
        </span>
      </PageHeader>

      <section className="bg-white py-20 sm:py-24">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Introduction" title="Who We Are" />
          <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
            Founded in {site.foundedYear}, Gogu Technologies Inc. is a
            Toronto-based IT consulting and technology solutions company
            serving organizations across North America. The company combines
            strategy, architecture, engineering, delivery, quality
            assurance, cloud, and AI capabilities to help clients modernize
            their technology and achieve meaningful business outcomes.
          </p>
        </Container>
      </section>

      <section className="bg-paper py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent-blue">
                Mission
              </p>
              <p className="font-display mt-4 text-xl font-semibold leading-snug text-navy-950">
                To empower organizations through innovative technology
                solutions, AI-driven transformation, and exceptional
                consulting services that create lasting business value.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent-blue">
                Vision
              </p>
              <p className="font-display mt-4 text-xl font-semibold leading-snug text-navy-950">
                To be a trusted technology partner recognized for delivering
                innovative digital solutions, operational excellence, and
                transformative business outcomes for organizations across
                North America.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Philosophy" title="Technology Should Be an Enabler, Not a Barrier" />
          <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
            Technology should be an enabler of innovation — not a barrier.
            Gogu Technologies approaches every engagement by understanding
            business goals first, then applying the right technology,
            architecture, delivery model, and expertise to achieve them.
          </p>
        </Container>
      </section>

      <section className="bg-paper py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="What We Believe"
            title="Our Values"
            align="center"
          />
          <div className="mt-12">
            <FeatureGrid items={values} columns={3} />
          </div>
        </Container>
      </section>

      <CTASection
        title="Ready to Move Your Technology Strategy Forward?"
        description="Speak with Gogu Technologies about your next software, cloud, AI, modernization, or digital transformation initiative."
      />
    </>
  );
}
