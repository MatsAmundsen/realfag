import { test } from "node:test";
import assert from "node:assert/strict";
import { breadcrumbList, canonicalUrl, learningResource, seoHead } from "./seo.ts";

test("canonical-URL-er er absolutte og har avsluttende skråstrek", () => {
  assert.equal(canonicalUrl("/"), "https://matteguiden.no/");
  assert.equal(canonicalUrl("oppgaver/kap1/1C"), "https://matteguiden.no/oppgaver/kap1/1C/");
  assert.equal(canonicalUrl("/tema/brok/"), "https://matteguiden.no/tema/brok/");
});

test("seoHead gir én tittel, beskrivelse, canonical og OG/Twitter-tagger", () => {
  const h = seoHead("/tema/brok", "Brøk", "Beskrivelse");
  assert.deepEqual(h.links, [{ rel: "canonical", href: "https://matteguiden.no/tema/brok/" }]);
  const meta = h.meta as Record<string, unknown>[];
  assert.equal(meta.filter((m) => "title" in m).length, 1);
  for (const key of ["og:title", "og:description", "og:url", "og:type", "og:image"]) {
    assert.ok(meta.some((m) => m.property === key), key);
  }
  for (const key of ["description", "twitter:title", "twitter:description"]) {
    assert.ok(meta.some((m) => m.name === key), key);
  }
});

test("brødsmulesti starter på riktig forside og nummereres fra 1", () => {
  const t = breadcrumbList([{ name: "Oppgaver", path: "/oppgaver/" }]) as { itemListElement: { position: number; item: string }[] };
  assert.deepEqual(t.itemListElement.map((i) => [i.position, i.item]), [
    [1, "https://matteguiden.no/"],
    [2, "https://matteguiden.no/oppgaver/"],
  ]);
  const p = breadcrumbList([{ name: "Oppgaver", path: "/1p/oppgaver" }], "1P") as { itemListElement: { item: string }[] };
  assert.equal(p.itemListElement[0]!.item, "https://matteguiden.no/1p/");
});

test("seoHead legger brødsmuler og LearningResource som JSON-LD", () => {
  const lr = learningResource({ path: "/oppgaver/kap1/1C", name: "1C", description: "d", type: "Oppgavesamling" });
  const h = seoHead("/oppgaver/kap1/1C", "t", "d", { crumbs: [{ name: "1C", path: "/oppgaver/kap1/1C/" }], jsonLd: [lr] });
  const ld = (h.meta as Record<string, unknown>[])
    .filter((m) => "script:ld+json" in m)
    .map((m) => (m["script:ld+json"] as { "@type": string })["@type"]);
  assert.deepEqual(ld, ["BreadcrumbList", "LearningResource"]);
  assert.equal((lr as { url: string }).url, "https://matteguiden.no/oppgaver/kap1/1C/");
  assert.equal((lr as { inLanguage: string }).inLanguage, "nb");
});
