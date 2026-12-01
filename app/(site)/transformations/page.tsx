// /app/transformations/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Enterprise Transformations | Soumen Roy",
  description:
    "10+ enterprise digital transformations delivered across heavy industry, SaaS, and manufacturing — from pilot to production at scale.",
  alternates: { canonical: "/transformations" },
  openGraph: {
    title: "Enterprise Transformations | Soumen Roy",
    url: canonical("/transformations"),
    images: [{ url: "/og?title=Enterprise+Transformations&sub=Soumen+Roy+%C2%B7+Technology+%26+transformation+leadership", width: 1200, height: 630 }],
  },
};

const transformations = [
  {
    title: "SaaS Platform Re-Architecture",
    company: "OpenLM",
    period: "2022–Present",
    context: "Legacy monolith with a 1,000-user ceiling serving SMB customers.",
    outcome: "Microservices-based, cloud-native SaaS platform — scale without the old ceiling, releases from once or twice a year to daily, and entry into the enterprise market.",
    tags: ["SaaS", "Microservices", "Kafka", "Spark", "AI"],
    href: "/case-studies/openlm",
  },
  {
    title: "Real-Time Analytics Platform",
    company: "OpenLM",
    period: "2022–Present",
    context: "Twice-daily batch reporting with no real-time visibility for customers.",
    outcome: "Spark ETL and streaming feeding live analytics and BI, with what-if analysis so customers can test a decision on live data before they take it.",
    tags: ["Streaming", "Kafka", "Spark", "BI", "What-if"],
    href: "/case-studies/microservices-reporting-platform",
  },
  {
    title: "NLP-Based Conversational BI Interface",
    company: "OpenLM",
    period: "2023–Present",
    context: "Complex BI requiring analyst expertise to query — limiting self-service adoption.",
    outcome: "NLP/MCP reporting interface: people ask in their own words and get answers straight from analytics and BI — improved usability and reduced support overhead.",
    tags: ["NLP", "LLM", "Product Innovation"],
    href: "/platforms-built",
  },
  {
    title: "Analytics on HPC Data",
    company: "OpenLM",
    period: "Recent",
    context: "High-performance computing environments, the compute behind chip design, produce usage data that rarely reaches analytics.",
    outcome: "Gathering HPC data into analytics and BI, ready for the growth of chip design and the silicon industry.",
    tags: ["HPC", "Analytics", "BI", "Semiconductors"],
    href: "/case-studies/openlm",
  },
  {
    title: "Enterprise Digital Backbone (IPO Transition)",
    company: "Gunung Raja Paksi, Indonesia",
    period: "2019–2022",
    context: "50-year-old steel plant preparing for public listing with fragmented, siloed data across departments.",
    outcome: "ERP re-architected across 25+ departments; unified C-suite dashboards enabled data-driven strategic decisions during IPO.",
    tags: ["ERP", "BI", "Industry 4.0", "IPO"],
    href: "/case-studies/grp",
  },
  {
    title: "AI Vision Scrap Grading",
    company: "Gunung Raja Paksi, Indonesia",
    period: "2019–2022",
    context: "Incoming metal scrap graded by eye at the scrap yard — slow, inconsistent and costly.",
    outcome: "Cameras and AI models grading scrap into grades at the yard, saving the company significant money.",
    tags: ["AI/ML", "Computer Vision", "Manufacturing"],
    href: "/case-studies/grp",
  },
  {
    title: "Inventory & Asset Digitalization",
    company: "Gunung Raja Paksi, Indonesia",
    period: "2019–2022",
    context: "Manual inventory reconciliation with poor stock visibility across the plant.",
    outcome: "80% improvement in inventory movement — QR-code tracking and mobile asset management enabled just-in-time availability.",
    tags: ["IoT", "Mobile", "Operations"],
    href: "/case-studies/grp",
  },
  {
    title: "Industry 4.0 — Drone & Digital Twin",
    company: "Tata Steel, India",
    period: "2015–2018",
    context: "Brownfield plant engineering relying on manual surveying over 800+ acres with high rework rates.",
    outcome: "Industry-first drone-based 3D modelling system — recovered ~30% revenue leakage, reduced engineering rework by 20%.",
    tags: ["Drones", "LiDAR", "BIM", "Digital Twin"],
    href: "/case-studies/tata-steel",
  },
  {
    title: "CAD & Engineering Automation",
    company: "M. N. Dastur & Co.",
    period: "2005–2015",
    context: "Manual drafting workflows across multi-discipline engineering teams causing slow delivery cycles.",
    outcome: "Engineering delivery cycles cut by 30%; workforce dependency reduced by 68% through scripted CAD automation.",
    tags: ["CAD Automation", "BIM", "AutoLISP", "DMS"],
    href: "/case-studies/mn-dastur-bim",
  },
  {
    title: "Satellite + Aerial Photogrammetry Pipeline",
    company: "Cadworld / OSIG (Canada)",
    period: "2000–2005",
    context: "No established pipeline for integrating satellite + aerial imagery for 3D mapping at global scale.",
    outcome: "Combined satellite imagery and aerial photography for 3D modelling for the first time in the world, feeding Google's 3D mapping data pipeline; productivity improved 50%.",
    tags: ["Photogrammetry", "GIS", "3D Mapping"],
    href: "/experience",
  },
  {
    title: "Executive Dashboards at Scale",
    company: "Multiple engagements",
    period: "Ongoing",
    context: "Siloed reporting, conflicting KPI definitions, and manual deck preparation slowing C-suite decisions.",
    outcome: "Governed semantic models and standardized KPIs — executives moving from occasional reports to daily use of the dashboards.",
    tags: ["Power BI", "QuickSight", "Governance", "Executive BI"],
    href: "/case-studies/executive-dashboards-scale",
  },
];

export default function TransformationsPage() {
  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <BreadcrumbJsonLd items={[{ name: "Enterprise Transformations", href: "/transformations" }]} />
      <h1 className="text-3xl font-bold mb-3 text-accent">10+ Enterprise Transformations</h1>
      <p className="text-slate-300 mb-8">
        Each transformation below started with a specific business problem and ended with measurable
        outcomes — cost savings, revenue growth, or capability that did not exist before.
      </p>

      <ol className="space-y-5">
        {transformations.map((t, i) => (
          <li key={t.title} className="relative rounded-xl border border-white/10 p-5 hover:border-white/20 transition">
            <Link href={t.href as Route} className="absolute inset-0 rounded-xl" aria-label={`${t.title}: read the full story`} />
            <div className="flex items-start gap-4">
              <span className="text-2xl font-bold text-accent/40 leading-none mt-0.5 w-6 shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h2 className="font-semibold text-slate-100">{t.title} <span className="text-accent text-sm">→</span></h2>
                  <span className="text-xs text-slate-500 shrink-0">{t.period}</span>
                </div>
                <div className="text-xs text-accent mt-0.5 mb-2">{t.company}</div>
                <p className="text-sm text-slate-400">
                  <span className="text-slate-500">Before: </span>{t.context}
                </p>
                <p className="text-sm text-slate-300 mt-1">
                  <span className="text-accent font-medium">Outcome: </span>{t.outcome}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {t.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded-full border border-white/10 text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>

    </div>
  );
}
