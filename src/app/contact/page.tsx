import type { Metadata } from "next";
import { Mail, Phone, MapPin, Globe2 } from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ConsultationForm } from "@/components/ConsultationForm";
import { LinkedInIcon } from "@/components/LinkedInIcon";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Speak with Gogu Technologies about your next software, cloud, AI, modernization, or digital transformation initiative.",
};

const contactDetails = [
  { icon: MapPin, label: site.location },
  { icon: Globe2, label: site.serviceArea },
  { icon: Mail, label: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: site.phone, href: `tel:${site.phone.replace(/[^+\d]/g, "")}` },
  { icon: LinkedInIcon, label: "LinkedIn", href: site.linkedin },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's Discuss Your Technology Initiative"
        description="Tell us about your organization and goals, and the Gogu Technologies team will follow up with you."
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <h2 className="font-display text-xl font-semibold text-navy-950">
                Gogu Technologies Inc.
              </h2>
              <ul className="mt-6 space-y-4">
                {contactDetails.map((detail) => (
                  <li key={detail.label} className="flex items-start gap-3">
                    <detail.icon className="mt-0.5 size-4 shrink-0 text-accent-blue" aria-hidden="true" />
                    {detail.href ? (
                      <a
                        href={detail.href}
                        target={detail.href.startsWith("http") ? "_blank" : undefined}
                        rel={detail.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-sm text-slate-600 hover:text-accent-blue"
                      >
                        {detail.label}
                      </a>
                    ) : (
                      <span className="text-sm text-slate-600">{detail.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <ConsultationForm />
          </div>
        </Container>
      </section>
    </>
  );
}
