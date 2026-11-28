// /app/(site)/roi/page.tsx
import type { Metadata } from "next";
import { YEARS } from "@/lib/constants";
import Link from "next/link";
import type { Route } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "ROI & Business Impact — Soumen Roy",
  description:
    "$50M+ ROI delivered through enterprise transformations — engineering digitalisation, Industry 4.0, manufacturing analytics and enterprise SaaS modernisation.",
  alternates: { canonical: canonical("/roi") },
  openGraph: {
    title: "ROI & Business Impact | Soumen Roy",
    url: canonical("/roi"),
    images: [{ url: "/og?title=ROI+%26+Business+Impact&sub=%2450M%2B+delivered+across+10%2B+enterprise+transformations", width: 1200, height: 630 }],
  },
};

export default function RoiPage() {
  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <BreadcrumbJsonLd items={[{ name: "ROI & Business Impact", href: "/roi" }]} />
      <h1 className="text-3xl md:text-4xl font-bold text-accent">ROI &amp; Business Impact</h1>

      <p className="mt-4 text-slate-300">
        Over {YEARS} years of leadership I have aligned technology investments with business
        outcomes — generating{" "}
        <a href="#build-up" className="font-semibold underline decoration-accent/40 underline-offset-4 hover:text-accent">$50M+ in cumulative measured ROI</a> across{" "}
        <Link href="/transformations" className="underline decoration-accent/40 underline-offset-4 hover:text-accent">10+ transformation programmes</Link>{" "}
        in manufacturing, engineering, SaaS and enterprise modernisation. Every figure below opens the story behind it.
      </p>

      {/* Top-level summary metrics */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { value: "$50M+", label: "Total ROI delivered", href: "#build-up" },
          { value: "~30%", label: "Revenue leakage recovered · Tata Steel", href: "/case-studies/tata-steel" },
          { value: "68%", label: "Workforce dependency cut · M. N. Dastur", href: "/case-studies/mn-dastur-bim" },
          { value: "80%", label: "Inventory movement improved · GRP", href: "/case-studies/grp" },
        ].map((stat) => (
          <Link key={stat.label} href={stat.href as Route} className="stat-link rounded-xl border border-white/10 bg-white/3 p-4 text-center">
            <div className="stat-v text-2xl font-bold text-accent">{stat.value}</div>
            <div className="text-xs text-slate-400 mt-1">{stat.label} →</div>
          </Link>
        ))}
      </div>

      {/* ── MANUFACTURING IMPACT ── */}
      <section className="mt-10 rounded-xl border border-white/10 p-6 md:p-8">
        <h2 className="text-xl md:text-2xl font-semibold text-accent mb-1">
          Manufacturing &amp; Industrial Impact
        </h2>
        <p className="text-sm text-slate-400 mb-5">
          Operational results from Industry 4.0 and digital transformation in steel
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
          {[
            { value: "~30%", label: "Revenue leakage recovered at Tata Steel", href: "/case-studies/tata-steel" },
            { value: "20%", label: "Engineering rework reduced at Tata Steel", href: "/case-studies/tata-steel" },
            { value: "80%", label: "Inventory movement improvement at GRP", href: "/case-studies/grp" },
            { value: "25+", label: "Departments on one ERP at GRP", href: "/case-studies/grp" },
          ].map((stat) => (
            <Link key={stat.label} href={stat.href as Route} className="stat-link rounded-xl border border-white/10 bg-white/3 p-3 text-center">
              <div className="stat-v text-xl font-bold text-slate-100">{stat.value}</div>
              <div className="text-xs text-slate-500 mt-1 leading-tight">{stat.label} →</div>
            </Link>
          ))}
        </div>

        <ul className="space-y-3 text-slate-300 text-sm">
          <li className="flex items-start gap-3">
            <span className="text-accent font-bold mt-0.5 shrink-0">✦</span>
            <span>
              <strong className="text-slate-100">AI vision scrap grading:</strong> cameras and AI
              models grading incoming metal scrap into grades at the scrap yard, replacing grading
              by eye and saving the company significant money.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-accent font-bold mt-0.5 shrink-0">✦</span>
            <span>
              <strong className="text-slate-100">Plant to boardroom:</strong> sensor data turned
              into operational data, fed into MIS and integrated with ERP, then into C-suite
              dashboards unifying finance, HR, production and maintenance during the IPO transition.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-accent font-bold mt-0.5 shrink-0">✦</span>
            <span>
              <strong className="text-slate-100">Industry 4.0 at Tata Steel:</strong> pioneered
              drone-based 3D modelling across 800+ acres — an industry first — recovering
              ~30% revenue leakage and reducing engineering rework by 20%.
            </span>
          </li>
        </ul>
      </section>

      {/* ── ENTERPRISE SOFTWARE ── */}
      <section className="mt-6 rounded-xl border border-white/10 p-6 md:p-8">
        <h2 className="text-xl md:text-2xl font-semibold text-accent mb-1">
          Enterprise Software Value
        </h2>
        <p className="text-sm text-slate-400 mb-5">
          What modernising a global enterprise SaaS platform changed for its customers
        </p>
        <ul className="space-y-3 text-slate-300 text-sm">
          <li className="flex items-start gap-3">
            <span className="text-accent font-bold mt-0.5 shrink-0">✦</span>
            <span>
              <strong className="text-slate-100">Live analytics and BI:</strong> Spark ETL and
              streaming replaced twice-daily batch reports, with what-if analysis for decisions on
              live data and plain-language (NLP) questions answered from BI.{" "}
              <Link href="/case-studies/microservices-reporting-platform" className="text-accent hover:underline">The platform →</Link>
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-accent font-bold mt-0.5 shrink-0">✦</span>
            <span>
              <strong className="text-slate-100">SMB to enterprise market shift:</strong> enabled
              entry into large global deals across US, Europe and Japan.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-accent font-bold mt-0.5 shrink-0">✦</span>
            <span>
              <strong className="text-slate-100">Consumption-based pricing model:</strong>{" "}
              profitability tracking per customer, replacing flat-fee licensing that obscured true margin.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-accent font-bold mt-0.5 shrink-0">✦</span>
            <span>
              <strong className="text-slate-100">HPC analytics:</strong> data from
              high-performance computing environments brought into analytics and BI, the compute
              behind chip design and the silicon industry.
            </span>
          </li>
        </ul>
      </section>

      {/* ── PROGRAM AREAS ── */}
      <div className="mt-6 space-y-8">
        <section>
          <h2 className="text-xl md:text-2xl font-semibold text-accent">
            ROI from Analytics in Manufacturing
          </h2>
          <p className="mt-2 text-slate-300">
            ERP and plant data joined into one picture, with AI where it pays: grading scrap by
            camera at the yard, and dashboards that turn plant data into faster decisions with
            traceable KPIs.{" "}
            <Link href="/case-studies/manufacturing-analytics-roi" className="text-accent hover:underline">The case study →</Link>
          </p>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl font-semibold text-accent">
            Reporting Modernization (Monolith → Microservices)
          </h2>
          <p className="mt-2 text-slate-300">
            Re-architected enterprise reporting using Kafka/Spark and object storage: report
            latency from hours to near real time, executive-ready multi-tenant analytics across
            regions, and legacy jobs decommissioned.{" "}
            <Link href="/case-studies/microservices-reporting-platform" className="text-accent hover:underline">The case study →</Link>
          </p>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl font-semibold text-accent">
            Engineering Digitalization &amp; Industry 4.0
          </h2>
          <p className="mt-2 text-slate-300">
            Introduced digital workflows and twins to reduce rework and delays in complex
            engineering programs, improving schedule adherence and capital efficiency.{" "}
            <Link href="/case-studies/tata-steel-digital-engineering" className="text-accent hover:underline">The case study →</Link>
          </p>
          <ul className="mt-3 list-disc list-inside text-slate-300 space-y-1">
            <li>Design rework reduced by <span className="font-semibold">20–30%</span>.</li>
            <li>Field-change orders down by <span className="font-semibold">10–15%</span>.</li>
            <li>Commissioning readiness improved; handover defects down <span className="font-semibold">25%+</span>.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl font-semibold text-accent">
            Executive Dashboards &amp; Governed KPIs
          </h2>
          <p className="mt-2 text-slate-300">
            Rolled out C-suite analytics with semantic models and governed metrics, standardizing
            reviews and reducing shadow-IT reporting costs.{" "}
            <Link href="/case-studies/executive-dashboards-scale" className="text-accent hover:underline">The case study →</Link>
          </p>
          <ul className="mt-3 list-disc list-inside text-slate-300 space-y-1">
            <li>KPI standardization across BUs; reduced conflicting numbers by <span className="font-semibold">80%+</span>.</li>
            <li>Manual deck preparation time down by <span className="font-semibold">50–70%</span>.</li>
            <li>Adoption (monthly active execs): <span className="font-semibold">85%+</span> within two quarters.</li>
          </ul>
        </section>

        {/* BUSINESS IMPACT SUMMARY */}
        <section>
          <h2 className="text-xl md:text-2xl font-semibold text-accent">
            Representative KPIs &amp; Outcomes
          </h2>
          <ul className="mt-2 list-disc list-inside text-slate-300 space-y-1">
            <li>Cloud & infra optimization: <span className="font-semibold">15–25%</span> cost reduction via right-sizing and tiering.</li>
            <li>SLA/MTTR improvements: incidents resolved <span className="font-semibold">30–40%</span> faster with proactive observability.</li>
            <li>Revenue enablement: faster quoting & on-boarding → <span className="font-semibold">2–5%</span> uplift in conversion in targeted lines.</li>
            <li>Compliance risk: auditable lineage & access controls; findings reduced in subsequent audits.</li>
          </ul>
        </section>

        <section id="build-up" className="scroll-mt-24">
          <h2 className="text-xl md:text-2xl font-semibold text-accent">
            How the $50M+ Was Built Up
          </h2>
          <p className="mt-2 text-slate-300">
            Cumulative measured impact across 10+ transformation programmes and four
            organisations. Each line below is a result published elsewhere on this site —
            the total combines realised savings, avoided cost, and revenue enabled.
          </p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-white/15 text-left">
                  <th className="py-2 pr-4 font-medium text-slate-200">Programme</th>
                  <th className="py-2 pr-4 font-medium text-slate-200">Contribution</th>
                  <th className="py-2 font-medium text-slate-200">Published result</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                {[
                  {
                    programme: "Enterprise SaaS platform modernisation",
                    period: "2022 – present",
                    type: "Revenue enablement + cost savings",
                    result: "Monolith to microservices; live analytics and BI; SMB to enterprise",
                    href: "/case-studies/openlm",
                  },
                  {
                    programme: "ERP, AI and analytics, steel manufacturing",
                    period: "2019 – 2022",
                    type: "Cost savings",
                    result: "Inventory movement +80%; ERP across 25+ departments; AI vision scrap grading",
                    href: "/case-studies/grp",
                  },
                  {
                    programme: "Industry 4.0 & digital engineering, Tata Steel",
                    period: "Earlier",
                    type: "Cost avoidance",
                    result: "~30% revenue leakage recovered; engineering rework −20%",
                    href: "/case-studies/tata-steel",
                  },
                  {
                    programme: "BIM transformation, M. N. Dastur",
                    period: "Earlier",
                    type: "Cost avoidance",
                    result: "32 disciplines moved from 2D drafting to BIM-based virtual engineering",
                    href: "/case-studies/mn-dastur-bim",
                  },
                  {
                    programme: "Global 3D mapping pipeline, Cadworld / OSIG",
                    period: "2000 – 2005",
                    type: "Cost savings",
                    result: "Team productivity +50% through CAD and photogrammetry automation",
                    href: "/experience",
                  },
                ].map((row) => (
                  <tr key={row.programme} className="border-b border-white/8 align-top">
                    <td className="py-3 pr-4">
                      <Link href={row.href as Route} className="text-slate-100 hover:text-accent underline decoration-accent/30 underline-offset-4">{row.programme} →</Link>
                      <div className="text-xs text-slate-500 mt-0.5">{row.period}</div>
                    </td>
                    <td className="py-3 pr-4 text-slate-400">{row.type}</td>
                    <td className="py-3">{row.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs text-slate-500 leading-relaxed">
            <span className="text-slate-400 font-medium">What is counted:</span> realised cost
            savings and revenue enabled, measured against before/after baselines agreed with
            Finance and business-unit leaders; cost avoidance is included where that baseline was
            agreed at the outset. Figures are cumulative across programmes and organisations over
            {" "}{YEARS} years — not annual, and not attributable to any single organisation.
          </p>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl font-semibold text-accent">
            Governance &amp; Measurement
          </h2>
          <ul className="mt-2 list-disc list-inside text-slate-300 space-y-1">
            <li>ROI model agreed upfront with Finance & BU leaders; tracked quarterly.</li>
            <li>Before/After baselines; independent validation for major initiatives.</li>
            <li>Adoption metrics (MAU/WAU), SLA targets, and value-realization dashboards.</li>
          </ul>
        </section>
      </div>

    </div>
  );
}
