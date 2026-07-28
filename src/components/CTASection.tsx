import { Container } from "./Container";
import { Button } from "./Button";

export function CTASection({
  eyebrow,
  title,
  description,
  primaryLabel = "Start a Conversation",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-accent-blue/20 blur-3xl"
        aria-hidden="true"
      />
      <Container className="relative py-20 text-center">
        {eyebrow && (
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyan">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-400">
            {description}
          </p>
        )}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button href={primaryHref} variant="primary">
            {primaryLabel}
          </Button>
          {secondaryLabel && secondaryHref && (
            <Button href={secondaryHref} variant="outline">
              {secondaryLabel}
            </Button>
          )}
        </div>
      </Container>
    </section>
  );
}
