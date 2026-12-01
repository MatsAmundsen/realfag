export const SITE_URL = "https://matteguiden.no";
export const SITE_NAME = "Matteguiden";
export const OG_IMAGE = `${SITE_URL}/og.jpg`;
const ORG_ID = `${SITE_URL}/#organisasjon`;
const SITE_ID = `${SITE_URL}/#nettsted`;

export type Fag = "1T" | "1P";
export type Crumb = { name: string; path: string };
type JsonLd = Record<string, unknown>;
type MetaTag = { name: string; content: string };

/**
 * TanStack Router gjør `{ "script:ld+json": {...} }` i `meta` om til
 * <script type="application/ld+json"> i <head>, men React-typene for meta kjenner
 * ikke nøkkelen. Derfor typekonverteringen her.
 */
export function ldJsonMeta(data: JsonLd): MetaTag {
  return { "script:ld+json": data } as unknown as MetaTag;
}

export type SeoOptions = {
  /** Brødsmulesti (uten «Hjem», som legges til automatisk). Siste ledd er siden selv. */
  crumbs?: Crumb[];
  /** Ekstra strukturert data (JSON-LD), f.eks. fra learningResource(). */
  jsonLd?: JsonLd[];
  /** Hvilket fag siden hører til (styrer «Hjem»-leddet i brødsmulestien). */
  fag?: Fag;
  ogType?: "website" | "article";
};

/** Kanonisk, absolutt URL med avsluttende skråstrek (GitHub Pages 301-er til skråstrek-varianten). */
export function canonicalUrl(path: string) {
  let clean = path.startsWith("/") ? path : `/${path}`;
  if (!clean.endsWith("/")) clean += "/";
  return SITE_URL + clean;
}

export function breadcrumbList(crumbs: Crumb[], fag: Fag = "1T"): JsonLd {
  const hjem: Crumb = fag === "1P" ? { name: "Matteguiden 1P", path: "/1p/" } : { name: "Matteguiden 1T", path: "/" };
  const alle = [hjem, ...crumbs.filter((c) => canonicalUrl(c.path) !== canonicalUrl(hjem.path))];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: alle.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: canonicalUrl(c.path),
    })),
  };
}

export type LearningResourceInput = {
  path: string;
  name: string;
  description: string;
  /** F.eks. «Oppgavesamling», «Forklaring», «Eksamen». */
  type: string;
  /** Hva ressursen lærer bort (temaet/delkapittelet). */
  teaches?: string;
  fag?: Fag;
};

/** schema.org/LearningResource for en fagside. */
export function learningResource(r: LearningResourceInput): JsonLd {
  const fag = r.fag ?? "1T";
  return {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "@id": `${canonicalUrl(r.path)}#ressurs`,
    name: r.name,
    description: r.description,
    url: canonicalUrl(r.path),
    inLanguage: "nb",
    learningResourceType: r.type,
    educationalLevel: "Vg1 (videregående skole)",
    isAccessibleForFree: true,
    ...(r.teaches ? { teaches: r.teaches } : {}),
    about: { "@type": "Thing", name: `Matematikk ${fag}` },
    audience: { "@type": "EducationalAudience", educationalRole: "student" },
    image: OG_IMAGE,
    isPartOf: { "@id": SITE_ID },
    publisher: { "@id": ORG_ID },
  };
}

/** Nettstedsdekkende strukturert data (WebSite + EducationalOrganization). Brukes i rot-ruten. */
export const SITE_JSON_LD: JsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": ORG_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/__grok/icon-180.png`,
      description: "Gratis læringsressurs i matematikk for videregående skole (1T og 1P).",
    },
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      name: SITE_NAME,
      alternateName: ["Matteguiden 1T", "matteguiden.no"],
      url: `${SITE_URL}/`,
      inLanguage: "nb",
      publisher: { "@id": ORG_ID },
    },
  ],
};

/** Per-route <title>, description, canonical, Open Graph/Twitter og JSON-LD. */
export function seoHead(path: string, title: string, description: string, opts: SeoOptions = {}) {
  const url = canonicalUrl(path);
  const ld: JsonLd[] = [];
  if (opts.crumbs?.length) ld.push(breadcrumbList(opts.crumbs, opts.fag));
  if (opts.jsonLd) ld.push(...opts.jsonLd);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: opts.ogType ?? "website" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...ld.map(ldJsonMeta),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
