import { Container } from "@/components/Container";
import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-32 text-white">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative text-center">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyan">
          404
        </p>
        <h1 className="font-display mt-4 text-3xl font-semibold sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-slate-400">
          The page you&apos;re looking for doesn&apos;t exist or may have
          moved.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/" variant="primary">Return Home</Button>
        </div>
      </Container>
    </section>
  );
}
