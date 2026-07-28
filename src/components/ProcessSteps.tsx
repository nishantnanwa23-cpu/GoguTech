import { processSteps } from "@/lib/content/process";

export function ProcessSteps({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
      {processSteps.map((step) => (
        <li
          key={step.number}
          className={`rounded-2xl border p-6 ${
            tone === "dark"
              ? "border-white/10 bg-white/[0.03]"
              : "border-slate-200 bg-white"
          }`}
        >
          <span className="font-display text-3xl font-semibold text-accent-blue">
            {step.number}
          </span>
          <h3
            className={`font-display mt-4 text-lg font-semibold ${
              tone === "dark" ? "text-white" : "text-navy-950"
            }`}
          >
            {step.title}
          </h3>
          <p
            className={`mt-2 text-sm leading-relaxed ${
              tone === "dark" ? "text-slate-400" : "text-slate-500"
            }`}
          >
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
