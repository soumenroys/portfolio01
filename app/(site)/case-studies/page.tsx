// /app/(site)/case-studies/page.tsx
import type { Metadata, Route } from "next";
import Link from "next/link";
import Image from "next/image";
import { canonical, site } from "@/lib/seo";
import { NAME } from "@/lib/constants";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: `Case Studies | ${NAME}`,
  description:
    "Selected case studies across BIM, Industry 4.0, and enterprise SaaS — including Tata Steel, GRP, OpenLM, and M. N. Dastur.",
  alternates: { canonical: canonical("/case-studies") },
  openGraph: {
    url: canonical("/case-studies"),
    title: `Case Studies | ${NAME}`,
    description:
      "Selected case studies across BIM, Industry 4.0, and enterprise SaaS — including Tata Steel, GRP, OpenLM, and M. N. Dastur.",
    images: [{ url: site.ogDefault, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Case Studies | ${NAME}`,
    description:
      "Selected case studies across BIM, Industry 4.0, and enterprise SaaS — including Tata Steel, GRP, OpenLM, and M. N. Dastur.",
    images: [site.ogDefault],
  },
};

const studies = [
  {
    href: "/case-studies/tata-steel",
    title: "Tata Steel — Digital Engineering Transformation",
    blurb:
      "Drone cameras, LiDAR, photogrammetry, GIS and BIM — a 3D model of a live plant, ~30% revenue leakage recovered and rework down 20%.",
    image: "/images/case-studies/tata-steel/drone-survey.png",
  },
  {
    href: "/case-studies/openlm",
    title: "OpenLM — SaaS Platform Transformation",
    blurb:
      "Monolith to cloud-native microservices — Spark ETL and streaming into live analytics and BI, what-if analysis, plain-language questions and analytics on HPC data.",
    image: "/images/case-studies/openlm/license_monitoring.png",
  },
  {
    href: "/case-studies/grp",
    title: "GRP — Manufacturing Modernization & Industry 4.0",
    blurb:
      "OT/IT convergence, ERP across 25+ departments, AI vision scrap grading and C-suite dashboards through an IPO.",
    image: "/images/case-studies/grp/plant-overview.png",
  },
  {
    href: "/case-studies/mn-dastur-bim",
    title: "M. N. Dastur — BIM Transformation at Scale",
    blurb:
      "Converted 50 years of classical 2D engineering to BIM-based virtual engineering across 32 disciplines, with one controlled home for drawings and documents (DMS).",
    image: "/images/bim-collaboration.jpg",
  },
  {
    href: "/case-studies/microservices-reporting-platform",
    title: "Live Analytics & BI Platform",
    blurb:
      "Monolith re-architected to microservices with Spark ETL and streaming — live BI, what-if analysis and plain-language questions, latency from hours to near real time.",
    image: "/images/case-studies/microservices-reporting-platform/architecture.png",
  },
  {
    href: "/case-studies/manufacturing-analytics-roi",
    title: "Manufacturing Analytics ROI",
    blurb:
      "ERP and plant data joined into decisions in heavy industry — AI vision scrap grading, executive dashboards and Industry 4.0 workflows.",
    image: "/images/case-studies/manufacturing-analytics-roi/architecture.png",
  },
  {
    href: "/case-studies/executive-dashboards-scale",
    title: "Executive Dashboards at Scale",
    blurb:
      "Power BI and QuickSight on governed semantic models — daily executive use and standardised KPIs enterprise-wide.",
    image: "/images/cde-dashboard.jpg",
  },
  {
    href: "/case-studies/tata-steel-digital-engineering",
    title: "Tata Steel — Digital Engineering at Plant Scale",
    blurb:
      "Drone inspection, LiDAR/GIS and digital twins applied across live plant operations.",
    image: "/images/case-studies/tata-steel-digital-engineering/digital-twin.png",
  },
] as const satisfies ReadonlyArray<{
  href: Route;
  title: string;
  blurb: string;
  image: string;
}>;

export default function CaseStudies() {
  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <BreadcrumbJsonLd items={[{ name: "Case Studies", href: "/case-studies" }]} />
      <h1 className="text-3xl md:text-4xl font-bold text-accent">Case Studies</h1>
      <p className="mt-3 text-slate-300">
        Selected initiatives that delivered measurable impact — from cost reduction and efficiency gains
        to enterprise adoption of digital platforms.
      </p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {studies.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="block rounded-lg border border-white/10 overflow-hidden hover:bg-white/5 transition"
          >
            <div className="relative w-full" style={{ aspectRatio: "16 / 9" }}>
              <Image
                src={s.image}
                alt={s.title}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                priority={false}
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-accent">{s.title}</h3>
              <p className="mt-1 text-sm text-slate-300">{s.blurb}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
