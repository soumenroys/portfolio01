// app/(site)/contact/page.tsx
import type { Metadata } from "next";
import React, { Suspense } from "react";
import Link from "next/link";
import ContactForm from "../../../components/ContactForm";
import EmailLink from "@/components/EmailLink";
import {
  NAME,
  ROLE,
  LINKEDIN,
} from "@/lib/constants";
import { canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact — Soumen Roy",
  description: `Contact ${NAME} — ${ROLE}`,
  alternates: { canonical: canonical("/contact") },
};

export default function ContactPage() {
  // Use absolute links so navigation always goes to the contact page
  const shortResumeHref = `/contact?download=short#form`;
  const detailedResumeHref = `/contact?download=detailed#form`;
  const requestCallHref = `/contact?download=none#form`; // opens form without download

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-accent">Get in touch</h1>
        <p className="mt-2 text-slate-300">
          I consult on data platforms, Industry 4.0 and transformation programs. Use the form below to share a short brief and I’ll get back within 24–48 hours.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Sidebar */}
        <aside className="space-y-6">
          <div className="rounded-xl border border-white/10 p-6">
            <h2 className="text-lg font-semibold">Direct contact</h2>
            <p className="mt-2 text-slate-300">
              <strong>{NAME}</strong>
              <br />
              <span className="text-sm text-slate-400">{ROLE}</span>
            </p>

            <div className="mt-4 space-y-2 text-sm">
              <div>
                <span className="block text-xs text-slate-400">Email</span>
                <EmailLink className="underline hover:text-accent" />
              </div>

              {/* Phone deliberately not published. A number in public HTML is
                  scraped continuously by spam and voice-fraud operations, and
                  unlike an email address it cannot be filtered once harvested.
                  Callers are routed through the form below instead. */}
              <div>
                <span className="block text-xs text-slate-400">Phone</span>
                <span className="text-slate-300">
                  Shared on request &mdash;{" "}
                  <Link href={requestCallHref} className="underline hover:text-accent">
                    ask via the form
                  </Link>
                </span>
              </div>

              <div>
                <span className="block text-xs text-slate-400">LinkedIn</span>
                <a className="underline hover:text-accent" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                  {LINKEDIN.replace(/^https?:\/\//, "")}
                </a>
              </div>

              <div>
                <span className="block text-xs text-slate-400">Book</span>
                <a className="underline hover:text-accent" href="https://www.3dplantengineering.com" target="_blank" rel="noopener">
                  3dplantengineering.com
                </a>
              </div>

              <div>
                <span className="block text-xs text-slate-400">Resume</span>
                <Link href={shortResumeHref} className="underline hover:text-accent">
                  Download CV (PDF)
                </Link>
              </div>

              <div>
                <span className="block text-xs text-slate-400">Detailed resume</span>
                <Link href={detailedResumeHref} className="underline hover:text-accent">
                  Download Detailed CV (PDF)
                </Link>
              </div>

              {/* Referees are named privately, never listed here. Publishing them
                  would put third parties in front of every scraper and cold-outreach
                  bot that reads this page, without their say. */}
              <div>
                <span className="block text-xs text-slate-400">References</span>
                <span className="text-slate-300">
                  Senior professional references available on request
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 p-6">
            <h3 className="text-md font-semibold text-accent">Prefer a quick call?</h3>
            <p className="mt-2 text-slate-300 text-sm">
              If you’d like a short intro call, include preferred time windows and your timezone in the message. I’ll propose a 20-minute slot.
            </p>
            <div className="mt-4">
              <Link
                href={requestCallHref}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-accent-ink font-medium hover:opacity-95 transition"
              >
                Request 20-min intro
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 p-6">
            <h4 className="text-md font-semibold text-accent mb-2">Getting started</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Tell me about your challenge, the outcomes you’re aiming for, and any context that will help me understand your current systems.
            </p>
          </div>
        </aside>

        {/* Main content: form */}
        <main>
          <div id="form" className="rounded-xl border border-white/10 p-6 bg-gradient-to-b from-transparent to-white/2">
            <h2 className="text-lg font-semibold mb-2">Send a message</h2>
            <p className="text-sm text-slate-400 mb-4">
              Share your project details or inquiry along with your contact information.  
              I typically respond within 24–48 hours.
            </p>

            <Suspense fallback={<div className="py-8 text-center text-slate-400">Loading form…</div>}>
              <ContactForm mode="page" />
            </Suspense>
          </div>
        </main>
      </div>

      <div className="mt-12 text-sm text-slate-500">
        <p>
          By contacting me you agree to share the information you provide for the purpose of evaluating a potential engagement. I will treat your information responsibly.
        </p>
      </div>
    </div>
  );
}
