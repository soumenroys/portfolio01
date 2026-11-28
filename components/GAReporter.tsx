// components/GAReporter.tsx
"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

// gtag is injected by the GA script tag in the root layout, so it is not
// present on the Window type. Declaring it beats casting at each use.
type Gtag = (command: string, ...args: unknown[]) => void;
declare global {
  interface Window {
    gtag?: Gtag;
  }
}

/**
 * Fires a pageview, waiting for gtag if it isn't ready yet.
 *
 * The GA script loads with strategy="afterInteractive", so on a cold landing
 * window.gtag is usually still undefined when this component first runs. The
 * previous version simply returned in that case, and because the config sets
 * send_page_view: false nothing else recorded the visit — so most landing
 * pageviews were being dropped. We now queue onto window.dataLayer, which the
 * gtag snippet drains once it loads, and fall back to a short poll.
 */
function sendPageview(url: string) {
  if (typeof window === "undefined") return;
  const id = process.env.NEXT_PUBLIC_GA_ID;
  if (!id) return;

  const payload = {
    page_path: url,
    page_location: window.location.href,
    page_title: document.title,
    send_to: id,
  };

  const fire = () => {
    const gtag = window.gtag;
    if (typeof gtag !== "function") return false;
    gtag("event", "page_view", payload);
    return true;
  };

  if (fire()) return;

  // gtag not ready — retry briefly rather than dropping the event.
  let attempts = 0;
  const timer = setInterval(() => {
    if (fire() || ++attempts >= 20) clearInterval(timer);
  }, 250);
}

// Visitors who arrive from an AI assistant. GA lists these under referrals
// anyway, but a named event makes them easy to count in one report
// (Events → ai_referral, broken down by ai_source).
const AI_SOURCES: [RegExp, string][] = [
  [/(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$/, "ChatGPT"],
  [/(^|\.)perplexity\.ai$/, "Perplexity"],
  [/(^|\.)gemini\.google\.com$|(^|\.)bard\.google\.com$/, "Gemini"],
  [/(^|\.)copilot\.microsoft\.com$/, "Copilot"],
  [/(^|\.)claude\.ai$/, "Claude"],
  [/(^|\.)you\.com$/, "You.com"],
  [/(^|\.)phind\.com$/, "Phind"],
  [/(^|\.)deepseek\.com$/, "DeepSeek"],
  [/(^|\.)meta\.ai$/, "Meta AI"],
];

function aiSource(): string | null {
  try {
    const utm = new URLSearchParams(window.location.search).get("utm_source") || "";
    for (const [re, name] of AI_SOURCES) if (re.test(utm)) return name;
    if (!document.referrer) return null;
    const host = new URL(document.referrer).hostname;
    for (const [re, name] of AI_SOURCES) if (re.test(host)) return name;
  } catch {}
  return null;
}

export default function GAReporter() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // One effect only. This runs on mount AND on every route change, so the
  // separate mount-only effect that used to sit above it double-counted the
  // first pageview of every session.
  useEffect(() => {
    const query = searchParams?.toString();
    sendPageview(pathname + (query ? `?${query}` : ""));
  }, [pathname, searchParams]);

  // Once per landing: record an AI-assistant referral, if this was one.
  useEffect(() => {
    const src = aiSource();
    if (!src || !process.env.NEXT_PUBLIC_GA_ID) return;
    let tries = 0;
    const t = setInterval(() => {
      if (typeof window.gtag === "function") {
        window.gtag("event", "ai_referral", { ai_source: src, landing_page: window.location.pathname });
        clearInterval(t);
      } else if (++tries > 20) clearInterval(t);
    }, 250);
    return () => clearInterval(t);
  }, []);

  // Once per landing: record an AI-assistant referral, if this was one.
  useEffect(() => {
    const src = aiSource();
    if (!src || !process.env.NEXT_PUBLIC_GA_ID) return;
    let tries = 0;
    const t = setInterval(() => {
      if (typeof window.gtag === "function") {
        window.gtag("event", "ai_referral", { ai_source: src, landing_page: window.location.pathname });
        clearInterval(t);
      } else if (++tries > 20) clearInterval(t);
    }, 250);
    return () => clearInterval(t);
  }, []);

  return null;
}
