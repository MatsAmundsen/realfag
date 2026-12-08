import { fagsok as rawFagsok, fagstoff as rawFagstoff, programmeringData as rawProg } from "./fagsok.js";
import type { Delkapittel, Fagstoff, Kapittel, Oppgave } from "./types";
import { EXTRA, SUB_TITLES } from "./extra-tasks";
import { MORE23 } from "./extra-kap23";
import { KAP2_NYE } from "./extra-kap2-nye";
import { EXTRA_1D, EXTRA_1D_QUIZ } from "./extra-1d";
import { EKSTRA_KAP1_4 } from "./extra-kap1-4";
import { EKSTRA_KAP5_7 } from "./extra-kap5-7";
import { SLIK_EKSTRA } from "./extra-slik-gjor-du";
import { GRADERT_EKSTRA, medSettNiva } from "./graderte-sett";
import { TASK_FIGURES, TASK_FASIT_FIGURES, TASK_FIGURE_REQUIRES } from "./task-figures";
import { FIGURE_REPLACES_IMAGE } from "./kap2-figures";
import { KAP3_OVEPROVE } from "./kap3-oveprove";
import { KAP4_OVEPROVE } from "./kap4-oveprove";
import { KAP4_QUIZ } from "./kap4-quiz";
import { EKSTRA_QUIZ } from "./quiz-ekstra";
import { FEIL_QUIZ } from "./quiz-feil";
import { DEL1_PROVE_A, DEL1_PROVE_B } from "./del1-prover";
import { KAP5 } from "./kap5";
import { KAP6 } from "./kap6";
import { KAP6_EXTRA } from "./kap6-extra";
import { KAP7 } from "./kap7";
import { lagVideoBySub } from "./videoer";
import tallmengderHtml from "./fagstoff/tallmengder.html?raw";
import brokregningHtml from "./fagstoff/brokregning.html?raw";
import kvadratrotterHtml from "./fagstoff/kvadratrotter.html?raw";
import programmeringHtml from "./fagstoff/programmering.html?raw";
import videoerHtml from "./fagstoff/videoer.html?raw";

/** Datatabeller (kap 6): rullbar ramme på mobil, caption og th scope="row". Endrer ikke tallene. */
let dataTableSeq = 0;
function styleDataTables(html: string): string {
  if (!html.includes("<table>")) return html;
  return html.replace(/<table>([\s\S]*?)<\/table>/g, (_m, inner: string) => {
    const heads = [...inner.matchAll(/<th>([\s\S]*?)<\/th>/g)].map((m) => m[1]);
    const caption = heads.length ? `Datatabell: ${heads.join(" og ")}` : "Datatabell";
    const body = inner.replace(/<th>/g, '<th scope="row">');
    const n = ++dataTableSeq;
    const plain = caption.replace(/\$|\\[a-z]+|[{}]/g, "").replace(/\s+/g, " ").trim();
    // Unikt navn per tabell (axe landmark-unique): flere regioner på samme side får ulike navn.
    return `<div class="data-table-wrap" role="region" tabindex="0" aria-label="Tabell ${n}: ${plain} (kan rulles sidelengs)"><table class="data-table"><caption>${caption}</caption>${body}</table></div>`;
  });
}

function attachFigure(op: Oppgave): Oppgave {
  let updated = op;
  const fig = TASK_FIGURES[op.id];
  const req = TASK_FIGURE_REQUIRES[op.id];
  if (fig && (!req || req.test(op.tekst)) && !op.tekst.includes('class="task-figure"')) {
    updated = { ...updated, tekst: fig + updated.tekst };
    if (FIGURE_REPLACES_IMAGE.has(op.id)) updated = { ...updated, bilde: null };
  }
  const fasitFigs = TASK_FASIT_FIGURES[op.id];
  if (fasitFigs && updated.fasitSteg?.length) {
    const newSteg = [...updated.fasitSteg];
    for (const [idxStr, fHtml] of Object.entries(fasitFigs)) {
      const idx = Number(idxStr);
      if (newSteg[idx] && !newSteg[idx].includes('class="task-figure"')) {
        newSteg[idx] = fHtml + newSteg[idx];
      }
    }
    updated = { ...updated, fasitSteg: newSteg };
  }
  if (updated.tekst.includes("<table>") || updated.fasitSteg?.some((x) => x.includes("<table>"))) {
    updated = {
      ...updated,
      tekst: styleDataTables(updated.tekst),
      fasitSteg: updated.fasitSteg?.map(styleDataTables) ?? updated.fasitSteg,
    };
  }
  return updated;
}

