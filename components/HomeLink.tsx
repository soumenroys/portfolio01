// components/HomeLink.tsx
// Link to the home page that always lands at the very top. A plain
// <Link href="/"> does nothing when you are already on "/", and coming from
// another page the home page's late layout (3D model) can leave the view a
// little below the top, so the top is enforced in both cases.
"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

function toTop() {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
}

export default function HomeLink({ children, title }: { children: ReactNode; title?: string }) {
  const pathname = usePathname();
  const pending = useRef(false);

  useEffect(() => {
    if (pathname !== "/" || !pending.current) return;
    pending.current = false;
    toTop();
    const a = requestAnimationFrame(toTop);
    const t = window.setTimeout(toTop, 300);
    return () => {
      cancelAnimationFrame(a);
      window.clearTimeout(t);
    };
  }, [pathname]);

  return (
    <Link
      href={"/" as Route}
      title={title}
      onClick={(e) => {
        if (pathname === "/") {
          e.preventDefault();
          toTop();
        } else {
          pending.current = true;
        }
      }}
    >
      {children}
    </Link>
  );
}
