import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { serviceIcons } from "@/components/IconMap";
import { services, getServiceBySlug } from "@/lib/content/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.heroDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = serviceIcons[service.icon];

  return (
    <>
      <PageHeader eyebrow="Service" title={service.title} description={service.heroDescription}>
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Services
        </Link>
      </PageHeader>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-navy-950 text-accent-cyan">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <div className="mt-6">
                <SectionHeading title="Business Benefits" />
              </div>
              <ul className="mt-6 space-y-3">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm text-slate-600">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent-blue" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
              {service.focusNote && (
                <p className="mt-6 rounded-xl border border-slate-200 bg-paper p-4 text-sm text-slate-500">
                  {service.focusNote}
                </p>
              )}
            </div>

            <div>
              <SectionHeading eyebrow="Capabilities" title="What We Deliver" />
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.capabilities.map((capability) => (
                  <div
                    key={capability}
                    className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium text-navy-950"
                  >
                    {capability}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTASection
        title={service.ctaLabel}
        description="Tell us about your goals and we'll help determine the right approach."
        primaryLabel="Book a Consultation"
      />
    </>
  );
}
