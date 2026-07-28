import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { LinkedInIcon } from "./LinkedInIcon";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { footerNav, site } from "@/lib/site";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="font-display text-sm font-semibold text-white">{title}</h3>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-slate-400 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Gogu Technologies Inc. helps organizations design, build,
              modernize, and scale technology solutions that create
              measurable business value.
            </p>
            <div className="mt-6 space-y-2 text-sm text-slate-400">
              <p className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0" aria-hidden="true" />
                {site.location}
              </p>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                {site.email}
              </a>
              <a
                href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                {site.phone}
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white"
              >
                <LinkedInIcon className="size-4 shrink-0" />
                LinkedIn
              </a>
            </div>
          </div>

          <FooterColumn title="Services" links={footerNav.services} />
          <FooterColumn title="Industries" links={footerNav.industries} />
          <div className="space-y-10">
            <FooterColumn title="Company" links={footerNav.company} />
            <FooterColumn title="Legal" links={footerNav.legal} />
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 lg:flex-row lg:items-center">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Gogu Technologies Inc. All rights
            reserved. Established {site.foundedYear}.
          </p>
          <Button href="/contact" variant="outline" className="text-xs">
            Book a Consultation
          </Button>
        </div>
      </Container>
    </footer>
  );
}
