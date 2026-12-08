import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { BookOpen, CircleHelp, Layers } from "lucide-react";
import { CHAPTER_META, fagsok, findKap, findSub, videosForSub } from "@/data/content";
import { ChapterSidebar } from "@/components/ChapterSidebar";
import { MobilDelkapNav } from "@/components/MobilDelkapNav";
import { TopicVideoInvite } from "@/components/TopicVideoInvite";
import { TaskCard } from "@/components/TaskCard";
import { OveprovRunner } from "@/components/OveprovRunner";
import { useProgressStore } from "@/lib/progress-store";
import { SummaryView } from "@/components/SummaryView";
import { QuizOverlay } from "@/components/QuizOverlay";
import { PrereqMini } from "@/components/PrereqMini";
import { PREREQS } from "@/data/mindmap";
import { countSubchapter, isOvingDelkap, ovingNavn } from "@/lib/progress";
import { harForklaring } from "@/data/forklaring";
import { learningResource, seoHead } from "@/lib/seo";
import { temaForDelkapittel } from "@/data/temaer";

export const Route = createFileRoute("/oppgaver/$kapId/$subId")({
  // 3H Ulikheter er flyttet til 5F–5H
  beforeLoad: ({ params }) => {
    if (params.kapId === "kap3" && params.subId.toUpperCase() === "3H") {
      throw redirect({ to: "/oppgaver/$kapId/$subId", params: { kapId: "kap5", subId: "5F" }, replace: true });
    }
  },
  head: ({ params }) => {
    const kap = findKap(params.kapId);
    const dk = findSub(params.kapId, params.subId);
    const kapNavn = CHAPTER_META[params.kapId]?.short ?? kap?.tittel ?? "Matematikk 1T";
    const navn = dk?.tittel ?? params.subId;
    const path = `/oppgaver/${params.kapId}/${params.subId}/`;
    const title = `${navn} – ${kapNavn} | Oppgaver 1T`;
    const description = `Oppgaver med hint og løsning i ${navn} (${kapNavn}), matematikk 1T. Øv, ta quiz og følg fremgangen din.`;
    return seoHead(path, title, description, {
      fag: "1T",
      crumbs: [
        { name: "Oppgaver", path: "/oppgaver/" },
        { name: navn, path },
      ],
      jsonLd: dk
        ? [learningResource({ path, name: `${navn} – oppgaver i matematikk 1T`, description, type: "Oppgavesamling", teaches: navn, fag: "1T" })]
        : [],
    });
  },
  component: SubchapterPage,
});

