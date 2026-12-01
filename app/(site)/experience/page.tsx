// /app/experience/page.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Route } from "next";
import { RESUME_URL, DETAILED_RESUME_URL } from "@/lib/constants";
import ContactForm from "@/components/ContactForm";

type Outcome = { value: string; label: string; href?: string };

const roles: {
  title: string; company: string; period: string; location: string; domain: string;
  domainColor: string; dotColor: string; badge?: { text: string; color: string };
  summary: string; responsibilities: string[]; outcomes: Outcome[];
}[] = [
  {
    title: "Engineering & Product Leadership",
    company: "OpenLM",
    period: "Sep 2022 – Present",
    location: "India · Global operations",
    domain: "SaaS & AI",
    domainColor: "bg-violet-500/15 text-violet-300 border-violet-500/20",
    dotColor: "bg-violet-400",
    summary:
      "Own end-to-end product and technology strategy for a global SaaS platform serving enterprise customers across the US, Europe and Japan, with heavy data analytics and business intelligence at its core.",
    responsibilities: [
      "Set technology direction — re-architected a monolithic product into container-native microservices, taking releases from once or twice a year to daily.",
      "Built the data path end to end — Spark ETL and streaming that put live data into analytics and BI instead of twice-daily batch reports.",
      "Live decision-making — what-if analysis on live data, so customers can test a decision before they take it.",
      "Plain-language analytics — NLP that lets people ask questions in their own words and get answers straight from analytics and BI.",
      "HPC analytics — gathering data from high-performance computing environments for analytics and BI, the compute behind chip design and the silicon industry.",
      "Own the commercial model alongside product — introduced consumption-based pricing with per-customer profitability tracking, and moved the customer segment from SMB to enterprise.",
      "Built the organisation across multiple regions, owning hiring, operating model, SRE practice and vendor partnerships.",
      "Report to the CEO, founders and leadership on a weekly cadence — roadmap, transformation progress and business impact, informing decisions on product, expansion, hiring and infrastructure investment.",
      "Set data governance standards — governed semantic models, data contracts and quality SLAs underpinning multi-tenant analytics and ML-enabled license forecasting.",
    ],
    outcomes: [
      { value: "Microservices", label: "From a monolith", href: "/case-studies/microservices-reporting-platform" },
      { value: "Live BI", label: "Spark ETL and streaming", href: "/platforms-built" },
      { value: "What-if + NLP", label: "Decisions on live data", href: "/case-studies/microservices-reporting-platform" },
      { value: "HPC", label: "Analytics on HPC data", href: "/case-studies/openlm" },
    ],
  },
  {
    title: "Enterprise Technology & Transformation Leadership",
    company: "Gunung Raja Paksi (GRP)",
    period: "Jan 2019 – Sep 2022",
    location: "Indonesia",
    domain: "Industry 4.0 / ERP",
    domainColor: "bg-amber-500/15 text-amber-300 border-amber-500/20",
    dotColor: "bg-amber-400",
    summary:
      "Owned the digital and data agenda for Indonesia's largest private steelmaker through its transition to a public company — spanning executive reporting, plant operations and enterprise systems.",
    responsibilities: [
      "Own the enterprise systems agenda — ERP rollouts across 25+ departments, integrating finance, production and maintenance data into a single consolidated reporting layer.",
      "Establish board-level data governance — C-suite dashboards unifying finance, HR, production and maintenance, giving leadership a common set of numbers during the IPO transition.",
      "Brought AI vision to the scrap yard — cameras and AI models grading incoming metal scrap into grades, replacing manual grading and saving the company significant money.",
      "Connected the plant to the business — sensor data turned into operational data, fed into MIS and integrated with ERP.",
      "Modernise plant operations — mobile asset management and digital inventory flows replacing manual reconciliation, improving inventory movement by 80%.",
      "Set the Industry 4.0 direction for a brownfield steel plant — OT/IT convergence, real-time operational data, and the engineering practices to sustain it.",
    ],
    outcomes: [
      { value: "80%", label: "Inventory improvement", href: "/case-studies/grp" },
      { value: "25+", label: "Departments integrated", href: "/case-studies/grp" },
      { value: "AI vision", label: "Scrap grading", href: "/case-studies/grp" },
      { value: "IPO", label: "Transition to a public company", href: "/case-studies/grp" },
    ],
  },
  {
    title: "Senior Manager — Virtual Engineering & Business Process",
    company: "Tata Steel",
    period: "May 2015 – Dec 2018",
    location: "India",
    domain: "Industry 4.0 / Digital Twin",
    domainColor: "bg-cyan-500/15 text-cyan-300 border-cyan-500/20",
    dotColor: "bg-cyan-400",
    badge: { text: "Industry First", color: "border-cyan-400/40 bg-cyan-400/10 text-cyan-300" },
    summary:
      "Owned the digital engineering agenda at one of India's largest steel producers — bringing drone survey, LiDAR and digital twins into live plant operations across 800+ acres of brownfield site.",
    responsibilities: [
      "Set the Industry 4.0 direction for plant engineering — drone-based 3D modelling, photogrammetry and LiDAR replacing manual survey across 800+ acres of operating plant.",
      "Flew drone cameras over the live plant and turned the imagery into a 3D model of the works, the base for the digital twin.",
      "Made the data usable rather than merely captured: GIS, BIM and digital twin workflows wired into the engineering and maintenance processes that already governed the site.",
      "Converted pilots into standing practice — the step most Industry 4.0 programmes never complete, and the one that turns a demonstration into ~30% revenue leakage recovered.",
      "Built the CAD automation (AutoLISP) underneath it, so the new workflows reduced drafting effort instead of adding to it.",
    ],
    outcomes: [
      { value: "~30%", label: "Revenue leakage recovered", href: "/case-studies/tata-steel" },
      { value: "20%", label: "Engineering rework reduced", href: "/case-studies/tata-steel" },
      { value: "800+ acres", label: "Live plant modelled", href: "/case-studies/tata-steel-digital-engineering" },
      { value: "Industry first", label: "Drone 3D plant modelling", href: "/case-studies/tata-steel" },
    ],
  },
  {
    title: "Technology Lead — Engineering Systems",
    company: "M. N. Dastur & Co.",
    period: "Apr 2005 – Apr 2015",
    location: "India",
    domain: "Engineering & BIM",
    domainColor: "bg-emerald-500/15 text-emerald-300 border-emerald-500/20",
    dotColor: "bg-emerald-400",
    summary:
      "Owned the conversion of a firm with 50 years of 2D drafting practice onto BIM-based virtual engineering — 32 disciplines, each with its own conventions and its own senior people to persuade.",
    responsibilities: [
      "Ran the BIM transformation across 32 engineering disciplines, sequencing by discipline rather than by project so that each group converted with people who had already done it.",
      "Owned the standards and governance that made the models authoritative — without which a BIM rollout produces expensive 3D pictures alongside the drawings that still decide things.",
      "Built the scripted CAD automation that cut delivery cycles by 30% and reduced dependency on scarce specialist capacity by 68%.",
      "Brought in a document management and drawing management system (DMS), so drawings and engineering documents had one controlled home across disciplines.",
      "Led the training and adoption programme, which was the actual constraint: the technology was available years before the practice changed.",
    ],
    outcomes: [
      { value: "30%", label: "Delivery cycle reduced", href: "/case-studies/mn-dastur-bim" },
      { value: "68%", label: "Workforce dependency cut", href: "/case-studies/mn-dastur-bim" },
      { value: "32", label: "Engineering disciplines", href: "/writing/thirty-two-disciplines-change-management" },
    ],
  },
  {
    title: "R&D Lead — CAD/GIS Automation",
    company: "Cadworld Infosystems",
    period: "Apr 2000 – Mar 2005",
    location: "India & Canada",
    domain: "GIS & Geospatial",
    domainColor: "bg-sky-500/15 text-sky-300 border-sky-500/20",
    dotColor: "bg-sky-400",
    badge: { text: "Global Mapping Programme", color: "border-sky-400/40 bg-sky-400/10 text-sky-300" },
    summary:
      "Led photogrammetry production and automation for global mapping clients — including an early integration of satellite imagery and aerial photography for 3D modelling, delivered with OSIG (Canada) into the data pipeline behind Google's 3D mapping.",
    responsibilities: [
      "Led a 30-member photogrammetry team delivering large-scale 3D mapping services to global infrastructure clients.",
      "Built a satellite-imagery + aerial-photography pipeline for high-fidelity 3D mapping at scale, at a time when no established workflow for combining the two existed.",
      "Built AutoLISP and DCL automation tools for civil CAD workflows, improving team productivity by 50%.",
      "Owned end-to-end geospatial production quality: flight path design, aero-triangulation, vector capture, orthophoto generation.",
    ],
    outcomes: [
      { value: "50%", label: "Team productivity gain", href: "/transformations" },
      { value: "30", label: "Photogrammetry team led", href: "/teams-led" },
    ],
  },
  {
    title: "Early Roles",
    company: "Larsen & Toubro ECC & RITES Ltd.",
    period: "1997 – 2000",
    location: "India",
    domain: "EPC / Infrastructure",
    domainColor: "bg-slate-500/15 text-slate-400 border-slate-500/20",
    dotColor: "bg-slate-500",
    summary:
      "Early-career engineering and automation work across EPC and infrastructure projects — greenfield refinery execution at L&T, then irrigation automation at RITES.",
    responsibilities: [
      "Supported EPC layout accuracy and concrete structure alignment at L&T — contributing to early greenfield refinery delivery.",
      "Site surveying, survey plotting and irrigation gate automation at RITES; reduced manual reporting time by ~50%.",
    ],
    outcomes: [],
  },
];

