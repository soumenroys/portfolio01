// /app/countries/page.tsx
import type { Metadata } from "next";
import FigureLinks from "@/components/FigureLinks";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Countries of Impact | Soumen Roy",
  description:
    "Enterprise transformation and technology leadership across India, Indonesia, and Canada — delivering ROI in diverse regulatory and operational environments.",
  alternates: { canonical: "/countries" },
  openGraph: {
    title: "Countries of Impact | Soumen Roy",
    url: canonical("/countries"),
    images: [{ url: "/og?title=Countries+of+Impact&sub=Soumen+Roy+%C2%B7+Technology+%26+transformation+leadership", width: 1200, height: 630 }],
  },
};

export default function CountriesPage() {
  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <BreadcrumbJsonLd items={[{ name: "Countries of Impact", href: "/countries" }]} />
      <h1 className="text-3xl font-bold mb-6 text-accent">3 Countries</h1>

      <p className="text-slate-300 mb-8">
        My professional journey has extended across{" "}
        <strong>India, Indonesia, and Canada</strong>, where I have delivered
        large-scale transformation and digitalization projects in steel,
        manufacturing, construction, and technology domains.
      </p>

      <FigureLinks
        items={[
          { value: "India", label: "L&T, RITES, Cadworld, M. N. Dastur, Tata Steel, OpenLM", href: "/case-studies/tata-steel" },
          { value: "Indonesia", label: "Gunung Raja Paksi through its IPO", href: "/case-studies/grp" },
          { value: "Canada", label: "Photogrammetry with OSIG", href: "/experience" },
          { value: "3", label: "Countries, one career", href: "/about" },
        ]}
      />

      <div className="space-y-8 text-slate-400">
        <div>
          <h2 className="text-xl font-semibold text-accent">🇮🇳 India</h2>
          <p className="mt-2">
            Most of my career has been in India: construction on a greenfield
            refinery at <strong>L&amp;T</strong> and surveying at{" "}
            <strong>RITES</strong>, photogrammetry and GIS at{" "}
            <strong>Cadworld</strong>, BIM across 32 disciplines at{" "}
            <strong>M. N. Dastur</strong>, drones, LiDAR and digital twins at{" "}
            <strong>Tata Steel</strong>, one of India&apos;s largest steel
            producers, and today enterprise SaaS, analytics and BI at{" "}
            <strong>OpenLM</strong>.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-accent">🇮🇩 Indonesia</h2>
          <p className="mt-2">
            At <strong>Gunung Raja Paksi (GRP)</strong>, Indonesia&apos;s
            largest private steelmaker, I led cross-functional teams driving
            <strong> Industry 4.0 adoption</strong> as the company became
            public: ERP across 25+ departments, plant sensors linked to MIS and
            ERP, AI vision for scrap grading, and C-suite dashboards.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-accent">🇨🇦 Canada</h2>
          <p className="mt-2">
            Led the Cadworld photogrammetry programme delivered with{" "}
            <strong>OSIG (Canada)</strong>: the first time in the world that
            satellite imagery and aerial photography were combined for 3D
            modelling, feeding the data pipeline behind <strong>Google&apos;s 3D mapping</strong>.
          </p>
        </div>
      </div>

      <p className="mt-8 text-slate-300">
        These cross-border experiences have not only broadened my professional
        perspective but also enabled me to{" "}
        <strong>integrate global best practices</strong> into digital
        transformation journeys across industries.
      </p>

    </div>
  );
}
