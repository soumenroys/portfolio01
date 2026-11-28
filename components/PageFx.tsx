// components/PageFx.tsx
// Motion for the sub-pages, added after hydration so the server HTML stays
// complete without JavaScript: blocks rise in as they scroll into view, big
// figures count up, and a thin bar shows reading progress.
"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const NUM = /^([$~≈]?)(\d{1,3}(?:,\d{3})*|\d+)(\.\d+)?([%+×xKkMm]*\+?)$/;

function countUp(el: HTMLElement) {
  if (el.dataset.counted) return;
  const raw = (el.textContent || "").trim();
  const m = raw.match(NUM);
  if (!m) return;
  el.dataset.counted = "1";
  const [, pre, int, dec, suf] = m;
  const target = parseFloat(int.replace(/,/g, "") + (dec || ""));
  const decimals = dec ? dec.length - 1 : 0;
  const t0 = performance.now();
  const dur = 1100;
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / dur);
    const e = 1 - Math.pow(1 - k, 3);
    el.textContent = pre + (target * e).toFixed(decimals) + suf;
    if (k < 1) requestAnimationFrame(step);
    else el.textContent = raw;
  };
  requestAnimationFrame(step);
}

export default function PageFx() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".sub");
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.add("fx");

    const targets = Array.from(
      root.querySelectorAll<HTMLElement>(
        "section, li, h2, table, figure, [data-reveal], [class*='rounded-'][class*='border-white']",
      ),
    ).filter((el) => !el.closest(".rv") || el.matches("li"));
    const nums = Array.from(root.querySelectorAll<HTMLElement>("div, span, strong, b, p, dd, dt")).filter((el) => {
      if (el.children.length) return false;
      const s = parseFloat(getComputedStyle(el).fontSize);
      return s >= 20 && NUM.test((el.textContent || "").trim());
    });

    if (reduce || !("IntersectionObserver" in window)) return;
    const vh = window.innerHeight;
    targets.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.92) return; // already on screen: leave as is
      el.classList.add("rv");
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target as HTMLElement;
          el.classList.add("in");
          el.querySelectorAll<HTMLElement>("*").forEach((c) => nums.includes(c) && countUp(c));
          if (nums.includes(el)) countUp(el);
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((el) => io.observe(el));
    nums.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? Math.min(1, window.scrollY / h) : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return <div className="progress" ref={bar} aria-hidden="true" />;
}
