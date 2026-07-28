import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { CTASection } from "@/components/CTASection";
import { industryIcons } from "@/components/IconMap";
import { industries } from "@/lib/content/industries";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Gogu Technologies brings technology consulting and delivery expertise to organizations across retail, financial services, healthcare, manufacturing, logistics, telecommunications, public sector, and technology.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Industries"
        title="Technology Expertise Across Industries"
        description="We bring technology consulting and delivery expertise to organizations across a wide range of industries, adapting our approach to each sector's priorities."
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {industries.map((industry) => {
              const Icon = industryIcons[industry.icon];
              return (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-accent-blue/30 hover:shadow-[0_20px_50px_-20px_rgba(59,109,246,0.25)]"
                >
                  <div className="flex items-start justify-between">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-navy-950 text-accent-cyan">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <ArrowUpRight className="size-5 text-slate-400 transition-colors group-hover:text-accent-blue" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-6 text-lg font-semibold text-navy-950">
                    {industry.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-500">
                    {industry.summary}
                  </p>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <CTASection
        title="Don't See Your Industry?"
        description="Our approach adapts to your organization's specific technology and business needs."
        primaryLabel="Book a Consultation"
      />
    </>
  );
}
