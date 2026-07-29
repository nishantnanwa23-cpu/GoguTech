import { ReactNode } from "react";
import { Container } from "./Container";
import { PageHeader } from "./PageHeader";
import { site } from "@/lib/site";

export type LegalSection = {
  heading: string;
  body: ReactNode;
};

export function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHeader eyebrow="Legal" title={title} description={intro}>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-slate-300">
          Effective {site.legalEffectiveDate}
        </span>
      </PageHeader>

      <section className="bg-white py-16 sm:py-20">
        <Container className="max-w-3xl">
          <nav aria-label="On this page" className="rounded-2xl border border-slate-200 bg-paper p-6">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
              On this page
            </h2>
            <ol className="mt-4 space-y-2">
              {sections.map((section, i) => (
                <li key={section.heading}>
                  <a
                    href={`#section-${i + 1}`}
                    className="text-sm text-slate-600 underline-offset-2 hover:text-accent-blue hover:underline"
                  >
                    {i + 1}. {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-12 space-y-10">
            {sections.map((section, i) => (
              <div key={section.heading} id={`section-${i + 1}`} className="scroll-mt-28">
                <h2 className="font-display text-lg font-semibold text-navy-950">
                  {i + 1}. {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600">
                  {section.body}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-14 border-t border-slate-200 pt-8 text-xs leading-relaxed text-slate-500">
            This document is provided for general information about how this
            website operates and does not constitute legal advice. {site.name}{" "}
            recommends that visitors consult their own advisors regarding their
            particular circumstances.
          </p>
        </Container>
      </section>
    </>
  );
}
