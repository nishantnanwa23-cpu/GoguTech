import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { IndustryCard } from "@/components/IndustryCard";
import { FeatureGrid } from "@/components/FeatureGrid";
import { ProcessSteps } from "@/components/ProcessSteps";
import { CTASection } from "@/components/CTASection";
import { HeroVisual } from "@/components/HeroVisual";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/content/services";
import { industries } from "@/lib/content/industries";
import {
  Gauge, Layers, Bot, Users2, ShieldCheck, TrendingUp,
  Workflow, LineChart, Repeat2, Sparkles,
} from "lucide-react";

const outcomes = [
  { title: "Faster product delivery", icon: Gauge },
  { title: "Lower operational complexity", icon: Layers },
  { title: "Improved application performance", icon: TrendingUp },
  { title: "Increased automation", icon: Bot },
  { title: "Better customer experiences", icon: Users2 },
  { title: "More reliable technology platforms", icon: ShieldCheck },
  { title: "Stronger delivery governance", icon: Workflow },
  { title: "Scalable digital infrastructure", icon: Repeat2 },
  { title: "Improved decision-making through AI", icon: LineChart },
  { title: "Reduced technology risk", icon: ShieldCheck },
];

const aiCapabilities = [
  "Automate repetitive processes",
  "Improve employee productivity",
  "Enhance customer engagement",
  "Support decision-making",
  "Create intelligent digital experiences",
  "Modernize knowledge management",
  "Improve operational efficiency",
];

const whyGogu = [
  {
    title: "Deep technical expertise",
    description: "Across modern technology stacks, cloud platforms, and architecture patterns.",
  },
  {
    title: "Enterprise-scale delivery experience",
    description: "Structured methods for coordinating complex, multi-team initiatives.",
  },
  {
    title: "AI-driven solutions focused on business value",
    description: "Practical AI applications tied to measurable outcomes, not hype.",
  },
  {
    title: "Agile and transparent delivery",
    description: "Clear visibility into progress, decisions, and risk throughout every engagement.",
  },
  {
    title: "Flexible engagement models",
    description: "Project-based, dedicated teams, or advisory — matched to your needs.",
  },
  {
    title: "Scalable and future-ready architecture",
    description: "Systems designed to support growth rather than constrain it.",
  },
  {
    title: "Collaborative consulting approach",
    description: "We work alongside your teams, not apart from them.",
  },
  {
    title: "Commitment to measurable outcomes",
    description: "Every engagement is grounded in business results.",
  },
  {
    title: "Long-term partnership mindset",
    description: "Built for organizations that want a lasting technology partner.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-40 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-accent-blue/20 blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative grid grid-cols-1 items-center gap-16 py-24 sm:py-28 lg:grid-cols-2 lg:py-32">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyan">
              Toronto-Based Technology Consulting
            </p>
            <h1 className="font-display mt-5 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              Transforming Businesses Through Technology, Innovation, and AI
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
              Gogu Technologies helps organizations design, build, modernize,
              and scale technology solutions that improve performance,
              enhance customer experiences, and create measurable business
              value.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button href="/contact" variant="primary">Book a Consultation</Button>
              <Button href="/services" variant="outline">Explore Our Services</Button>
            </div>
          </div>
          <HeroVisual />
        </Container>
      </section>

      {/* Trusted Technology Partner */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Who We Are"
              title="Technology Strategy Meets Execution"
              description="Gogu Technologies Inc. is a Toronto-based technology consulting and delivery company serving organizations across North America. We combine strategic consulting, technical expertise, modern engineering, and AI to solve complex business challenges."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-3xl text-base leading-relaxed text-slate-500 sm:text-lg">
              We partner with organizations from strategy through delivery,
              helping them turn complex technology challenges into scalable,
              practical, and future-ready solutions.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Services Overview */}
      <section className="bg-paper py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="What We Do"
            title="End-to-End Technology Services"
            description="From strategy and architecture through engineering, testing, and continuous improvement."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={i * 0.05}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Business Outcomes */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Business Impact"
            title="Technology Solutions Built Around Business Outcomes"
            align="center"
          />
          <div className="mt-12">
            <FeatureGrid items={outcomes} columns={4} />
          </div>
        </Container>
      </section>

      {/* AI Section */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute left-[-10%] top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-accent-violet/20 blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-white/5 text-accent-cyan">
                <Sparkles className="size-6" aria-hidden="true" />
              </span>
              <h2 className="font-display mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
                Unlock New Business Value with Artificial Intelligence
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
                Gogu Technologies helps organizations use Generative AI,
                machine learning, intelligent automation, and data-driven
                systems to create meaningful business impact.
              </p>
              <div className="mt-8">
                <Button href="/ai-solutions" variant="primary">Explore AI Solutions</Button>
              </div>
            </div>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {aiCapabilities.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-slate-200"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Industries */}
      <section className="bg-ink py-20 text-white sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Who We Serve"
            title="Industries We Support"
            tone="dark"
            description="We bring technology expertise to organizations across a wide range of industries."
          />
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry) => (
              <IndustryCard key={industry.slug} industry={industry} />
            ))}
          </div>
        </Container>
      </section>

      {/* Why Gogu */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Why Gogu Technologies"
            title="Why Organizations Choose Gogu Technologies"
            align="center"
          />
          <div className="mt-12">
            <FeatureGrid items={whyGogu} columns={3} />
          </div>
        </Container>
      </section>

      {/* Engagement Process */}
      <section className="bg-paper py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="How We Work"
            title="A Clear Path from Strategy to Impact"
            align="center"
          />
          <div className="mt-12">
            <ProcessSteps />
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Let's Talk"
        title="Ready to Move Your Technology Strategy Forward?"
        description="Speak with Gogu Technologies about your next software, cloud, AI, modernization, or digital transformation initiative."
        primaryLabel="Start a Conversation"
        primaryHref="/contact"
      />
    </>
  );
}
