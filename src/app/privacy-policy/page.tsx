import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Gogu Technologies Inc. collects, uses, discloses, and safeguards personal information submitted through this website.",
};

const MailLink = () => (
  <a
    href={`mailto:${site.email}`}
    className="text-accent-blue underline underline-offset-2"
  >
    {site.email}
  </a>
);

const sections: LegalSection[] = [
  {
    heading: "Scope of This Policy",
    body: (
      <>
        <p>
          {site.name} (&quot;Gogu Technologies&quot;, &quot;we&quot;,
          &quot;us&quot;) is a technology consulting company located in{" "}
          {site.location}. This policy explains how we handle personal
          information collected through this website.
        </p>
        <p>
          We handle personal information in accordance with Canada&apos;s
          Personal Information Protection and Electronic Documents Act
          (PIPEDA) and applicable provincial privacy legislation. This policy
          covers this website only. Information handled under a signed client
          engagement is governed by the terms of that agreement.
        </p>
      </>
    ),
  },
  {
    heading: "Information We Collect",
    body: (
      <>
        <p>
          We only collect personal information that you choose to submit. We do
          not require you to create an account, and we do not purchase personal
          information from third parties.
        </p>
        <p>
          <strong className="text-navy-950">Consultation form.</strong> Full
          name, work email, phone number, company name, job title, industry,
          company size, service of interest, project stage, estimated timeline,
          budget range, and the descriptions you provide of your business
          challenge, desired outcome, and any additional details.
        </p>
        <p>
          <strong className="text-navy-950">Careers form.</strong> Full name,
          email address, area of professional interest, LinkedIn or portfolio
          URL, and any background information you provide.
        </p>
        <p>
          <strong className="text-navy-950">Technical information.</strong> Our
          hosting provider automatically logs standard request data such as IP
          address, browser type, requested page, and timestamp. These logs are
          generated for security, abuse prevention, and reliability purposes.
        </p>
        <p>
          Please do not submit sensitive personal information (for example
          government identification numbers, financial account details, or
          health information) through the forms on this website. They are not
          intended to receive it.
        </p>
      </>
    ),
  },
  {
    heading: "How We Use Your Information",
    body: (
      <>
        <p>We use the information you submit to:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>respond to your inquiry and communicate with you about it;</li>
          <li>
            assess whether and how our services may fit the initiative you
            described;
          </li>
          <li>prepare for and conduct requested consultations;</li>
          <li>
            evaluate career and talent-network submissions against current or
            future opportunities;
          </li>
          <li>
            maintain the security, integrity, and reliability of this website;
            and
          </li>
          <li>meet our legal and record-keeping obligations.</li>
        </ul>
        <p>
          We do not use your information for automated decision-making, and we
          do not use it to build advertising profiles.
        </p>
      </>
    ),
  },
  {
    heading: "Consent",
    body: (
      <>
        <p>
          We collect personal information through this website only with your
          knowledge and consent. Submitting a form requires you to check a
          consent box confirming that we may contact you about your request.
        </p>
        <p>
          You may withdraw your consent at any time by contacting us at{" "}
          <MailLink />. Withdrawing consent may prevent us from responding to an
          open inquiry or considering you for opportunities. Withdrawal does not
          affect the lawfulness of processing carried out beforehand, and we may
          retain information where required by law.
        </p>
      </>
    ),
  },
  {
    heading: "Disclosure and Service Providers",
    body: (
      <>
        <p>
          <strong className="text-navy-950">
            We do not sell, rent, or trade your personal information.
          </strong>{" "}
          We do not disclose it for third-party advertising.
        </p>
        <p>
          We use a small number of service providers to operate this website,
          and they may process personal information on our behalf solely to
          provide those services:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong className="text-navy-950">Vercel Inc.</strong> — website
            hosting and content delivery.
          </li>
          <li>
            <strong className="text-navy-950">Google LLC</strong> — delivery and
            storage of the email messages generated by our website forms.
          </li>
        </ul>
        <p>
          We may also disclose personal information where required by law, in
          response to a valid legal request, to establish or defend legal
          claims, or to investigate suspected fraud or abuse. If our business is
          involved in a reorganization, merger, or sale, information may be
          transferred as part of that transaction, subject to this policy.
        </p>
      </>
    ),
  },
  {
    heading: "Storage Outside Canada",
    body: (
      <p>
        Our service providers may store and process information on servers
        located outside Canada, including in the United States. While
        information is held in another jurisdiction, it may be accessible to the
        courts, law enforcement, and national security authorities of that
        jurisdiction under its laws. By submitting information through this
        website, you acknowledge this cross-border transfer.
      </p>
    ),
  },
  {
    heading: "Cookies and Analytics",
    body: (
      <>
        <p>
          This website does not use advertising cookies, tracking pixels, or
          third-party analytics services, and it does not respond to
          cross-site tracking.
        </p>
        <p>
          Our hosting provider may set strictly necessary cookies required to
          serve and secure the site. If we introduce analytics or other
          non-essential technologies in the future, we will update this policy
          and, where required, obtain consent beforehand.
        </p>
      </>
    ),
  },
  {
    heading: "Retention",
    body: (
      <p>
        We retain personal information only as long as needed for the purpose it
        was collected, or as required by law. Consultation inquiries are
        generally retained for up to twenty-four months from our last
        communication with you. Talent-network submissions are generally
        retained for up to twenty-four months, after which they are deleted
        unless you ask us to keep them on file. You may request earlier deletion
        at any time by contacting us at <MailLink />.
      </p>
    ),
  },
  {
    heading: "Safeguards",
    body: (
      <p>
        We maintain administrative and technical safeguards appropriate to the
        sensitivity of the information we hold. This website is served
        exclusively over encrypted HTTPS connections, form submissions are
        transmitted over encrypted channels, and access to submitted information
        is limited to personnel who need it to respond to your request. No
        method of transmission or storage is completely secure, and we cannot
        guarantee absolute security.
      </p>
    ),
  },
  {
    heading: "Your Rights",
    body: (
      <>
        <p>Subject to applicable law, you may:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            request access to the personal information we hold about you and
            information about how it has been used and disclosed;
          </li>
          <li>
            request correction of information that is inaccurate or incomplete;
          </li>
          <li>request deletion of your information;</li>
          <li>withdraw your consent to our use of your information; and</li>
          <li>
            ask questions or make a complaint about our handling of your
            information.
          </li>
        </ul>
        <p>
          Submit requests to <MailLink />. We may need to verify your identity
          before acting. We respond to access requests within thirty days where
          required by PIPEDA. If you are not satisfied with our response, you
          may contact the Office of the Privacy Commissioner of Canada.
        </p>
      </>
    ),
  },
  {
    heading: "Commercial Electronic Messages",
    body: (
      <p>
        Any commercial electronic messages we send comply with Canada&apos;s
        Anti-Spam Legislation (CASL). They identify {site.name} as the sender,
        include our contact information, and provide a means to unsubscribe. We
        will act on an unsubscribe request within ten business days. Messages
        sent directly in reply to your own inquiry are not marketing messages.
      </p>
    ),
  },
  {
    heading: "Children's Privacy",
    body: (
      <p>
        This website is intended for business audiences and is not directed to
        children. We do not knowingly collect personal information from
        individuals under the age of majority in their province of residence. If
        you believe a child has submitted information to us, contact{" "}
        <MailLink /> and we will delete it.
      </p>
    ),
  },
  {
    heading: "Third-Party Links",
    body: (
      <p>
        This website links to third-party sites, including our LinkedIn profile.
        We do not control those sites and are not responsible for their privacy
        practices. Review the privacy policy of any third-party site you visit.
      </p>
    ),
  },
  {
    heading: "Changes to This Policy",
    body: (
      <p>
        We may update this policy to reflect changes in our practices or legal
        obligations. The effective date at the top of this page indicates when
        it was last revised. Material changes affecting how we use information
        already collected will be communicated to affected individuals where
        practicable and required.
      </p>
    ),
  },
  {
    heading: "How to Contact Us",
    body: (
      <>
        <p>
          Direct privacy questions, access requests, and complaints to our
          Privacy Officer:
        </p>
        <p className="rounded-xl border border-slate-200 bg-paper p-4">
          {site.name}
          <br />
          {site.location}
          <br />
          Email: <MailLink />
          <br />
          Phone: {site.phone}
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={`How ${site.name} collects, uses, discloses, and safeguards personal information submitted through this website.`}
      sections={sections}
    />
  );
}
