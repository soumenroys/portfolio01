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
      try {
        if (!window.THREE) await load("/vendor/three/three.min.js");
      } catch {
        // No 3D: the rest of the page still works.
      }
      if (!window.__homeInit) await load("/home/home.js?v=2");
      if (!cancelled && window.__homeInit) destroy = window.__homeInit();
    })().catch(() => {});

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
      destroy?.();
    };
  }, [router]);

  return null;
}
