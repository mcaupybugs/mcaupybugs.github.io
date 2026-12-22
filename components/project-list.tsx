import type { Project } from "@/lib/data";

export default function ProjectList({ items }: { items: Project[] }) {
  return (
    <ul className="grid gap-x-12 gap-y-8 md:grid-cols-2">
      {items.map((p) => {
        const title = (
          <span className="font-medium">
            {p.name}
            {p.href && <span className="ml-1 inline-block text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>}
          </span>
        );
        return (
          <li key={p.name} className="group">
            <div className="flex items-baseline justify-between gap-4">
              {p.href ? <a href={p.href} target="_blank" rel="noreferrer">{title}</a> : title}
              <span className="shrink-0 font-mono text-xs text-muted tabular-nums">{p.year}</span>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-muted sm:text-[15px]">{p.description}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <span key={t} className="rounded border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted">{t}</span>
              ))}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
