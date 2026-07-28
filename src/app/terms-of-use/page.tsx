import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms governing use of the Gogu Technologies Inc. website.",
};

export default function TermsOfUsePage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms of Use"
        description="These terms govern your use of the Gogu Technologies Inc. website."
      />

      <section className="bg-white py-16 sm:py-20">
        <Container className="max-w-3xl">
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            Placeholder legal content. These terms should be reviewed and
            finalized by qualified legal counsel before publication.
          </div>

          <div className="prose-content mt-10 space-y-8 text-slate-600">
            <div>
              <h2 className="font-display text-lg font-semibold text-navy-950">Acceptance of Terms</h2>
              <p className="mt-3 text-sm leading-relaxed">
                By accessing this website, you agree to these Terms of Use.
                If you do not agree, please discontinue use of the site.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy-950">Use of Content</h2>
              <p className="mt-3 text-sm leading-relaxed">
                Content on this website is provided for informational
                purposes about Gogu Technologies Inc. and its services. It
                may not be reproduced or redistributed without permission.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy-950">No Warranties</h2>
              <p className="mt-3 text-sm leading-relaxed">
                This website is provided on an &quot;as is&quot; basis without
                warranties of any kind, express or implied, regarding its
                accuracy, completeness, or availability.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy-950">Limitation of Liability</h2>
              <p className="mt-3 text-sm leading-relaxed">
                Gogu Technologies Inc. is not liable for any damages arising
                from the use of, or inability to use, this website, to the
                fullest extent permitted by law.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy-950">Governing Law</h2>
              <p className="mt-3 text-sm leading-relaxed">
                These terms are governed by the laws of the Province of
                Ontario and the applicable federal laws of Canada.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy-950">Contact Us</h2>
              <p className="mt-3 text-sm leading-relaxed">
                Questions about these terms can be directed to{" "}
                <a href={`mailto:${site.email}`} className="text-accent-blue underline underline-offset-2">
                  {site.email}
                </a>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
