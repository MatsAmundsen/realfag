import { createFileRoute, Link } from "@tanstack/react-router";
import { CoverImage } from "../components/CoverImage";
import { CHAPTER_META, fagsok, videosForSub } from "@/data/content";
import { countChapter, isOvingDelkap, ovingNavn } from "@/lib/progress";
import { useProgressStore } from "@/lib/progress-store";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/oppgaver/")({
  head: () =>
    seoHead(
      "/oppgaver/",
      "Oppgaver 1T – alle kapitler med løsning",
      "Oppgaver i matematikk 1T sortert etter kapittel og delkapittel, med hint, fasit og quiz.",
      { crumbs: [{ name: "Oppgaver", path: "/oppgaver/" }] },
    ),
  component: OppgaverIndex,
});

function OppgaverIndex() {
  const p = useProgressStore((s) => s.p);
  return (
    <section className="view-section full-page">
      <div className="page-intro">
        <h1>Oppgaver</h1>
        <p>Velg kapittel og delkapittel. Hver oppgave har hint og steg-løsning. Øveprøvene ligger nederst i kapittel 1 og 2.</p>
      </div>
      <div className="kap-stack">
        {fagsok.map((kap) => {
          const ch = countChapter(kap, p);
          const meta = CHAPTER_META[kap.id];
          return (
            <div key={kap.id} className="kap-panel">
              <div className="kap-panel-head">
                <CoverImage src={meta?.image} sizes="(max-width: 600px) 100vw, 180px" />
                <div>
                  <h2>{kap.tittel}</h2>
                  <p>{meta?.blurb}</p>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${ch.pct}%` }} />
                  </div>
                </div>
              </div>
              <div className="sub-grid">
                {kap.delkapitler.map((dk) => (
                  <Link
                    key={dk.id}
                    to="/oppgaver/$kapId/$subId"
                    params={{ kapId: kap.id, subId: dk.id }}
                    className={`sub-tile${isOvingDelkap(dk) ? " ove" : ""}`}
                  >
                    <strong>{isOvingDelkap(dk) ? ovingNavn(dk) : dk.tittel}</strong>
                    <span>
                      {dk.oppgaver.length} oppgaver
                      {dk.quiz?.length ? " · quiz" : ""}
                      {(() => { const n = videosForSub(dk.id).length; return n > 1 ? ` · ${n} videoer` : n ? " · video" : ""; })()}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
