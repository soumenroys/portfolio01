// components/Footer.tsx
// Full sitemap on every page, so no page on the site is more than one click away.
import Link from "next/link";
import type { Route } from "next";
import { NAME, ROLE, LINKEDIN, LOCATION } from "@/lib/constants";
import { BUILD_DATE_ISO, BUILD_DATE_SHORT } from "@/lib/buildInfo";
import { GROUPS } from "@/lib/sitemap";
import EmailLink from "@/components/EmailLink";
import HomeLink from "@/components/HomeLink";

export default function Footer() {
  return (
    <footer>
      <nav className="sitemap" aria-label="All pages">
        <div className="wrap cols">
          <div className="id">
            <p className="nm">
              <HomeLink title="Home">{NAME}</HomeLink>
            </p>
            <p>{ROLE}</p>
            <p style={{ marginTop: 12 }}>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href="https://www.3dplantengineering.com" target="_blank" rel="noopener">
                Book website ↗
              </a>
              <EmailLink />
              <Link href={"/contact" as Route}>Start a conversation</Link>
            </p>
          </div>
          {GROUPS.map((g) => (
            <div key={g.title}>
              <b>{g.title}</b>
              {g.pages.map((p) => (
                <Link key={p.href} href={p.href as Route}>
                  {p.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </nav>
      <div className="wrap foot">
        <span>
          © {new Date().getFullYear()} <HomeLink>{NAME}</HomeLink> · {LOCATION}
        </span>
        <span>
          Last updated <time dateTime={BUILD_DATE_ISO}>{BUILD_DATE_SHORT}</time>
        </span>
      </div>
    </footer>
  );
}
