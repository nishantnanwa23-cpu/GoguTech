import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceIcons } from "./IconMap";
import type { Service } from "@/lib/content/services";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = serviceIcons[service.icon];

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-accent-blue/30 hover:shadow-[0_20px_50px_-20px_rgba(59,109,246,0.25)]"
    >
      <div className="flex items-start justify-between">
        <span className="inline-flex size-11 items-center justify-center rounded-xl bg-navy-950 text-accent-cyan">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <ArrowUpRight className="size-5 text-slate-400 transition-colors group-hover:text-accent-blue" aria-hidden="true" />
      </div>
      <h3 className="font-display mt-6 text-lg font-semibold text-navy-950">
        {service.title}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-slate-500">
        {service.summary}
      </p>
      <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-accent-blue">
        {service.benefit}
      </p>
    </Link>
  );
}
