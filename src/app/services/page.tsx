import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { CTASection } from "@/components/CTASection";
import { services } from "@/lib/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "End-to-end technology consulting and delivery — custom software development, solution architecture, DevOps and cloud engineering, program management, quality assurance, and AI.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="End-to-End Technology Consulting and Delivery"
        description="Gogu Technologies supports clients from strategy and architecture through engineering, testing, implementation, and continuous improvement."
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        title="Not Sure Where to Start?"
        description="Tell us about your technology challenge and we'll help identify the right service and engagement model."
        primaryLabel="Book a Consultation"
      />
    </>
  );
}
