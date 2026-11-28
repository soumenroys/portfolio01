// components/SubChrome.tsx
// Breadcrumb above and "keep exploring" links below every sub-page.
"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { findPage, groupOf, nextPages } from "@/lib/sitemap";

export function Crumbs() {
  const pathname = usePathname();
  const page = findPage(pathname);
  const g = groupOf(pathname);
  if (!page) return null;
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {g && g.href !== pathname ? (
        <>
          <i>/</i>
          <Link href={g.href as Route}>{g.title}</Link>
        </>
      ) : null}
      <i>/</i>
      <span aria-current="page">{page.label}</span>
    </nav>
  );
}

export function NextStrip() {
  const pathname = usePathname();
  const next = nextPages(pathname, 3);
  if (!next.length) return null;
  return (
    <nav className="next-strip" aria-label="Keep exploring">
      {next.map((p) => (
        <Link key={p.href} href={p.href as Route}>
          <small>Keep exploring</small>
          <span>{p.label} →</span>
          {p.note ? <em style={{ display: "block", fontStyle: "normal", fontSize: 13, color: "var(--muted)" }}>{p.note}</em> : null}
        </Link>
      ))}
    </nav>
  );
}
