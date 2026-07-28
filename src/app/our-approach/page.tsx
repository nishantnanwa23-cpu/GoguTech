import type { Metadata } from "next";
import {
  Target, Users2, Compass, Rocket, ShieldCheck, TrendingUp,
  MessageSquare, RefreshCw, BookOpen, Handshake,
  Briefcase, UserCog, Lightbulb, Layers, Wrench, Repeat,
} from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { FeatureGrid } from "@/components/FeatureGrid";
import { ProcessSteps } from "@/components/ProcessSteps";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "How Gogu Technologies combines strategy, design, architecture, engineering, quality, and delivery — from Discover through Optimize.",
};

const principles = [
  { title: "Business-first technology strategy", icon: Target },
  { title: "Collaborative discovery", icon: Users2 },
  { title: "Practical architecture", icon: Compass },
  { title: "Agile execution", icon: Rocket },
  { title: "Security and quality by design", icon: ShieldCheck },
  { title: "Scalable delivery", icon: TrendingUp },
  { title: "Transparent communication", icon: MessageSquare },
  { title: "Continuous optimization", icon: RefreshCw },
  { title: "Knowledge transfer", icon: BookOpen },
  { title: "Long-term partnership", icon: Handshake },
];

const engagementModels = [
  { title: "Project-based delivery", icon: Briefcase },
  { title: "Dedicated delivery teams", icon: Users2 },
  { title: "Technology consulting", icon: Lightbulb },
  { title: "Staff augmentation", icon: UserCog },
  { title: "Managed services", icon: Layers },
  { title: "Advisory engagements", icon: Wrench },
  { title: "Proof-of-concept engagements", icon: Rocket },
  { title: "Long-term transformation partnerships", icon: Repeat },
];

export default function OurApproachPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Approach"
        title="Strategy, Architecture, Engineering, and Delivery — Working Together"
        description="Gogu Technologies combines strategy, design, architecture, engineering, quality, and delivery into a single, coherent approach."
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Principles" title="How We Work" align="center" />
          <div className="mt-12">
            <FeatureGrid items={principles} columns={3} />
          </div>
        </Container>
      </section>

      <section className="bg-paper py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Engagement Process"
            title="Discover, Assess, Design, Deliver, Optimize"
            align="center"
          />
          <div className="mt-12">
            <ProcessSteps />
          </div>
        </Container>
      </section>

      <section className="bg-navy-950 py-20 text-white sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Flexible Engagement Models"
            title="A Model That Fits How You Work"
            description="The right engagement model depends on scope, timeline, internal capabilities, and desired outcomes."
            tone="dark"
            align="center"
          />
          <div className="mt-12">
            <FeatureGrid items={engagementModels} columns={4} tone="dark" />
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
