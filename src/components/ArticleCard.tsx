export function ArticleCard({
  category,
  title,
  description,
}: {
  category: string;
  title: string;
  description: string;
}) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-wide text-accent-blue">
          {category}
        </span>
        <span className="rounded-full border border-slate-300 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
          Draft
        </span>
      </div>
      <h3 className="font-display mt-4 text-lg font-semibold text-navy-950">
        {title}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-slate-500">
        {description}
      </p>
    </article>
  );
}
