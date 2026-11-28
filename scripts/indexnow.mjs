// scripts/indexnow.mjs
// After a production build on Vercel, tells search engines that use IndexNow
// (Bing, Yandex, Seznam, Naver; Bing also feeds Copilot and ChatGPT search)
// about every page. Routes are found by walking app/, like app/sitemap.ts.
// The key file lives at /public/48accddba0d85ce9abab20fb06537130.txt.
import fs from "fs";
import path from "path";

const isProd = process.env.VERCEL_ENV === "production" || process.env.INDEXNOW === "1";
if (!isProd) {
  console.log("[indexnow] Skipped (not a production Vercel build). Set INDEXNOW=1 to force.");
  process.exit(0);
}

const HOST = "soumenroy.com";
const KEY = "48accddba0d85ce9abab20fb06537130";
const SKIP = new Set(["api", "og"]);

function walk(dir, segs = []) {
  const out = [];
  let entries = [];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  if (entries.some((e) => e.isFile() && /^page\.(tsx|ts|jsx|js|mdx)$/.test(e.name))) out.push("/" + segs.join("/"));
  for (const e of entries) {
    if (!e.isDirectory() || SKIP.has(e.name) || e.name.startsWith("_") || e.name.startsWith("[")) continue;
    const seg = /^\(.*\)$/.test(e.name) ? null : e.name;
    out.push(...walk(path.join(dir, e.name), seg ? [...segs, seg] : segs));
  }
  return out;
}

const urlList = [...new Set(walk(path.join(process.cwd(), "app")))].map((p) => `https://${HOST}${p === "/" ? "/" : p}`);

try {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
    signal: AbortSignal.timeout(10000),
  });
  console.log(`[indexnow] ${urlList.length} URLs → HTTP ${res.status}`);
} catch (err) {
  console.warn(`[indexnow] failed: ${err.message}`);
}
