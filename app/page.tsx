// app/page.tsx — server component for fast LCP
// The interactive layer (3D plant, carousel, career dial) boots in HomeClient.
import type { Metadata } from "next";
import { canonical, site } from "@/lib/seo";
import { NAME, ROLE } from "@/lib/constants";
import { HOME_MARKUP } from "@/components/home/markup";
import HomeClient from "@/components/home/HomeClient";
import "./../styles/home.css";

export const metadata: Metadata = {
  title: `${NAME} — ${ROLE}`,
  description:
    "AI, SaaS & Enterprise Transformation Leader with 28+ years of experience delivering scalable platforms, $50M+ ROI, and digital transformation across manufacturing, SaaS, and industrial engineering.",
  alternates: { canonical: canonical("/") },
  openGraph: {
    url: canonical("/"),
    title: `${NAME} — ${ROLE}`,
    description:
      "AI, SaaS & Enterprise Transformation Leader — Tata Steel · OpenLM · GRP · M. N. Dastur",
    images: [{ url: site.ogDefault, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${NAME} — ${ROLE}`,
    description:
      "AI, SaaS & Enterprise Transformation Leader — $50M+ ROI · 10+ Transformations · 200+ Teams",
    images: [site.ogDefault],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What does Soumen Roy specialise in?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Soumen Roy specialises in AI strategy, SaaS platform transformation, Industry 4.0, enterprise data platforms, and digital engineering. He has 28+ years of experience leading technology and transformation programmes across heavy industry, manufacturing, and enterprise software."
      }
    },
    {
      "@type": "Question",
      "name": "What industries has Soumen Roy worked in?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Soumen Roy has led programmes at Tata Steel, Gunung Raja Paksi (Indonesia's largest private steelmaker), M. N. Dastur & Company, and OpenLM — spanning steel manufacturing, plant engineering, BIM, satellite and aerial 3D mapping, and enterprise SaaS with live analytics and BI."
      }
    },
    {
      "@type": "Question",
      "name": "What ROI has Soumen Roy delivered?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Soumen Roy has delivered $50M+ in cumulative measured ROI across 10+ enterprise transformations, including ~30% revenue leakage recovered at Tata Steel, a 30% shorter engineering delivery cycle at M. N. Dastur and 80% better inventory movement at Gunung Raja Paksi."
      }
    },
    {
      "@type": "Question",
      "name": "Has Soumen Roy written any books?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Soumen Roy is the co-author of 'Mastering 3D Plant Engineering, Digitalisation & Automation' — a practical field guide for plant engineers and digital leaders covering photogrammetry, BIM, LiDAR, CAD automation, and Industry 4.0. Available on Amazon in paperback and digital formats."
      }
    },
    {
      "@type": "Question",
      "name": "What is Imotara?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Imotara is a philanthropic mental-wellness movement that Soumen Roy started and continues to carry forward. For young people it builds resilience and a healthier relationship with technology; for older people it offers trust and company that ease loneliness. It is free, private and available in 22 languages."
      }
    },
    {
      "@type": "Question",
      "name": "How can I contact Soumen Roy?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can contact Soumen Roy via the contact form at soumenroy.com/contact, by email at roysowmen@gmail.com, or on LinkedIn at linkedin.com/in/sowmenroy."
      }
    }
  ]
};

export default function HomePage() {
  return (
    <>
      <div className="home" dangerouslySetInnerHTML={{ __html: HOME_MARKUP }} />
      <HomeClient />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
