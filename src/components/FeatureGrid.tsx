import { Check, type LucideIcon } from "lucide-react";

export type Feature = {
  title: string;
  description?: string;
  icon?: LucideIcon;
};

export function FeatureGrid({
  items,
  columns = 3,
  tone = "light",
}: {
  items: Feature[];
  columns?: 2 | 3 | 4;
  tone?: "light" | "dark";
}) {
  const cols =
    columns === 2
      ? "sm:grid-cols-2"
      : columns === 4
        ? "sm:grid-cols-2 lg:grid-cols-4"
        : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={`grid grid-cols-1 gap-5 ${cols}`}>
      {items.map((item) => {
        const Icon = item.icon ?? Check;
        return (
          <div
            key={item.title}
            className={`rounded-2xl border p-6 ${
              tone === "dark"
                ? "border-white/10 bg-white/[0.03]"
                : "border-slate-200 bg-white"
            }`}
          >
            <span
              className={`inline-flex size-9 items-center justify-center rounded-lg ${
                tone === "dark"
                  ? "bg-white/5 text-accent-cyan"
                  : "bg-navy-950 text-accent-cyan"
              }`}
            >
              <Icon className="size-4" aria-hidden="true" />
            </span>
            <h3
              className={`font-display mt-4 text-base font-semibold ${
                tone === "dark" ? "text-white" : "text-navy-950"
              }`}
            >
              {item.title}
            </h3>
            {item.description && (
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  tone === "dark" ? "text-slate-400" : "text-slate-500"
                }`}
              >
                {item.description}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
