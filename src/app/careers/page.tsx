import type { Metadata } from "next";
import {
  Code2, Cloud, Network, Sparkles, ShieldCheck,
  ClipboardList, BarChart3, Lightbulb,
} from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { FeatureGrid } from "@/components/FeatureGrid";
import { TalentForm } from "@/components/TalentForm";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Gogu Technologies is interested in connecting with talented consultants, architects, engineers, project professionals, quality specialists, cloud professionals, and AI specialists.",
};

const categories = [
  { title: "Software Engineering", icon: Code2 },
  { title: "Cloud and DevOps", icon: Cloud },
  { title: "Solution Architecture", icon: Network },
  { title: "Artificial Intelligence", icon: Sparkles },
  { title: "Quality Engineering", icon: ShieldCheck },
  { title: "Project and Program Management", icon: ClipboardList },
  { title: "Business Analysis", icon: BarChart3 },
  { title: "Technology Consulting", icon: Lightbulb },
];

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title="Build the Future of Technology with Gogu Technologies"
        description="Gogu Technologies is interested in connecting with talented consultants, architects, engineers, project professionals, quality specialists, cloud professionals, and AI specialists."
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Career Categories" title="Where You Could Contribute" align="center" />
          <div className="mt-12">
            <FeatureGrid items={categories} columns={4} />
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-slate-500">
            We do not currently have open positions listed on this page. If a
            role becomes available that matches your background, our team
            will reach out using the information you submit below.
          </p>
        </Container>
      </section>

      <section className="bg-navy-950 py-20 text-white sm:py-24">
        <Container className="max-w-2xl">
          <SectionHeading
            eyebrow="Talent Network"
            title="Submit Your Profile"
            description="Share your background with us and we'll keep it on file for future opportunities that match your experience."
            tone="dark"
          />
          <div className="mt-8">
            <TalentForm />
          </div>
        </Container>
      </section>
    </>
  );
}
