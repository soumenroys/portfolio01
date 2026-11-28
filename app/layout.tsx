// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Newsreader, JetBrains_Mono } from "next/font/google";
import "./../styles/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GAReporter from "@/components/GAReporter";
import CvGate from "@/components/CvGate";
import HoverFx from "@/components/HoverFx";
import { Suspense } from "react";
import { NAME, ROLE, TAGLINE } from "@/lib/constants";
import Script from "next/script";
import { site } from "@/lib/seo";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const serif = Newsreader({
  subsets: ["latin"],
  style: ["italic"],
  variable: "--font-serif",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

// Runs before first paint so a returning dark-theme visitor never sees a light flash.
const THEME_INIT = `try{var t=localStorage.getItem("theme");if(t==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

const OG_IMAGE = "/og?title=Soumen+Roy&sub=AI%2C+SaaS+%26+Enterprise+Transformation+Leader";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${NAME} — ${ROLE}`,
    template: `%s | ${NAME}`,
  },
  description: `${NAME} | ${ROLE} | ${TAGLINE}`,
  keywords: [
    NAME,
    "Technology Leader",
    "Engineering Leader",
    "AI Leader",
    "SaaS Leader",
    "Digital Transformation",
    "3D Plant Engineering",
    "Industry 4.0",
    "Industry 5.0",
    "Manufacturing Analytics",
    "BIM",
    "OpenLM",
    "Kolkata",
    "Digital Twin",
    "Photogrammetry",
    "LiDAR",
    "GIS",
    "Steel Industry",
    "ERP",
    "Data Platforms",
    "Microservices",
    "Business Intelligence",
    "AI/ML for Manufacturing",
    "Technology Advisory",
    "Engineering Leadership",
  ],
  authors: [{ name: NAME, url: site.url }],
  creator: NAME,
  publisher: NAME,
  alternates: {
    canonical: "/", // route-level files can override this
  },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: NAME,
    title: `${NAME} — ${ROLE}`,
    description: TAGLINE,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${NAME} — ${ROLE}`,
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${NAME} — ${ROLE}`,
    description: TAGLINE,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  category: "technology",

  // ✅ Manifest + icon references
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      // ?v= busts the browser's favicon cache when the icon changes.
      { url: "/favicon.svg?v=3", type: "image/svg+xml" },
      { url: "/favicon-96x96.png?v=3", sizes: "96x96", type: "image/png" },
      { url: "/favicon.ico?v=3" }, // fallback for older browsers
    ],
    apple: [{ url: "/apple-touch-icon.png?v=3", sizes: "180x180", type: "image/png" }],
  },

  verification: {
    // Google Search Console
    google: "tuF_OrC42pJKVvXlFyzHEg3DH_9h6HWRqHhVaYBjQTw",
    // Add yandex / yahoo / "msvalidate.01" (Bing) here once those tokens exist.
    // Never ship placeholder values — they render as real meta tags on every page.
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F5F8" },
    { media: "(prefers-color-scheme: dark)", color: "#070C16" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${display.variable} ${serif.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body suppressHydrationWarning className="font-sans">
        <Navbar />
        <Suspense fallback={null}>
          <CvGate />
        </Suspense>
        {/* Wrap hooks like useSearchParams/usePathname in Suspense */}
        <Suspense fallback={null}>
          <GAReporter />
        </Suspense>

        <main id="top">{children}</main>
        <Footer />
        <HoverFx />

        {/* Google Analytics 4 */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script
              id="ga4-init"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  window.gtag = window.gtag || function(){dataLayer.push(arguments)};
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', { send_page_view: false });
                `,
              }}
            />
          </>
        )}

        {/* JSON-LD: WebSite — must be SSR inline, not afterInteractive */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": NAME,
              "url": site.url,
              "description": TAGLINE,
              "inLanguage": "en-US"
              // No SearchAction: this site has no search endpoint. Declaring one
              // for /case-studies?q= advertised a capability that does not exist,
              // and the URL simply renders the unfiltered hub.
            }),
          }}
        />

        {/* JSON-LD: Person */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "@id": `${site.url}/#person`,
              "name": NAME,
              "alternateName": "Sowmen Roy",
              "nationality": { "@type": "Country", "name": "India" },
              "jobTitle": ROLE,
              "description": TAGLINE,
              "url": site.url,
              "image": `${site.url}/images/avatar.jpg`,
              "email": "roysowmen@gmail.com",
              "worksFor": {
                "@type": "Organization",
                "name": "OpenLM",
                "url": "https://openlm.com"
              },
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "IN",
                "addressLocality": "Kolkata"
              },
              "knowsAbout": [
                "AI Strategy", "SaaS", "Digital Transformation", "Enterprise Transformation",
                "Industry 4.0", "Industry 5.0", "Digital Twin", "Data Platforms", "Enterprise Architecture",
                "Microservices", "Apache Spark", "Streaming Analytics", "Business Intelligence", "What-if Analysis",
                "Natural Language Query (NLP to BI)", "HPC Analytics", "AI/ML for Manufacturing",
                "3D Plant Engineering", "Plant Design", "BIM", "Virtual Engineering", "CAD Automation",
                "Photogrammetry", "Satellite Remote Sensing", "GIS", "LiDAR", "Drone Survey",
                "OT/IT Convergence", "MES", "ERP", "Business Process Re-engineering",
                "Steel Manufacturing", "EPC Projects", "Capital Project Lifecycle Management", "Six Sigma"
              ],
              // Ties the Person entity to the book. Without this the authorship
              // credential is prose only — invisible to anything reading structured data.
              "hasOccupation": {
                "@type": "Occupation",
                "name": "Technology and Transformation Leadership"
              },
              "workExample": {
                "@type": "Book",
                "name": "Mastering 3D Plant Engineering, Digitalisation & Automation",
                "isbn": "978-93-49311-76-3",
                "url": "https://www.3dplantengineering.com",
                "publisher": { "@type": "Organization", "name": "White Falcon Publishing" },
                "author": [
                  { "@type": "Person", "name": "S. B. Sengupta" },
                  { "@type": "Person", "@id": `${site.url}/#person`, "name": NAME }
                ],
                "sameAs": ["https://www.amazon.in/dp/B0F9GXGZ96", "https://www.amazon.com/dp/B0F7M239VJ"]
              },
              "sameAs": [
                "https://www.linkedin.com/in/sowmenroy",
                "https://www.goodreads.com/author/show/34690983-soumen-roy",
                "https://www.goodreads.com/author/list/34690983.Soumen_Roy",
                "https://www.3dplantengineering.com",
                "https://www.imotara.com"
              ]
            }),
          }}
        />
      </body>
    </html>
  );
}
