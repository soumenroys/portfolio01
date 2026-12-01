// /app/teams-led/page.tsx
import type { Metadata } from "next";
import FigureLinks from "@/components/FigureLinks";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Global Teams Led | Soumen Roy",
  description:
    "Led 200+ engineers and specialists across India, Indonesia, and Canada — building high-performance, cross-functional teams for enterprise digital transformation.",
  alternates: { canonical: "/teams-led" },
  openGraph: {
    title: "Global Teams Led | Soumen Roy",
    url: canonical("/teams-led"),
    images: [{ url: "/og?title=Global+Teams+Led&sub=Soumen+Roy+%C2%B7+Technology+%26+transformation+leadership", width: 1200, height: 630 }],
  },
};

export default function TeamsLedPage() {
  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <BreadcrumbJsonLd items={[{ name: "Global Teams Led", href: "/teams-led" }]} />
      <h1 className="text-3xl font-bold mb-6 text-accent">200+ Professionals Led</h1>

      <p className="text-slate-300 mb-6">
        Over 28+ years I have had the privilege of leading and mentoring diverse
        teams of engineers, technologists, and business analysts across some of
        the world&apos;s most challenging industrial and digital transformation programs.
        Across these roles I have led <strong>200+ professionals</strong> in total, in
        complex, multi-disciplinary environments where precision, safety and innovation
        were non-negotiable.
      </p>

      <FigureLinks
        items={[
          { value: "30", label: "Photogrammetry team at Cadworld", href: "/experience" },
          { value: "32", label: "Engineering disciplines at M. N. Dastur", href: "/case-studies/mn-dastur-bim" },
          { value: "25+", label: "Departments on one ERP at GRP", href: "/case-studies/grp" },
          { value: "4", label: "Product lines in enterprise SaaS", href: "/case-studies/openlm" },
        ]}
      />

      <div className="space-y-8 text-slate-400">
        <div>
          <h2 className="text-xl font-semibold text-accent">
            Cadworld Infosystems — Photogrammetry &amp; GIS (India &amp; Canada)
          </h2>
          <p className="mt-2">
            My first team: a <strong>30-member R&amp;D team</strong> working on satellite and
            aerial photogrammetry, remote sensing and GIS. We ran the whole geospatial production
            chain — flight path design, aero-triangulation, vector capture, 3D modelling and
            orthophotos — and delivered with OSIG (Canada) into the data pipeline behind Google&apos;s
            3D mapping. Automation tools we built raised the team&apos;s productivity by 50%.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-accent">
            M. N. Dastur — Engineering Consultancy (India)
          </h2>
          <p className="mt-2">
            At one of India&apos;s largest engineering consultancies I led the move of{" "}
            <strong>32 engineering disciplines</strong> from 2D drafting onto BIM, with a document
            and drawing management system (DMS) behind it. Most of the work was people: training
            engineers discipline by discipline and building the company-wide training programme.
            Design automation cut the delivery cycle by 30% and workforce dependency by 68%.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-accent">
            Tata Steel — Industry 4.0 &amp; Virtual Engineering (India)
          </h2>
          <p className="mt-2">
            At one of India&apos;s largest steel producers I led the teams that brought{" "}
            <strong>drone survey, LiDAR, BIM and digital twins</strong> into a live brownfield
            plant across 800+ acres, with CAD automation underneath. The work recovered about 30% of
            revenue leakage and cut engineering rework by 20%.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-accent">
            Gunung Raja Paksi (GRP) — Indonesia&apos;s Largest Private Steelmaker
          </h2>
          <p className="mt-2">
            In Indonesia I led cross-functional teams of{" "}
            <strong>process engineers, IT specialists and data professionals</strong> through the
            company&apos;s move to a public listing: ERP across 25+ departments, plant sensors linked
            to MIS and ERP, AI vision for scrap grading, and C-suite dashboards.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-accent">
            OpenLM — SaaS &amp; AI Platform (India &amp; Global)
          </h2>
          <p className="mt-2">
            My largest team-building work: growing the engineering and support organisation{" "}
            <strong>from a small core team</strong> across 4 product lines. I designed the hiring
            strategy, org structure and operating model — squads across product engineering, data
            platform, AI/ML, BI, DevOps and customer support. The team achieved{" "}
            <strong>GEM certification</strong> for government contracts and moved to daily
            deployments.
          </p>
        </div>
      </div>

      <p className="mt-8 text-slate-300">
        Across these assignments, my approach to leadership has remained
        consistent: <strong>develop talent, empower decision-making, and instill
        accountability</strong>. The result has been resilient teams capable of
        scaling operations, embracing transformation, and consistently delivering
        measurable outcomes.
      </p>

    </div>
  );
}
