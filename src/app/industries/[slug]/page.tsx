import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { industryIcons } from "@/components/IconMap";
import { industries, getIndustryBySlug } from "@/lib/content/industries";

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};

  return {
    title: industry.title,
    description: industry.summary,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const Icon = industryIcons[industry.icon];

  return (
    <>
      <PageHeader eyebrow="Industry" title={industry.title} description={industry.summary}>
        <Link
          href="/industries"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Industries
        </Link>
      </PageHeader>

      <section className="bg-white py-20 sm:py-24">
        <Container className="max-w-4xl">
          <span className="inline-flex size-12 items-center justify-center rounded-xl bg-navy-950 text-accent-cyan">
            <Icon className="size-6" aria-hidden="true" />
          </span>
          <div className="mt-6">
            <SectionHeading eyebrow="Focus Areas" title="Where We Help" />
          </div>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {industry.focusAreas.map((area) => (
              <li
                key={area}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium text-navy-950"
              >
                <Check className="mt-0.5 size-4 shrink-0 text-accent-blue" aria-hidden="true" />
                {area}
              </li>
            ))}
          </ul>
          {industry.note && (
            <p className="mt-6 rounded-xl border border-slate-200 bg-paper p-4 text-sm text-slate-500">
              {industry.note}
            </p>
          )}
        </Container>
      </section>

      <CTASection
        title={`Discuss Your ${industry.title} Initiative`}
        description="Tell us about your goals and we'll help determine the right approach."
        primaryLabel="Book a Consultation"
      />
    </>
  );
}
