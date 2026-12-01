// Tekstutdrag til temasidene. Egen fil uten avhengigheter, så den kan testes direkte med node.

/** Første avsnitt («lead») fra en forklaringsside, uten setningen om å trykke på kortene. */
export function forklaringUtdrag(html: string): string {
  const m = /<p class="[a-z-]+-lead">([\s\S]*?)<\/p>/.exec(html);
  if (!m) return "";
  return m[1]!
    .replace(/\s*Trykk på et kort[^.]*\.\s*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Kort, lesbar forhåndsvisning av oppgaveteksten. Kutter aldri midt i en formel. */
export function oppgaveUtdrag(tekst: string, maks = 150): string {
  let s = tekst
    // Knapper og lenker til fagbiblioteket hører ikke med i et utdrag.
    .replace(/<a\b[^>]*class="[^"]*hint-btn[^"]*"[^>]*>[\s\S]*?<\/a>/gi, " ")
    .replace(/<button\b[\s\S]*?<\/button>/gi, " ")
    .replace(/<(figure|svg|table|div|pre|textarea)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/?[a-zA-Z][^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
  // Stopp før første deloppgave «a)», så utdraget blir innledningen.
  const del = s.search(/\s(?:\*\*)?a\)\s/);
  if (del > 40) s = s.slice(0, del).trim();
  if (s.length <= maks) return s;
  // Finn siste mellomrom før «maks» som ligger utenfor $…$, $$…$$ og \(…\).
  let i = 0;
  let iMatte = false;
  let slutt = "";
  let kutt = -1;
  while (i < s.length && i <= maks) {
    if (iMatte) {
      if (s.startsWith(slutt, i) && s[i - 1] !== "\\") {
        iMatte = false;
        i += slutt.length;
        continue;
      }
    } else if (s.startsWith("$$", i)) {
      iMatte = true;
      slutt = "$$";
      i += 2;
      continue;
    } else if (s[i] === "$" && s[i - 1] !== "\\") {
      iMatte = true;
      slutt = "$";
    } else if (s.startsWith("\\(", i)) {
      iMatte = true;
      slutt = "\\)";
    } else if (s[i] === " ") {
      kutt = i;
    }
    i++;
  }
  if (kutt < 20) return "";
  return s.slice(0, kutt).replace(/[\s,.;:]+$/, "") + " …";
}