const ROLE_IDS: Record<string, string> = {
  "OpenLM": "openlm",
  "Gunung Raja Paksi (GRP)": "grp",
  "Tata Steel": "tata-steel",
  "M. N. Dastur & Co.": "mn-dastur",
  "Cadworld Infosystems": "cadworld",
  "Larsen & Toubro ECC & RITES Ltd.": "early-roles",
};
const roleId = (company: string) => ROLE_IDS[company] ?? company.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function ExperiencePage() {
  const [openDownloadForm, setOpenDownloadForm] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>("OpenLM");

  // Open the role named in the URL hash (e.g. /experience#cadworld) and scroll to it.
  useEffect(() => {
    const open = () => {
      const id = window.location.hash.slice(1);
      const company = Object.keys(ROLE_IDS).find((c) => ROLE_IDS[c] === id);
      if (!company) return;
      setExpanded(company);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }));
    };
    const raf = requestAnimationFrame(open);
    window.addEventListener("hashchange", open);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("hashchange", open);
    };
  }, []);

  const openFormFor = (url: string) => {
    setDownloadUrl(url);
    setOpenDownloadForm(true);
  };

  return (
    <div className="py-10">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-accent">
          Experience
        </h1>
        <p className="mt-3 text-slate-400">
          28+ years delivering engineering automation, data platforms, and enterprise transformations
          across India, Southeast Asia and Canada.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            onClick={() => openFormFor(RESUME_URL as string)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-accent-ink font-medium text-sm hover:opacity-90 transition"
          >
            Download CV
          </button>
          <button
            onClick={() => openFormFor(DETAILED_RESUME_URL as string)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-sm hover:bg-white/5 transition"
          >
            Download Detailed CV
          </button>
        </div>
      </header>

      {/* Summary stats */}
      <section className="mb-10 grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { value: "28+", label: "Years of Experience", color: "text-accent", href: "/about" },
          { value: "10+", label: "Enterprise Transformations", color: "text-violet-400", href: "/transformations" },
          { value: "200+", label: "Professionals Led", color: "text-cyan-400", href: "/teams-led" },
          { value: "3", label: "Countries — IN · ID · CA", color: "text-emerald-400", href: "/countries" },
        ].map((s) => (
          <Link key={s.label} href={s.href as Route} className="stat-link rounded-xl border border-white/8 bg-white/2 p-4 text-center">
            <div className={`stat-v text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-slate-500 mt-1 leading-snug">{s.label} →</div>
          </Link>
        ))}
      </section>

      {/* Cross-Domain section */}
      <section className="mb-10 rounded-xl border border-accent/25 bg-accent/5 p-6 md:p-8">
        <h2 className="text-xl font-semibold text-accent mb-3">The Cross-Domain Advantage</h2>
        <p className="text-slate-300 text-sm leading-relaxed mb-5">
          Most technology leaders operate within one domain — software or industry. My 28+ years span both: from
          surveying irrigation systems and mapping the earth for Google, to building BIM workflows at one of India&apos;s
          largest engineering firms, to leading Industry 4.0 at Tata Steel, to transforming a steel manufacturer into
          a publicly listed company, to re-architecting a global SaaS platform serving enterprise customers across US,
          Europe, and Japan.
        </p>
        <div className="grid sm:grid-cols-3 gap-3 mb-5">
          {[
            { label: "Engineering & Industrial Depth", desc: "Drones, LiDAR, BIM, GIS, digital twins — built and operated at scale, not consulted on.", color: "text-violet-300" },
            { label: "Data & AI Platform Leadership", desc: "Real-time analytics, NLP, ML models, streaming pipelines — each tied to measurable outcomes.", color: "text-cyan-300" },
            { label: "SaaS Strategy & Revenue Alignment", desc: "Product strategy, pricing design, go-to-market, and team scaling aligned with commercial growth.", color: "text-amber-300" },
          ].map((p) => (
            <div key={p.label} className="rounded-xl border border-white/8 bg-white/4 p-4">
              <div className={`text-sm font-semibold mb-1.5 ${p.color}`}>{p.label}</div>
              <p className="text-xs text-slate-400 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
        {/* Career arc */}
        <div className="flex flex-wrap gap-2 items-center text-xs">
          {[
            { stage: "Survey & construction", years: "1997–2000" },
            { stage: "GIS & Geospatial", years: "2000–2005" },
            { stage: "Engineering & BIM", years: "2005–2015" },
            { stage: "Industry 4.0 & ERP", years: "2015–2022" },
            { stage: "SaaS, analytics & BI", years: "2022–Present" },
          ].map((item, i, arr) => (
            <div key={item.stage} className="flex items-center gap-2">
              <div className="rounded-lg border border-white/12 bg-white/4 px-3 py-1.5 text-center">
                <div className="text-slate-200 font-medium">{item.stage}</div>
                <div className="text-slate-500 text-xs mt-0.5">{item.years}</div>
              </div>
              {i < arr.length - 1 && <span className="text-accent/60 font-bold">→</span>}
            </div>
          ))}
        </div>
      </section>

      {/* ── Timeline ── */}
      <section>
        <h2 className="text-lg font-semibold text-slate-300 mb-6">Career Timeline</h2>
        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-accent/40 via-white/10 to-transparent hidden sm:block" aria-hidden />

          <div className="space-y-3">
            {roles.map((role) => {
              const isOpen = expanded === role.company;
              return (
                <div key={role.company} id={roleId(role.company)} className="sm:pl-10 relative scroll-mt-28">
                  {/* Timeline dot */}
                  <div
                    className={`absolute left-0 top-5 w-6 h-6 rounded-full border-2 border-slate-900 hidden sm:flex items-center justify-center ${role.dotColor}`}
                    aria-hidden
                  />

                  {/* Role card */}
                  <div
                    className={`rounded-xl border transition-all duration-200 ${
                      isOpen
                        ? "border-white/15 bg-white/3"
                        : "border-white/8 bg-transparent hover:border-white/15 hover:bg-white/2"
                    }`}
                  >
                    {/* Header row — always visible, click to expand */}
                    <button
                      className="w-full text-left p-5 flex items-start justify-between gap-4"
                      onClick={() => setExpanded(isOpen ? null : role.company)}
                      aria-expanded={isOpen}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full border ${role.domainColor}`}>
                            {role.domain}
                          </span>
                          {role.badge && (
                            <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full border ${role.badge.color}`}>
                              ✦ {role.badge.text}
                            </span>
                          )}
                        </div>
                        <h3 className="font-semibold text-slate-100 text-base leading-snug">{role.title}</h3>
                        <div className="mt-1 text-sm text-slate-400">
                          <span className="font-medium text-slate-300">{role.company}</span>
                          <span className="text-slate-600 mx-2">·</span>
                          <span>{role.period}</span>
                          <span className="text-slate-600 mx-2">·</span>
                          <span>{role.location}</span>
                        </div>
                      </div>
                      <span className={`text-slate-500 mt-1 transition-transform duration-200 flex-shrink-0 ${isOpen ? "rotate-180" : ""}`} aria-hidden>
                        ▾
                      </span>
                    </button>

                    {/* Expanded content.
                        Always rendered, hidden with CSS rather than unmounted. It was
                        previously `{isOpen && ...}`, which meant every collapsed role's
                        summary, responsibilities and outcomes existed nowhere in the
                        served HTML — invisible to search engines and to anything reading
                        the page without executing clicks. Only the default-open role was
                        ever crawlable. Accordion content that stays in the DOM is indexed
                        normally. */}
                    <div hidden={!isOpen}>
                      <div className="px-5 pb-5 border-t border-white/6">
                        <p className="mt-4 text-sm text-slate-400 leading-relaxed">{role.summary}</p>

                        {/* Outcome metrics */}
                        {role.outcomes.length > 0 && (
                          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {role.outcomes.map((o) => (
                              <Link key={o.label} href={(o.href ?? "/roi") as Route} className="stat-link rounded-lg border border-white/8 bg-white/3 p-3 text-center">
                                <div className="stat-v text-base font-bold text-accent">{o.value}</div>
                                <div className="text-xs text-slate-500 mt-0.5 leading-snug">{o.label} →</div>
                              </Link>
                            ))}
                          </div>
                        )}

                        {/* Responsibilities */}
                        <div className="mt-5">
                          <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                            Key Responsibilities
                          </h4>
                          <ul className="space-y-1.5">
                            {role.responsibilities.map((r, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                                <span className="text-accent/50 mt-1 flex-shrink-0">›</span>
                                <span>{r}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* International highlight */}
      <section className="mt-8 rounded-xl border border-sky-500/20 bg-sky-500/5 p-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-400/10 px-3 py-1 text-xs font-medium text-sky-300 mb-3">
          ✦ Select International Project
        </div>
        <h2 className="text-lg font-semibold text-accent">Photogrammetry — Cadworld / OSIG (Canada)</h2>
        <p className="mt-2 text-sm text-slate-300 leading-relaxed">
          Led a photogrammetry programme in partnership with OSIG (Canada) delivering high-fidelity 3D mapping
          datasets for a global platform. The project established the quality controls, processing pipelines and
          dataset handoff standards behind that output, which fed Google&rsquo;s 3D mapping data pipeline.
        </p>
        <ul className="mt-3 space-y-1">
          {[
            "An early integration of satellite imagery and aerial photography for 3D modelling, at a time when no established workflow combined the two.",
            "Formalised QA/QC and production SLAs for geospatial datasets delivered to a major technology platform.",
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
              <span className="text-sky-400/60 mt-1 flex-shrink-0">›</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Closing CTA */}
      <div className="mt-8 rounded-xl border border-white/10 p-6 bg-gradient-to-b from-white/2 to-transparent">
        <h3 className="text-base font-semibold text-slate-100">Want the full CV or project references?</h3>
        <p className="text-sm text-slate-400 mt-2">
          The detailed CV contains project artifacts, publication references, and contactable client references.{" "}
          <Link href="/contact" className="underline hover:text-accent">Contact me</Link>{" "}
          or download the full PDF above.
        </p>
      </div>

      {openDownloadForm && downloadUrl && (
        <ContactForm
          downloadUrl={downloadUrl}
          onClose={() => { setOpenDownloadForm(false); setDownloadUrl(null); }}
        />
      )}
    </div>
  );
}
