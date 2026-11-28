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
      if (!window.__homeInit) await load("/home/home.js?v=1");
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
    return () => {
      cancelled = true;
      root?.removeEventListener("click", onClick);
      destroy?.();
    };
  }, [router]);

  return null;
}
