import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industryIcons } from "./IconMap";
import type { Industry } from "@/lib/content/industries";

export function IndustryCard({ industry }: { industry: Industry }) {
  const Icon = industryIcons[industry.icon];

  return (
    <Link
      href={`/industries/${industry.slug}`}
      className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-200 hover:border-accent-blue/40 hover:bg-white/[0.06]"
    >
      <div className="flex items-center gap-4">
        <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-accent-cyan">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <span className="font-display text-base font-medium text-white">
          {industry.title}
        </span>
      </div>
      <ArrowUpRight
        className="size-5 shrink-0 text-slate-400 transition-colors group-hover:text-accent-cyan"
        aria-hidden="true"
      />
    </Link>
  );
}