function SubchapterPage() {
  const { kapId, subId } = Route.useParams();
  const kap = findKap(kapId);
  const dk = findSub(kapId, subId);
  const p = useProgressStore((s) => s.p);
  const hydrated = useProgressStore((s) => s.hydrated);
  const [quizOn, setQuizOn] = useState(false);
  const hasPrereq = Boolean(PREREQS[subId]);

  useEffect(() => {
    const hash = typeof window !== "undefined" ? window.location.hash.replace(/^#/, "") : "";
    if (!hash) return;
    const t = window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
    return () => window.clearTimeout(t);
  }, [kapId, subId]);

  const oving = dk ? isOvingDelkap(dk) : false;
  // Nivået til oppgaver uten eget nivå regnes fra plasseringen blant oppgavene som ikke er lagt til med eget nivå.
  const posListe = dk ? dk.oppgaver.filter((o) => !o.utenforPosisjon) : [];
  const tema = !oving ? temaForDelkapittel(subId) : undefined;

  // Lenker fra temasidene kan åpne quizen direkte med #quiz.
  useEffect(() => {
    if (typeof window === "undefined" || window.location.hash !== "#quiz") return;
    if (dk?.quiz?.length && hydrated) setQuizOn(true);
  }, [kapId, subId, hydrated, dk]);
  /** Lagret innlevering leses først etter hydrering: skjul quiz-knappen til da (øveprøven skjuler resten selv). */
  const venter = oving && !hydrated;
  const topicVideos = !oving ? videosForSub(subId) : [];
  const sub = kap && dk ? countSubchapter(kap, dk, p) : { done: 0, total: 0, pct: 0 };

  const quizKey = `${kapId}/${subId}`;
  const quizBest = p.quizzes[quizKey];

  const nav = useMemo(() => {
    const ki = fagsok.findIndex((k) => k.id === kapId);
    const prevKap = ki > 0 ? fagsok[ki - 1] : null;
    const nextKap = ki >= 0 && ki < fagsok.length - 1 ? fagsok[ki + 1] : null;
    if (!kap) {
      return { prev: null as { kapId: string; subId: string; label: string } | null, next: null as { kapId: string; subId: string; label: string } | null };
    }
    const i = kap.delkapitler.findIndex((d) => d.id === subId);
    const prevSub = i > 0 ? kap.delkapitler[i - 1] : null;
    const nextSub = i >= 0 && i < kap.delkapitler.length - 1 ? kap.delkapitler[i + 1] : null;
    const prev = prevSub
      ? { kapId, subId: prevSub.id, label: "Forrige delkapittel" }
      : prevKap?.delkapitler.length
        ? { kapId: prevKap.id, subId: prevKap.delkapitler[prevKap.delkapitler.length - 1]!.id, label: `Forrige: ${CHAPTER_META[prevKap.id]?.short || prevKap.tittel}` }
        : null;
    const next = nextSub
      ? { kapId, subId: nextSub.id, label: "Neste delkapittel" }
      : nextKap?.delkapitler[0]
        ? { kapId: nextKap.id, subId: nextKap.delkapitler[0].id, label: `Neste: ${CHAPTER_META[nextKap.id]?.short || nextKap.tittel}` }
        : null;
    return { prev, next };
  }, [kap, kapId, subId]);

  if (!kap || !dk) {
    return (
      <section className="view-section">
        <p>Fant ikke delkapittelet.</p>
      </section>
    );
  }

  const isSummary = dk.id.endsWith("SM") && dk.oppgaver.every((o) => /\.S\d+$/.test(o.id));

  const subNav = (
    <div className="sub-nav">
      {nav.prev ? (
        <Link to="/oppgaver/$kapId/$subId" params={{ kapId: nav.prev.kapId, subId: nav.prev.subId }} className="hint-btn">
          {nav.prev.label}
        </Link>
      ) : (
        <span />
      )}
      {nav.next && (
        <Link to="/oppgaver/$kapId/$subId" params={{ kapId: nav.next.kapId, subId: nav.next.subId }} className="btn-primary">
          {nav.next.label}
        </Link>
      )}
    </div>
  );

  return (
    <section className="view-section">
      <ChapterSidebar kapId={kapId} subId={subId} />
      <div className="content-area">
        <div className="kap-switch">
          {fagsok.map((k, i) => {
            const first = k.delkapitler[0];
            if (!first) return null;
            return (
              <Link
                key={k.id}
                to="/oppgaver/$kapId/$subId"
                params={{ kapId: k.id, subId: first.id }}
                className={k.id === kapId ? "is-on" : ""}
              >
                Kap. {i + 1}
              </Link>
            );
          })}
        </div>
        <MobilDelkapNav kapId={kapId} subId={subId} />
        <div className="sub-progress-strip">
          <div>
            <h1 className="crumb sub-h1">
              {kap.tittel} · {oving ? ovingNavn(dk) : dk.tittel}
            </h1>
            <div className="sub-progress-copy">
              {sub.done} av {sub.total} merket ferdig
            </div>
          </div>
          <div className="progress-track lg" style={{ minWidth: 160 }}>
            <div className={`progress-fill${sub.pct === 100 ? " is-complete" : ""}`} style={{ width: `${sub.pct}%` }} />
          </div>
        </div>

        {oving ? (
          <OveprovRunner
            kapId={kapId}
            subId={subId}
            kapTittel={kap.tittel}
            oppgaver={dk.oppgaver}
            proveKey={`ove/${subId}`}
            proveTittel={ovingNavn(dk)}
            hideTierBadge
          >
            {subNav}
          </OveprovRunner>
        ) : (
          <>
            {harForklaring(subId) ? (
              <div className="forklaring-invite">
                <p>Ny i temaet? Les forklaringen med eksempler og typiske feil før du øver.</p>
                <Link to="/oppgaver/$kapId/$subId/forklaring" params={{ kapId, subId }} className="btn-primary forklaring-invite-btn">
                  <BookOpen size={16} aria-hidden="true" /> Les forklaringen
                </Link>
              </div>
            ) : null}

            {topicVideos.length > 0 ? <TopicVideoInvite videos={topicVideos} /> : null}

            {tema ? (
              <div className="tema-invite">
                <p>
                  Dette delkapittelet hører til temaet <strong>{tema.navn}</strong>.
                </p>
                <Link to="/tema/$temaId" params={{ temaId: tema.id }} className="hint-btn">
                  <Layers size={15} aria-hidden="true" /> Flere oppgaver og videoer om dette temaet
                </Link>
              </div>
            ) : null}

            {hasPrereq && (
              <details className="prereq-details">
                <summary>Hva må jeg kunne?</summary>
                <PrereqMini subId={subId} />
              </details>
            )}

            {isSummary ? (
              <SummaryView items={dk.oppgaver} kapId={kapId} subId={subId} />
            ) : (
              dk.oppgaver.map((o) => (
                <div key={o.id} className="prove-oppgave">
                  <TaskCard
                    oppgave={o}
                    kapId={kapId}
                    subId={subId}
                    index={posListe.indexOf(o)}
                    total={posListe.length}
                    mode="ove"
                    locked={false}
                    reveal={false}
                    hideHint={false}
                    hideTierBadge={false}
                  />
                </div>
              ))
            )}
            {subNav}
          </>
        )}
      </div>

      {dk.quiz && dk.quiz.length > 0 && (
        <button type="button" className="quiz-fab" style={venter ? { visibility: "hidden" } : undefined} onClick={() => setQuizOn(true)}>
          <CircleHelp size={18} /> Start quiz
          {quizBest && <span className="quiz-fab-badge">{quizBest.best}/{quizBest.total}</span>}
        </button>
      )}
      {quizOn && dk.quiz && (
        <QuizOverlay title={`${dk.tittel} · quiz`} quizKey={quizKey} questions={dk.quiz} onClose={() => setQuizOn(false)} />
      )}
    </section>
  );
}
