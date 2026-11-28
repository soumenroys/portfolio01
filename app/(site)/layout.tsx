// app/(site)/layout.tsx
// Shared frame for every page except the home page.
import PageFx from "@/components/PageFx";
import { Crumbs, NextStrip } from "@/components/SubChrome";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="sub">
      <PageFx />
      <Crumbs />
      {children}
      <NextStrip />
    </div>
  );
}
