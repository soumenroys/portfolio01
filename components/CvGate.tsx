// components/CvGate.tsx
// Any element with data-cv="summary" or data-cv="detailed", on any page, opens
// the verified CV download form. Keeps the download gate in one place.
"use client";

import { useEffect, useState } from "react";
import ContactForm from "@/components/ContactForm";
import { RESUME_URL, DETAILED_RESUME_URL } from "@/lib/constants";

export default function CvGate() {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-cv]") as HTMLElement | null;
      if (!el) return;
      e.preventDefault();
      setUrl(el.dataset.cv === "detailed" ? DETAILED_RESUME_URL : RESUME_URL);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  if (!url) return null;
  return <ContactForm downloadUrl={url} onClose={() => setUrl(null)} />;
}
