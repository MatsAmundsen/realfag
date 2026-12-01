// Etterbehandling av GitHub Pages-bygget (build:pages):
//  - redirect-sider for /oppgaver/<kap>/ og /1p/oppgaver/<kap>/ (rutene
//    redirecter i klienten, så de blir ikke prerendret og ga 404 på GitHub Pages)
//  - sitemap.xml over alle prerendrede, indekserbare sider (kanonisk URL = egen URL,
//    ikke noindex), med stabil <lastmod> fra siste git-commit i stedet for byggedato
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const SITE = "https://matteguiden.no";
const OUT = ".output/public";
const SKIP = new Set(["assets", "b", "fagstoff", "images", "videos", "realfag", "__grok"]);

if (!existsSync(join(OUT, "index.html"))) {
  console.error("[gh-pages-seo] fant ikke .output/public/index.html");
  process.exit(1);
}

// 1) /oppgaver/<kap>/ og /1p/oppgaver/<kap>/ -> første delkapittel
const REDIRECT_BASES = [
  { base: "oppgaver", title: "Matteguiden 1T" },
  { base: "1p/oppgaver", title: "Matteguiden 1P" },
];
let redirects = 0;
for (const { base, title } of REDIRECT_BASES) {
  const oppg = join(OUT, ...base.split("/"));
  if (!existsSync(oppg)) continue;
  for (const kap of readdirSync(oppg)) {
    const dir = join(oppg, kap);
    if (!statSync(dir).isDirectory() || existsSync(join(dir, "index.html"))) continue;
    const subs = readdirSync(dir)
      .filter((s) => existsSync(join(dir, s, "index.html")))
      .sort((a, b) => a.localeCompare(b, "nb", { numeric: true }));
    if (!subs.length) continue;
    const target = `/${base}/${kap}/${subs[0]}`;
    writeFileSync(
      join(dir, "index.html"),
      `<!DOCTYPE html><html lang="nb"><head><meta charset="utf-8"><title>${title}</title>` +
        `<meta name="robots" content="noindex"><link rel="canonical" href="${SITE}${target}/">` +
        `<meta http-equiv="refresh" content="0;url=${target}/"></head>` +
        `<body><script>location.replace(${JSON.stringify(target + "/")}+location.search+location.hash)</script>` +
        `<a href="${target}/">Gå videre</a></body></html>\n`,
    );
    redirects++;
  }
}

// 1b) flyttede delkapitler (gamle adresser -> ny plassering)
const MOVED = [
  { from: "oppgaver/kap3/3H", to: "/oppgaver/kap5/5F" },
  { from: "oppgaver/kap3/3h", to: "/oppgaver/kap5/5F" },
];
for (const { from, to } of MOVED) {
  const dir = join(OUT, ...from.split("/"));
  if (existsSync(join(dir, "index.html"))) continue;
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    join(dir, "index.html"),
    `<!DOCTYPE html><html lang="nb"><head><meta charset="utf-8"><title>Matteguiden 1T</title>` +
      `<meta name="robots" content="noindex"><link rel="canonical" href="${SITE}${to}/">` +
      `<meta http-equiv="refresh" content="0;url=${to}/"></head>` +
      `<body><script>location.replace(${JSON.stringify(to + "/")}+location.search+location.hash)</script>` +
      `<a href="${to}/">Gå videre</a></body></html>\n`,
  );
  redirects++;
}

// 2) sitemap.xml
// Byggedatoen endrer seg ved hvert bygg (live bygges hvert 15. min), og da stoler ikke
// Google på <lastmod>. Bruk derfor datoen for siste commit i kilderepoet.
function lastmodDate() {
  try {
    const d = execFileSync("git", ["log", "-1", "--format=%cs"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
  } catch {
    // ingen git tilgjengelig – fall tilbake til dagens dato
  }
  return new Date().toISOString().slice(0, 10);
}
const xmlEscape = (v) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

const urls = [];
const skipped = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (dir === OUT && SKIP.has(name)) continue;
      walk(p);
    } else if (name === "index.html") {
      const rel = relative(OUT, dir).split("\\").join("/");
      if (/^(1p\/)?oppgaver\/[^/]+$/.test(rel) || /^oppgaver\/kap3\/3[Hh]$/.test(rel)) continue; // redirect-sider
      const url = rel ? `/${rel}/` : "/";
      const html = readFileSync(p, "utf8");
      const head = html.slice(0, html.indexOf("</head>") + 1 || undefined);
      if (/<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(head)) {
        skipped.push(`${url} (noindex)`);
        continue;
      }
      const canonicals = [...head.matchAll(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/gi)].map((m) => m[1]);
      const canonical = canonicals[canonicals.length - 1];
      if (canonical && canonical !== `${SITE}${url}`) {
        skipped.push(`${url} (canonical -> ${canonical})`);
        continue;
      }
      urls.push(url);
    }
  }
}
walk(OUT);
urls.sort();
const lastmod = lastmodDate();
const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${xmlEscape(SITE + u)}</loc><lastmod>${lastmod}</lastmod></url>`).join("\n") +
  `\n</urlset>\n`;
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "sitemap.xml"), xml);
if (skipped.length) console.log(`[gh-pages-seo] utelatt fra sitemap: ${skipped.join(", ")}`);
console.log(`[gh-pages-seo] sitemap.xml: ${urls.length} URL-er (lastmod ${lastmod}), ${redirects} kapittel-redirects`);
