// components/FigureLinks.tsx
// A row of figures where every number opens the page that explains it.
import Link from "next/link";
import type { Route } from "next";

export type FigureLink = { value: string; label: string; href: string };

export default function FigureLinks({ items }: { items: FigureLink[] }) {
  return (
    <div className="my-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
      {items.map((f) => (
        <Link
          key={f.label}
          href={f.href as Route}
          className="stat-link rounded-xl border border-white/10 bg-white/3 p-4 text-center"
        >
          <div className="stat-v text-2xl font-bold text-accent">{f.value}</div>
          <div className="text-xs text-slate-400 mt-1 leading-snug">{f.label} →</div>
        </Link>
      ))}
    </div>
  );
}
