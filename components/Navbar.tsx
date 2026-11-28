// components/Navbar.tsx
// Sticky pill navigation in the "executive console" style. Desktop shows the
// four page groups as menus; small screens get a full-height drawer listing
// every page. The theme button flips html[data-theme] and remembers the choice.
"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { GROUPS } from "@/lib/sitemap";

function subscribeTheme(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => obs.disconnect();
}
const readTheme = (): "light" | "dark" => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

function useTheme() {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "light" as const);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };
  return { theme, toggle };
}

export function ThemeIcon({ theme }: { theme: "light" | "dark" }) {
  return theme === "dark" ? (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState<number | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation (adjusting state during render, not in an effect),
  // and on outside click and Escape.
  const [navPath, setNavPath] = useState(pathname);
  if (navPath !== pathname) {
    setNavPath(pathname);
    setOpen(null);
    setDrawer(false);
  }
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setDrawer(false);
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
  }, [drawer]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));
  const groupActive = (i: number) => GROUPS[i].pages.some((p) => isActive(p.href));

  return (
    <header className={`site-head${scrolled ? " scrolled" : ""}`}>
      <div className="wrap">
        <Link className="brand" href="/">
          Soumen Roy
          <small>Technology &amp; transformation leadership</small>
        </Link>

        <nav className="nav" aria-label="Main" ref={navRef}>
          {GROUPS.map((g, i) => (
            <div className="dd" key={g.title}>
              <button
                aria-expanded={open === i}
                aria-haspopup="true"
                aria-current={groupActive(i) ? "page" : undefined}
                onClick={() => setOpen(open === i ? null : i)}
                onMouseEnter={() => setOpen(i)}
              >
                {g.title}
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              {open === i && (
                <div className="menu" role="menu" onMouseLeave={() => setOpen(null)}>
                  {g.pages.map((p, k) => (
                    <div key={p.href}>
                      {k === 1 && g.pages[0].href === g.href && g.title !== "About" ? <hr /> : null}
                      <Link
                        role="menuitem"
                        href={p.href as Route}
                        aria-current={isActive(p.href) ? "page" : undefined}
                      >
                        {p.label}
                        {p.note ? <small>{p.note}</small> : null}
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link href={"/publications" as Route} aria-current={isActive("/publications") ? "page" : undefined}>
            Book
          </Link>
          <Link href={"/imotara" as Route} aria-current={isActive("/imotara") ? "page" : undefined}>
            Imotara
          </Link>
          <button className="theme-btn" onClick={toggle} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
            <ThemeIcon theme={theme} />
          </button>
          <Link className="cta" href={"/contact" as Route}>
            Contact
          </Link>
        </nav>

        <button className="burger" onClick={() => setDrawer(true)} aria-expanded={drawer} aria-controls="drawer">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          Menu
        </button>
      </div>

      {drawer && (
        <div className="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="All pages">
          <div className="top">
            <Link className="brand" href="/">
              Soumen Roy
            </Link>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="burger" onClick={toggle} aria-label="Switch theme">
                <ThemeIcon theme={theme} />
              </button>
              <button className="burger" onClick={() => setDrawer(false)} aria-label="Close menu">
                ✕
              </button>
            </div>
          </div>
          <div className="grp">
            <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
              Home
            </Link>
          </div>
          {GROUPS.map((g) => (
            <div className="grp" key={g.title}>
              <b>{g.title}</b>
              {g.pages.map((p) => (
                <Link key={p.href} href={p.href as Route} aria-current={isActive(p.href) ? "page" : undefined}>
                  {p.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
