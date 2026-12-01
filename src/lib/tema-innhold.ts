// Samler alt innhold for et tema fra temaregisteret (data/temaer.ts): delkapitler, oppgaver, videoer,
// forklaringer, quiz, øveprøver og «Se også». Ren funksjon av dataene, så den kan brukes både
// ved prerendering og i nettleseren.
import { CHAPTER_META, fagsok, programmeringData } from "@/data/content";
import type { Delkapittel, Kapittel, Oppgave } from "@/data/types";
import { harForklaring } from "@/data/forklaring";
import { PREREQS } from "@/data/mindmap";
import { finnTema, kapForDelkapittel, temaForDelkapittel, type Tema } from "@/data/temaer";
import { videoerForDelkapitler, type Video } from "@/data/videoer";
import { taskKey, type Progress } from "@/lib/progress";

export type TemaDelkapittel = {
  kap: Kapittel;
  dk: Delkapittel;
  rolle: "hoved" | "relatert";
  harForklaring: boolean;
  quizAntall: number;
};

export type TemaOppgave = { kapId: string; subId: string; oppgave: Oppgave; rolle: "hoved" | "relatert" };

function finnDelkapittel(subId: string): { kap: Kapittel; dk: Delkapittel } | null {
  const kap = fagsok.find((k) => k.id === kapForDelkapittel(subId));
  const dk = kap?.delkapitler.find((d) => d.id === subId);
  return kap && dk ? { kap, dk } : null;
}

export function temaDelkapitler(tema: Tema): TemaDelkapittel[] {
  const ut: TemaDelkapittel[] = [];
  for (const [liste, rolle] of [
    [tema.hovedDelkapitler, "hoved"],
    [tema.relaterteDelkapitler, "relatert"],
  ] as const) {
    for (const subId of liste) {
      const f = finnDelkapittel(subId);
      if (!f) continue;
      ut.push({ ...f, rolle, harForklaring: harForklaring(subId), quizAntall: f.dk.quiz?.length ?? 0 });
    }
  }
  return ut;
}

/** Oppgavene i temaet. Programmering har egen samling (/programmering/). */
export function temaOppgaver(tema: Tema): TemaOppgave[] {
  if (tema.oppgaveKilde === "programmering") {
    return programmeringData.map((oppgave) => ({ kapId: "prog", subId: "prog", oppgave, rolle: "hoved" as const }));
  }
  return temaDelkapitler(tema).flatMap(({ kap, dk, rolle }) =>
    dk.oppgaver.map((oppgave) => ({ kapId: kap.id, subId: dk.id, oppgave, rolle })),
  );
}

/** Videoer i temaet: først de som hører til hoveddelkapitlene, så de fra relaterte delkapitler. */
export function temaVideoer(tema: Tema): { hoved: Video[]; relatert: Video[] } {
  const hoved = videoerForDelkapitler(tema.hovedDelkapitler);
  const ids = new Set(hoved.map((v) => v.id));
  const relatert = videoerForDelkapitler(tema.relaterteDelkapitler).filter((v) => !ids.has(v.id));
  return { hoved, relatert };
}

export function temaTall(tema: Tema) {
  const oppg = temaOppgaver(tema);
  const v = temaVideoer(tema);
  return {
    hovedOppgaver: oppg.filter((o) => o.rolle === "hoved").length,
    relaterteOppgaver: oppg.filter((o) => o.rolle === "relatert").length,
    videoer: v.hoved.length + v.relatert.length,
  };
}

/** Fremdrift i hovedoppgavene (det eleven ser på kortet og øverst på temasiden). */
export function temaFremdrift(tema: Tema, p: Progress, rolle: "hoved" | "alle" = "hoved") {
  const oppg = temaOppgaver(tema).filter((o) => rolle === "alle" || o.rolle === "hoved");
  const done = oppg.filter((o) => p.tasks[taskKey(o.kapId, o.subId, o.oppgave.id)]).length;
  const total = oppg.length;
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}

export function oppgaveFerdig(o: TemaOppgave, p: Progress): boolean {
  return Boolean(p.tasks[taskKey(o.kapId, o.subId, o.oppgave.id)]);
}

/** Øveprøve (eller kapitteltest) for hvert kapittel temaet hører til. */
export function temaOveprover(tema: Tema): { kapId: string; subId: string; tittel: string; kapNavn: string; antall: number }[] {
  return tema.kapitler.flatMap((kapId) => {
    const kap = fagsok.find((k) => k.id === kapId);
    const op = kap?.delkapitler.find((d) => d.id.endsWith("OP"));
    if (!kap || !op) return [];
    const tittel = op.tittel && !/^øveprøve$/i.test(op.tittel) ? op.tittel : "Øveprøve";
    return [{ kapId, subId: op.id, tittel, kapNavn: CHAPTER_META[kapId]?.short ?? kap.tittel, antall: op.oppgaver.length }];
  });
}

/**
 * «Se også»: temaene fra registeret først, så temaer som hoveddelkapitlene bygger på
 * ifølge kunnskapskartet (PREREQS i mindmap.ts).
 */
export function temaSeOgsa(tema: Tema): { tema: Tema; grunn: "relatert" | "bygger-pa" }[] {
  const ut: { tema: Tema; grunn: "relatert" | "bygger-pa" }[] = [];
  const sett = new Set<string>([tema.id]);
  for (const id of tema.relaterteTemaer) {
    const t = finnTema(id);
    if (t && !sett.has(t.id)) {
      ut.push({ tema: t, grunn: "relatert" });
      sett.add(t.id);
    }
  }
  for (const subId of tema.hovedDelkapitler) {
    for (const input of PREREQS[subId]?.inputs ?? []) {
      const t = temaForDelkapittel(input.subId);
      if (t && !sett.has(t.id)) {
        ut.push({ tema: t, grunn: "bygger-pa" });
        sett.add(t.id);
      }
    }
  }
  return ut;
}

export { forklaringUtdrag, oppgaveUtdrag } from "./tema-tekst";
