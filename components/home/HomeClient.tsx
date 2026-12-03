// components/home/HomeClient.tsx
// Boots the home page's interactive layer (3D plant, carousel, career dial,
// book, sheets) once the server-rendered markup is on screen, and tears it
// down on navigation. Internal links inside the markup use client routing.
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Route } from "next";

declare global {
  interface Window {
    THREE?: unknown;
    __homeInit?: () => (() => void) | undefined;
  }
}

function load(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[data-src="${src}"]`);
    if (existing) {
      if (existing.dataset.ready) resolve();
      else existing.addEventListener("load", () => resolve(), { once: true });
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.dataset.src = src;
    s.onload = () => {
      s.dataset.ready = "1";
      resolve();
    };
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(s);
  });
}

export default function HomeClient() {
  const router = useRouter();

  useEffect(() => {
    let destroy: (() => void) | undefined;
    let cancelled = false;
    (async () => {
      // Fetch both in parallel; home.js needs THREE only when __homeInit runs.
      const three = window.THREE
        ? Promise.resolve()
        : load("/vendor/three/three.min.js").catch(() => {
            // No 3D: the rest of the page still works.
          });
      const home = window.__homeInit ? Promise.resolve() : load("/home/home.js?v=4");
      await Promise.all([three, home]);
      if (!cancelled && window.__homeInit) destroy = window.__homeInit();
    })().catch(() => {});

    // Text tickers start right away, without waiting for the 600 KB 3D
    // library, so they also run on slow mobile connections. With "Reduce
    // motion" on, the text still changes, just without the slide.
    const stopTickers = startTickers();

    const root = document.querySelector(".home");
    const onClick = (e: Event) => {
      const me = e as MouseEvent;
      if (me.defaultPrevented || me.button !== 0 || me.metaKey || me.ctrlKey || me.shiftKey || me.altKey) return;
      const a = (me.target as Element | null)?.closest?.("a[href^='/']") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href") || "/";
      if (/\.(pdf|jpg|png|webp)$/i.test(href)) return;
      e.preventDefault();
      router.push(href as Route);
    };
    root?.addEventListener("click", onClick);

    // Full-screen view of the 3D plant. Uses the Fullscreen API where it
    // exists and a fixed overlay elsewhere (iPhone Safari has no element
    // fullscreen). The scene re-fits on the window resize event.
    const box = document.getElementById("twinBox");
    const refit = () => window.dispatchEvent(new Event("resize"));
    const setMax = (on: boolean) => {
      box?.classList.toggle("max", on);
      document.body.classList.toggle("twin-max", on);
      document.querySelectorAll<HTMLElement>("[data-fs]").forEach((b) => {
        b.setAttribute("aria-pressed", String(on));
        if (b.classList.contains("fs-btn")) b.setAttribute("aria-label", on ? "Exit full screen" : "Full screen");
      });
      requestAnimationFrame(refit);
    };
    const isMax = () => !!box?.classList.contains("max");
    const onFs = (e: Event) => {
      const btn = (e.target as Element | null)?.closest?.("[data-fs]");
      if (!btn || !box) return;
      e.preventDefault();
      if (isMax()) {
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        setMax(false);
        return;
      }
      setMax(true);
      if (box.requestFullscreen) box.requestFullscreen().catch(() => {});
    };
    const onFsChange = () => {
      if (!document.fullscreenElement && isMax()) setMax(false);
      else refit();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMax()) setMax(false);
    };
    root?.addEventListener("click", onFs);
    document.addEventListener("fullscreenchange", onFsChange);
    document.addEventListener("keydown", onKey);

    return () => {
      cancelled = true;
      root?.removeEventListener("click", onClick);
      root?.removeEventListener("click", onFs);
      document.removeEventListener("fullscreenchange", onFsChange);
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("twin-max");
      stopTickers();
      destroy?.();
    };
  }, [router]);

  return null;
}

// Hero word ("grows", "scales", ...) and the Imotara language ticker.
function startTickers(): () => void {
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const timers: number[] = [];
  const later = (f: () => void, ms: number) => timers.push(window.setTimeout(f, ms));

  const words = ["grows", "scales", "modernises", "protects"];
  let wi = 0;
  const rot = document.getElementById("rot");
  const tickWord = () => {
    if (!rot || document.hidden) return;
    const next = () => {
      wi = (wi + 1) % words.length;
      rot.textContent = words[wi];
    };
    if (reduce) return next();
    rot.style.opacity = "0";
    rot.style.transform = "translateY(-8px)";
    later(() => {
      next();
      rot.style.transform = "translateY(8px)";
      requestAnimationFrame(() => {
        rot.style.opacity = "1";
        rot.style.transform = "none";
      });
    }, 400);
  };

  const langs = document.getElementById("langs");
  const n = langs?.children.length ?? 0;
  let li = 0;
  const tickLang = () => {
    if (!langs || n < 2 || document.hidden) return;
    li++;
    langs.style.transform = `translateY(${-40 * li}px)`;
    if (li === n - 1) {
      // The last entry repeats the first: jump back without animating.
      later(() => {
        langs.style.transition = "none";
        li = 0;
        langs.style.transform = "translateY(0)";
        void langs.offsetWidth;
        langs.style.transition = "";
      }, reduce ? 0 : 650);
    }
  };

  const iv = [
    window.setInterval(tickWord, reduce ? 3500 : 2600),
    window.setInterval(tickLang, reduce ? 3000 : 1800),
  ];
  return () => {
    iv.forEach((id) => window.clearInterval(id));
    timers.forEach((id) => window.clearTimeout(id));
  };
}
