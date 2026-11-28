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
        These teams — often numbering over{" "}
        <strong>200 professionals</strong> — operated in highly complex,
        multi-disciplinary environments where precision, safety, and innovation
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
            OpenLM — SaaS &amp; AI Platform (India &amp; Global)
          </h2>
          <p className="mt-2">
            My most concentrated team-building achievement: scaling the engineering and
            support organisation <strong>from a small core team</strong> across 4 product lines. I designed the hiring strategy, org structure, and operating
            model from scratch — building squads across product engineering, data platform,
            AI/ML, BI, DevOps, and customer support. The team achieved{" "}
            <strong>GEM certification</strong> for government contracts and delivered daily
            deployments at global enterprise scale.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-accent">
            Steel Plant Consultancy — India
          </h2>
          <p className="mt-2">
            Early in my career at one of India’s largest steel plant consultancies,
            I was entrusted with building and guiding project teams responsible for
            <strong> greenfield and brownfield steel plant design</strong>. These
            groups brought together civil, mechanical, electrical, and process
            engineers. I played a central role in aligning multi-disciplinary
            expertise, ensuring integration between design, automation, and cost
            optimization.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-accent">
            Tata Steel — Largest Steel Plant in India
          </h2>
          <p className="mt-2">
            At Tata Steel, one of India’s most prestigious and largest steel
            producers, I managed technology and automation teams embedded within
            critical production units. The teams I led drove{" "}
            <strong>digitalization, ERP integration, and process automation</strong>,
            delivering measurable ROI while scaling operations. I developed leaders
            from within, building a culture of ownership and continuous
            improvement.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-accent">
            GRP — Largest Privately Owned Steel Plant in Indonesia
          </h2>
          <p className="mt-2">
            In Indonesia, I assumed responsibility for large cross-functional teams
            at <strong>Gunung Raja Paksi (GRP)</strong>, the country’s largest
            privately owned steel company. I guided{" "}
            <strong>process engineers, IT specialists, and data professionals</strong>{" "}
            in modernizing plant operations. My leadership helped transform legacy
            systems into modern <strong>Industry 4.0 platforms</strong> — enabling
            predictive analytics, real-time dashboards, and global reporting
            visibility across management layers.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-accent">
            L&amp;T — Largest Construction Company in India
          </h2>
          <p className="mt-2">
            At Larsen &amp; Toubro, India’s largest construction and engineering
            conglomerate, I led teams working on{" "}
            <strong>large-scale infrastructure and project management systems</strong>.
            My leadership focused on bridging the gap between field operations and
            corporate systems, introducing automation and digital tools that
            improved collaboration, resource allocation, and reporting across
            thousands of project sites.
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