function withExtras(dk: Delkapittel): Delkapittel {
  const extraList = [...(EXTRA[dk.id] || []), ...(MORE23[dk.id] || []), ...(KAP2_NYE[dk.id] || []), ...(EXTRA_1D[dk.id] || []), ...(KAP6_EXTRA[dk.id] || []), ...(EKSTRA_KAP1_4[dk.id] || []), ...(EKSTRA_KAP5_7[dk.id] || []), ...(SLIK_EKSTRA[dk.id] || []), ...(GRADERT_EKSTRA[dk.id] || [])];
  const baseQuiz = KAP4_QUIZ[dk.id] ?? dk.quiz;
  const extraQuiz = dk.id === "1D" ? EXTRA_1D_QUIZ : undefined;
  return {
    ...dk,
    tittel: SUB_TITLES[dk.id] || dk.tittel,
    quiz: [...(baseQuiz ?? []), ...(extraQuiz ?? []), ...(EKSTRA_QUIZ[dk.id] ?? []), ...(FEIL_QUIZ[dk.id] ?? [])],
    oppgaver: [
      ...dk.oppgaver.map(attachFigure).map((op) => medSettNiva(dk.id, op)),
      ...extraList.map((op, i, arr) => {
        const withFig = attachFigure(op);
        if (/^\d+\.\d+$/.test(withFig.id) && withFig.id.startsWith("1.")) return withFig;
        if (/^\d+\.\d+$/.test(withFig.id)) {
          return { ...withFig, tittel: `Ekstraøving ${i + 1}` } as Oppgave;
        }
        const n = arr.slice(0, i + 1).filter((x) => !/^\d+\.\d+$/.test(x.id)).length;
        return { ...withFig, tittel: `Ekstraøving ${n}` } as Oppgave;
      }).map((op) => medSettNiva(dk.id, op)),
    ] as Oppgave[],
  };
}

export const fagsokRaw = (rawFagsok as Kapittel[]).map((kap) => {
  const delkapitler = kap.delkapitler.map(withExtras);
  if (kap.id === "kap3") {
    return { ...kap, delkapitler: [...delkapitler, withExtras(KAP3_OVEPROVE)] };
  }
  if (kap.id === "kap4") {
    // Etter øveprøven i kap. 4: to blandede Del 1-prøver i kap. 1–4 (fase 5).
    return { ...kap, delkapitler: [...delkapitler, withExtras(KAP4_OVEPROVE), withExtras(DEL1_PROVE_A), withExtras(DEL1_PROVE_B)] };
  }
  return { ...kap, delkapitler };
});
export const fagsok = [
  ...fagsokRaw,
  // Kap. 5–7 går gjennom withExtras: figurer + ekstraøvinger (KAP6_EXTRA og EKSTRA_KAP5_7).
  ...[KAP5, KAP6, KAP7].map((kap) => ({ ...kap, delkapitler: kap.delkapitler.map(withExtras) })),
];
export const fagstoff = (rawFagstoff as Fagstoff[]).map((f) => {
  const inline: Record<string, string> = {
    tallmengder: tallmengderHtml,
    brokregning: brokregningHtml,
    kvadratrotter: kvadratrotterHtml,
    programmering: programmeringHtml,
    videoer: videoerHtml,
  };
  if (inline[f.id]) return { ...f, html: inline[f.id], src: undefined };
  return f;
});
export const programmeringData = (rawProg as Oppgave[]).map((op) => medSettNiva("prog", op));

