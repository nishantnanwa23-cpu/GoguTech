import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Gogu Technologies Inc. collects, uses, and protects information submitted through this website.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="This page explains how Gogu Technologies Inc. collects, uses, and protects information submitted through this website."
      />

      <section className="bg-white py-16 sm:py-20">
        <Container className="max-w-3xl">
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            Placeholder legal content. This policy should be reviewed and
            finalized by qualified legal counsel before publication.
          </div>

          <div className="prose-content mt-10 space-y-8 text-slate-600">
            <div>
              <h2 className="font-display text-lg font-semibold text-navy-950">Information We Collect</h2>
              <p className="mt-3 text-sm leading-relaxed">
                We collect information you provide directly to us, such as
                your name, work email, phone number, company details, and
                any other information submitted through our consultation and
                talent-network forms.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy-950">How We Use Information</h2>
              <p className="mt-3 text-sm leading-relaxed">
                Information submitted through this website is used to
                respond to inquiries, evaluate consultation and career
                submissions, and communicate about relevant services or
                opportunities.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy-950">How We Protect Information</h2>
              <p className="mt-3 text-sm leading-relaxed">
                We take reasonable measures to protect information submitted
                to us. We do not sell personal information to third parties.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy-950">Cookies and Analytics</h2>
              <p className="mt-3 text-sm leading-relaxed">
                This website may use cookies and analytics tools to
                understand site usage and improve the visitor experience.
                This section will be updated as specific tools are
                implemented.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy-950">Your Choices</h2>
              <p className="mt-3 text-sm leading-relaxed">
                You may contact us at any time to ask what information we
                hold about you or to request that it be corrected or
                deleted, subject to applicable law.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-navy-950">Contact Us</h2>
              <p className="mt-3 text-sm leading-relaxed">
                Questions about this policy can be directed to{" "}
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
