import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms governing use of the Gogu Technologies Inc. website, including permitted use, intellectual property, disclaimers, and governing law.",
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
    heading: "Acceptance of These Terms",
    body: (
      <>
        <p>
          This website is operated by {site.name} (&quot;Gogu
          Technologies&quot;, &quot;we&quot;, &quot;us&quot;), a company located
          in {site.location}. By accessing or using this website, you agree to
          these Terms of Use and to our{" "}
          <a
            href="/privacy-policy"
            className="text-accent-blue underline underline-offset-2"
          >
            Privacy Policy
          </a>
          .
        </p>
        <p>
          If you do not agree, please discontinue use of this website. If you
          use this website on behalf of an organization, you confirm that you
          have authority to bind that organization to these terms.
        </p>
      </>
    ),
  },
  {
    heading: "Informational Purpose Only",
    body: (
      <>
        <p>
          The content on this website describes {site.name} and the categories
          of services we offer. It is general information only.
        </p>
        <p>
          Nothing on this website constitutes professional, technical, legal,
          financial, or investment advice, and it should not be relied upon as a
          substitute for advice tailored to your circumstances. No consulting
          relationship is created by using this website or by submitting a form.
          A consulting relationship arises only under a written agreement signed
          by both parties.
        </p>
        <p>
          Descriptions of capabilities and outcomes on this website are
          illustrative of the work we do. They are not guarantees or predictions
          of results for any particular engagement.
        </p>
      </>
    ),
  },
  {
    heading: "Permitted Use",
    body: (
      <>
        <p>
          You may access and use this website for lawful purposes related to
          evaluating our services, contacting us, or exploring career
          opportunities. You may view, download, and print pages for your own
          internal reference.
        </p>
        <p>
          Any other use requires our prior written permission.
        </p>
      </>
    ),
  },
  {
    heading: "Prohibited Use",
    body: (
      <>
        <p>You agree not to:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            use this website in violation of any applicable law or regulation;
          </li>
          <li>
            submit false, misleading, or impersonating information through any
            form;
          </li>
          <li>
            transmit unsolicited commercial messages, spam, malware, or harmful
            code;
          </li>
          <li>
            attempt to gain unauthorized access to this website, its server, or
            any connected system;
          </li>
          <li>
            probe, scan, or test the vulnerability of this website, or
            circumvent any security or authentication measure;
          </li>
          <li>
            interfere with or disrupt the operation of this website, including by
            imposing an unreasonable load on our infrastructure;
          </li>
          <li>
            use automated means to scrape, harvest, or systematically extract
            content or contact information from this website; or
          </li>
          <li>
            reproduce, republish, resell, or create derivative works from
            website content except as permitted above.
          </li>
        </ul>
      </>
    ),
  },
  {
    heading: "Intellectual Property",
    body: (
      <>
        <p>
          All content on this website — including text, graphics, layout,
          design, logos, and the {site.shortName} name and marks — is owned by{" "}
          {site.name} or its licensors and is protected by Canadian and
          international intellectual property laws.
        </p>
        <p>
          Except for the limited permission described above, no licence or right
          in this content is granted to you. You may not use our name, logo, or
          marks without our prior written consent.
        </p>
      </>
    ),
  },
  {
    heading: "Information You Submit",
    body: (
      <>
        <p>
          You are responsible for the accuracy of the information you submit and
          for having the right to share it with us. Do not submit information
          that is confidential to a third party, subject to a non-disclosure
          obligation, or otherwise not yours to disclose.
        </p>
        <p>
          Information submitted through our forms is handled as described in our{" "}
          <a
            href="/privacy-policy"
            className="text-accent-blue underline underline-offset-2"
          >
            Privacy Policy
          </a>
          . Our forms are not a secure channel for sensitive material, and
          unsolicited submissions are not treated as confidential unless we have
          a signed agreement providing otherwise.
        </p>
        <p>
          We welcome inquiries but do not accept unsolicited ideas, proposals, or
          materials submitted for evaluation as intellectual property. Any such
          submission may be used by us without restriction or compensation.
        </p>
      </>
    ),
  },
  {
    heading: "Availability of the Website",
    body: (
      <p>
        We aim to keep this website available and current, but we may modify,
        suspend, or discontinue any part of it at any time without notice. We do
        not guarantee uninterrupted or error-free availability, and we are not
        responsible for interruptions caused by maintenance, third-party
        providers, or circumstances beyond our reasonable control.
      </p>
    ),
  },
  {
    heading: "Third-Party Links",
    body: (
      <p>
        This website contains links to third-party websites, including our
        LinkedIn profile. Those websites are not under our control. We provide
        links for convenience only, and a link does not imply endorsement. We
        are not responsible for the content, accuracy, or practices of any
        third-party website, and your use of them is at your own risk and
        subject to their terms.
      </p>
    ),
  },
  {
    heading: "Disclaimer of Warranties",
    body: (
      <p>
        This website and its content are provided on an &quot;as is&quot; and
        &quot;as available&quot; basis without warranties or conditions of any
        kind, whether express, implied, or statutory. To the fullest extent
        permitted by law, we disclaim all implied warranties and conditions,
        including those of merchantability, fitness for a particular purpose,
        title, non-infringement, accuracy, and that the website will be
        uninterrupted, secure, or free of errors or harmful components. Some
        jurisdictions do not permit the exclusion of certain warranties, so
        parts of this section may not apply to you.
      </p>
    ),
  },
  {
    heading: "Limitation of Liability",
    body: (
      <>
        <p>
          To the fullest extent permitted by applicable law, {site.name} and its
          directors, officers, employees, and contractors will not be liable for
          any indirect, incidental, special, consequential, punitive, or
          exemplary damages, or for any loss of profits, revenue, data,
          business, or goodwill, arising out of or relating to your use of or
          inability to use this website, whether based in contract, tort
          (including negligence), or any other legal theory, and even if we have
          been advised of the possibility of such damages.
        </p>
        <p>
          Our total aggregate liability arising out of or relating to this
          website will not exceed one hundred Canadian dollars (CAD $100).
        </p>
        <p>
          Nothing in these terms excludes or limits liability that cannot be
          excluded or limited under applicable law.
        </p>
      </>
    ),
  },
  {
    heading: "Indemnification",
    body: (
      <p>
        You agree to indemnify and hold harmless {site.name} and its directors,
        officers, employees, and contractors from any claims, liabilities,
        damages, losses, and reasonable legal costs arising out of your breach of
        these terms, your misuse of this website, or your violation of any law or
        third-party right in connection with your use of this website.
      </p>
    ),
  },
  {
    heading: "Changes to These Terms",
    body: (
      <p>
        We may revise these terms at any time. The effective date at the top of
        this page indicates when they were last updated. Changes apply from the
        date they are posted, and your continued use of this website after that
        date constitutes acceptance of the revised terms. Please review this page
        periodically.
      </p>
    ),
  },
  {
    heading: "Governing Law and Jurisdiction",
    body: (
      <p>
        These terms are governed by and construed in accordance with the laws of
        the {site.jurisdiction} and the federal laws of Canada applicable
        therein, without regard to conflict-of-laws rules. You agree that the
        courts of Ontario have exclusive jurisdiction over any dispute arising
        out of or relating to these terms or this website, and you submit to the
        jurisdiction of those courts.
      </p>
    ),
  },
  {
    heading: "General",
    body: (
      <p>
        If any provision of these terms is found to be unenforceable, that
        provision will be limited or severed to the minimum extent necessary and
        the remaining provisions will continue in full force. Our failure to
        enforce any provision is not a waiver of it. These terms, together with
        our Privacy Policy, constitute the entire agreement between you and us
        regarding this website. You may not assign these terms without our
        written consent.
      </p>
    ),
  },
  {
    heading: "How to Contact Us",
    body: (
      <>
        <p>Questions about these terms may be directed to:</p>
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

export default function TermsOfUsePage() {
  return (
    <LegalPage
      title="Terms of Use"
      intro={`The terms governing your use of the ${site.name} website.`}
      sections={sections}
    />
  );
}
