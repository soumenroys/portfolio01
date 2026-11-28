// lib/sitemap.ts
// One list of every page on the site. The header menus, the mobile drawer, the
// footer sitemap, page breadcrumbs and the "keep exploring" strip all read it,
// so a new page added here is linked from everywhere at once.

export type PageLink = { href: string; label: string; note?: string };
export type PageGroup = { title: string; href: string; pages: PageLink[] };

export const GROUPS: PageGroup[] = [
  {
    title: "About",
    href: "/about",
    pages: [
      { href: "/about", label: "About", note: "The person behind the work" },
      { href: "/experience", label: "Experience", note: "28+ years, role by role" },
      { href: "/approach", label: "Approach", note: "How I run a transformation" },
      { href: "/expertise", label: "Expertise", note: "Depth across the stack" },
      { href: "/contact", label: "Contact", note: "Board, executive and advisory" },
    ],
  },
  {
    title: "Case studies",
    href: "/case-studies",
    pages: [
      { href: "/case-studies", label: "All case studies", note: "Every programme in one place" },
      { href: "/case-studies/tata-steel", label: "Tata Steel", note: "Drone, LiDAR and digital twin" },
      { href: "/case-studies/tata-steel-digital-engineering", label: "Tata Steel digital engineering", note: "Engineering digitalisation" },
      { href: "/case-studies/mn-dastur-bim", label: "M. N. Dastur BIM", note: "BIM across 32 disciplines" },
      { href: "/case-studies/grp", label: "Gunung Raja Paksi", note: "Digital backbone for an IPO" },
      { href: "/case-studies/manufacturing-analytics-roi", label: "Manufacturing analytics", note: "ERP and plant data into decisions" },
      { href: "/case-studies/executive-dashboards-scale", label: "Executive dashboards at scale", note: "Governed KPIs for the C-suite" },
      { href: "/case-studies/microservices-reporting-platform", label: "Live analytics and BI platform", note: "Monolith to microservices" },
      { href: "/case-studies/openlm", label: "OpenLM", note: "Enterprise SaaS platform" },
    ],
  },
  {
    title: "Impact",
    href: "/roi",
    pages: [
      { href: "/transformations", label: "Transformations", note: "10+ programmes, pilot to production" },
      { href: "/teams-led", label: "Teams led", note: "200+ professionals" },
      { href: "/countries", label: "Countries", note: "India, Indonesia and Canada" },
      { href: "/roi", label: "ROI & business impact", note: "$50M+ cumulative, measured" },
      { href: "/platforms-built", label: "Platforms built", note: "Data and AI platforms" },
    ],
  },
  {
    title: "Perspectives",
    href: "/writing",
    pages: [
      { href: "/writing", label: "Writing", note: "Essays on leading technology" },
      { href: "/writing/before-approving-a-platform-rewrite", label: "Before approving a platform rewrite" },
      { href: "/writing/how-ot-it-convergence-fails", label: "How OT/IT convergence fails" },
      { href: "/writing/thirty-two-disciplines-change-management", label: "Change across 32 disciplines" },
      { href: "/writing/smb-to-enterprise-saas", label: "SMB to enterprise SaaS" },
      { href: "/writing/numbers-that-survive-an-ipo", label: "Numbers that survive an IPO" },
      { href: "/talks", label: "Talks", note: "Conferences and keynotes" },
      { href: "/publications", label: "Publications", note: "The book and papers" },
      { href: "/imotara", label: "Imotara", note: "CSR & philanthropic mental-wellness initiative" },
    ],
  },
];

const ALL: PageLink[] = GROUPS.flatMap((g) => g.pages);

export function findPage(href: string): PageLink | undefined {
  return ALL.find((p) => p.href === href);
}

export function groupOf(href: string): PageGroup | undefined {
  return GROUPS.find((g) => g.pages.some((p) => p.href === href));
}

/** Up to `n` sibling pages after `href` in its group, wrapping round. */
export function nextPages(href: string, n = 3): PageLink[] {
  const g = groupOf(href);
  if (!g) return [];
  const list = g.pages.filter((p) => p.href !== g.href || p.href === href);
  const i = list.findIndex((p) => p.href === href);
  const out: PageLink[] = [];
  for (let k = 1; out.length < n && k < list.length; k++) out.push(list[(i + k) % list.length]);
  return out;
}
