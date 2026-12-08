import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Lightbulb, ListOrdered, Video } from "lucide-react";
import type { Oppgave, StudyMode } from "@/data/types";
import { KatexHtml } from "./KatexHtml";
import { FunctionPlot } from "./FunctionPlot";
import { useProgressStore } from "@/lib/progress-store";
import { countChapter, countSubchapter, isOvingDelkap, taskKey } from "@/lib/progress";
import { fagsok, videoForSub } from "@/data/content";
import { fagsok1P } from "@/data/1p";
import { fireCelebration } from "@/lib/progress-store";
import { extractPlots } from "@/lib/plot-fn";
import { PLOT_OVERRIDES, applyPlotOverride } from "@/lib/plot-overrides";
import { useVideoPlayer } from "./VideoPlayer";
import { useFokusEtterVisning } from "@/lib/fokus";

export function TaskCard({
  oppgave,
  kapId,
  subId,
  index,
  total,
  mode = "ove",
  locked = false,
  reveal = false,
  hideTierBadge = false,
  hideHint = false,
}: {
  oppgave: Oppgave;
  kapId: string | null;
  subId: string | null;
  index: number;
  total: number;
  mode?: StudyMode;
  locked?: boolean;
  reveal?: boolean;
  /** Skjuler merkelappen Grunnleggende/Øving/Utfordring/Prøvenivå (regnet fra index/total). Brukes bare av 1P, der tittelen viser faktisk «Nivå N». */
  hideTierBadge?: boolean;
  /** Skjuler hint helt (knapp og innhold), også etter levering. Brukes i prøvemodus. Løsning og video styres av mode/reveal som før. */
  hideHint?: boolean;
}) {
  const p = useProgressStore((s) => s.p);
  const markTask = useProgressStore((s) => s.markTask);
  const key = taskKey(kapId, subId, oppgave.id);
  const done = Boolean(p.tasks[key]);
  const [hintOn, setHintOn] = useState(false);
  const [solOn, setSolOn] = useState(false);
  const [step, setStep] = useState(0);
  const solRef = useRef<HTMLDivElement>(null);
  const fokus = useFokusEtterVisning();
  const player = useVideoPlayer();
  const video = videoForSub(subId);

  const canHelp = mode === "ove" || reveal || !locked;
  const steps = (oppgave.fasitSteg || []).filter(Boolean);
  const fasitHtml = oppgave.fasit;
  const plot = useMemo(
    () => {
      if (kapId !== "kap4" && kapId !== "kap5") return null;
      const ov = kapId === "kap5" ? PLOT_OVERRIDES[oppgave.id] : undefined;
      const spec = extractPlots(oppgave.tekst, ov);
      return spec && ov ? applyPlotOverride(spec, ov) : spec;
    },
    [kapId, oppgave.id, oppgave.tekst],
  );

  useEffect(() => {
    setHintOn(false);
    setSolOn(false);
    setStep(0);
  }, [oppgave.id, mode, reveal]);

  function toggleDone() {
    const newly = markTask(kapId, subId, oppgave.id, !done);
    if (done) return;
    if (!kapId || !subId) return;
    const kap = [...fagsok, ...fagsok1P].find((k) => k.id === kapId);
    const dk = kap?.delkapitler.find((d) => d.id === subId);
    if (!kap || !dk) return;
    const sub = countSubchapter(kap, dk, useProgressStore.getState().p);
    const ch = countChapter(kap, useProgressStore.getState().p);
    if (isOvingDelkap(dk) && sub.done === sub.total) {
      fireCelebration({
        kind: "prove",
        title: "Øveprøve gjennomgått",
        body: `Du har merket alle oppgavene i ${kap.tittel.replace("Kapittel ", "kapittel ")} sin øveprøve.`,
        badges: newly,
      });
    } else if (ch.done === ch.total) {
      fireCelebration({
        kind: "kap",
        title: `${kap.tittel} ferdig`,
        body: "Hele kapittelet er merket. Ta gjerne øveprøven eller et eksamenssett.",
        badges: newly,
      });
    } else if (sub.done === sub.total) {
      fireCelebration({
        kind: "sub",
        title: "Delkapittel ferdig",
        body: `${dk.tittel} er komplett. Quizzen venter hvis du vil teste deg.`,
        badges: newly,
      });
    }
  }

  // Eksplisitt nivå på oppgaven (Oppgave.niva) går foran nivået som regnes fra plasseringen.
  const level = oppgave.niva ?? (index < total / 3 ? 1 : index < (2 * total) / 3 ? 2 : 3);

  return (
    <article id={`oppgave-${oppgave.id}`} className={`task-card lvl-${level}${done ? " task-done" : ""}`}>
      <div className="task-card-header">
        <h3 className="task-title" tabIndex={-1}>{oppgave.tittel}</h3>
        <div className="task-header-right">
          {done && <span className="task-done-pill">Ferdig</span>}
          {oppgave.tittel.startsWith("Ekstraøving") && <span className="task-badge ekstra">Ekstra</span>}
          {!hideTierBadge && (
            <span className={`task-badge lvl-${level}`}>
              {level === 1 ? "Grunnleggende" : level === 2 ? "Øving" : level === 3 ? "Utfordring" : "Prøvenivå"}
            </span>
          )}
        </div>
      </div>
      <div className={plot ? "task-body has-graph" : "task-body"}>
        {oppgave.bilde && (
          <img src={oppgave.bilde} alt="" className="task-image" />
        )}
        <KatexHtml html={oppgave.tekst} className="task-content" />
        {plot && <FunctionPlot spec={plot} />}
      </div>
      <div className="task-action-bar">
        {canHelp && !hideHint && oppgave.hint && (
          <button type="button" className="hint-btn" onClick={() => setHintOn((v) => !v)}>
            <Lightbulb size={16} /> {hintOn ? "Skjul hint" : "Hint"}
          </button>
        )}
        {canHelp && video && (
          <button type="button" className="hint-btn" onClick={() => player?.open(video)}>
            <Video size={16} /> Video
          </button>
        )}
        {canHelp && (steps.length > 0 || fasitHtml) && (
          <button
            type="button"
            className="hint-btn fasit-btn"
            onClick={() => {
              setSolOn((v) => !v);
              setStep(0);
            }}
          >
            <ListOrdered size={16} /> {solOn ? "Skjul løsning" : "Løsningsforslag"}
          </button>
        )}
        <button
          type="button"
          className={`hint-btn${done ? " fasit-btn" : ""}`}
          onClick={toggleDone}
        >
          <Check size={16} /> {done ? "Merk som uferdig" : "Merk som ferdig"}
        </button>
      </div>
      {!canHelp && (
        <p className="locked-note">
          {video
            ? "Video og løsning vises når du leverer i prøvemodus."
            : "Løsningen vises når du leverer i prøvemodus."}
        </p>
      )}
      {hintOn && canHelp && !hideHint && (
        <KatexHtml html={oppgave.hint} className="hint-content visible" />
      )}
      {solOn && canHelp && (
        <div className="solution-content visible" ref={solRef} tabIndex={-1}>
          {steps.length > 0 ? (
            <>
              <KatexHtml html={steps[Math.min(step, steps.length - 1)] || ""} />
              <div className="steg-nav">
                <span>
                  Steg {Math.min(step, steps.length - 1) + 1} av {steps.length}
                </span>
                {step < steps.length - 1 && (
                  <button
                    type="button"
                    className="steg-next-btn"
                    onClick={() => {
                      setStep((s) => s + 1);
                      // Siste steg fjerner knappen: flytt fokus til løsningen i stedet for å miste det til body.
                      if (step + 1 >= steps.length - 1) fokus(() => solRef.current);
                    }}
                  >
                    Neste steg
                  </button>
                )}
              </div>
            </>
          ) : (
            <KatexHtml html={fasitHtml || ""} />
          )}
        </div>
      )}
    </article>
  );
}