export const CHAPTER_META: Record<
  string,
  { short: string; blurb: string; image: string; tint: string }
> = {
  kap1: {
    short: "Tallforståelse og algebra",
    blurb: "Tallmengder, potenser, standardform og logikk",
    image: "/images/kap1.jpg",
    tint: "#818cf8",
  },
  kap2: {
    short: "Algebra og mønstre",
    blurb: "Kvadratsetninger, faktorisering og rasjonale uttrykk",
    image: "/images/kap2.jpg",
    tint: "#34d399",
  },
  kap3: {
    short: "Likninger og ulikheter",
    blurb: "Likninger, ulikheter og polynomdivisjon",
    image: "/images/kap3.jpg",
    tint: "#f59e0b",
  },
  kap4: {
    short: "Funksjoner",
    blurb: "Funksjoner, derivasjon og funksjonsdrøfting",
    image: "/images/kap4.jpg",
    tint: "#a78bfa",
  },
  kap5: {
    short: "Likningssett og ulikheter",
    blurb: "To og tre ukjente, modeller, fortegnslinje og rasjonale ulikheter",
    image: "/images/kap5.jpg",
    tint: "#22d3ee",
  },
  // kap6/kap7: omslag i samme fotostil som kap1–4 (1600×1200 JPEG). Tint-kontrast mot #111827: rosa 6,7:1, rosa-rød #fb7185 6,6:1.
  kap6: {
    short: "Modellering",
    blurb: "Matematiske modeller, regresjon og modellering i praksis",
    image: "/images/kap6.jpg",
    tint: "#f472b6",
  },
  kap7: {
    short: "Trigonometri",
    blurb: "Pytagoras, formlikhet, sinus, cosinus, tangens og trekantsetningene",
    image: "/images/kap7.jpg",
    tint: "#fb7185",
  },
};

export type TemaVideo = { tittel: string; url: string };

/**
 * Temavideoer per delkapittel (videoknappen på oppgavesidene). Første oppføring er den eleven får.
 * Lages fra det felles videoregisteret i videoer.ts (bruk.sted = "oppgaveside"). Rediger videoene der.
 */
export const VIDEO_BY_SUB: Record<string, TemaVideo[]> = lagVideoBySub();

/** Alle temavideoer for et delkapittel (tom liste hvis ingen). */
export function videosForSub(subId: string | null | undefined): TemaVideo[] {
  if (!subId) return [];
  return VIDEO_BY_SUB[subId] ?? [];
}

/** Første temavideo — brukes av videoknappen på hvert oppgavekort. */
export function videoForSub(subId: string | null | undefined): TemaVideo | null {
  return videosForSub(subId)[0] ?? null;
}

export function findKap(id: string) {
  return fagsok.find((k) => k.id === id);
}
export function findSub(kapId: string, subId: string) {
  const kap = findKap(kapId);
  return kap?.delkapitler.find((d) => d.id === subId);
}

export const UKESPLAN: Record<number, { kapId: string | null; subId: string | null; tekst: string }> = {
  34: { kapId: null, subId: null, tekst: "Uke 34 — Tirsdag: grilling og oppstart. Torsdag: Strandheim." },
  35: { kapId: "kap1", subId: "1A", tekst: "Uke 35 — Tirsdag: kapittel 1A. Torsdag: 1B/1D." },
  36: { kapId: "kap1", subId: "1E", tekst: "Uke 36 — Tirsdag: Osloprøve. Torsdag: kapittel 1E." },
  37: { kapId: "kap2", subId: "2B", tekst: "Uke 37 — Tirsdag: kapittel 2B. Torsdag: 2C." },
  38: { kapId: "kap2", subId: "2D", tekst: "Uke 38 — Tirsdag: kapittel 2D. Torsdag: 2E/F." },
  39: { kapId: "kap2", subId: "2F", tekst: "Uke 39 — Tirsdag: kapittel 2F. Torsdag: prøve." },
  40: { kapId: null, subId: null, tekst: "Uke 40 — Høstferie. Lad batteriene." },
};
