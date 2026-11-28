// Forklaringssider per delkapittel (1A–5H). Én HTML-fil per delkapittel: src/data/forklaring/<subId>.html.
// Filene lastes først når siden åpnes (lazy ?raw), så de havner ikke i fagsok-pakka.
const moduler = import.meta.glob<string>("./*.html", { query: "?raw", import: "default" });

const lastere: Record<string, () => Promise<string>> = {};
for (const [sti, last] of Object.entries(moduler)) {
  const id = sti.replace(/^\.\//, "").replace(/\.html$/, "");
  lastere[id] = last;
}

/** Har delkapittelet en forklaringsside? (Brukes til å vise «Les forklaringen» bare der den finnes.) */
export function harForklaring(subId: string): boolean {
  return Object.prototype.hasOwnProperty.call(lastere, subId);
}

export function lastForklaring(subId: string): Promise<string> {
  const last = harForklaring(subId) ? lastere[subId] : undefined;
  return last ? last() : Promise.resolve("");
}
