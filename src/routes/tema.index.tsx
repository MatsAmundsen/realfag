import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Search, Video } from "lucide-react";
import { normaliserSok, sokTemaer, TEMAER } from "@/data/temaer";
import { temaFremdrift, temaTall } from "@/lib/tema-innhold";
import { useProgressStore } from "@/lib/progress-store";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/tema/")({
  head: () =>
    seoHead(
      "/tema/",
      "Temaer i 1T – øv på ett tema om gangen",
      "Velg et tema i matematikk 1T, for eksempel brøk, potenser eller polynomdivisjon, og få samlet oppgaver, videoer og forklaringer på ett sted.",
      { crumbs: [{ name: "Temaer", path: "/tema/" }] },
    ),
  component: TemaOversikt,
});

const TALL = Object.fromEntries(TEMAER.map((t) => [t.id, temaTall(t)]));

function TemaOversikt() {
  const p = useProgressStore((s) => s.p);
  const hydrated = useProgressStore((s) => s.hydrated);
  const [q, setQ] = useState("");

  const synlige = useMemo(() => {
    if (normaliserSok(q).length < 2) return TEMAER.map((tema) => ({ tema, treff: "" }));
    return sokTemaer(q);
  }, [q]);

  return (
    <section className="view-section full-page">
      <div className="page-intro">
        <p className="crumb">
          <Link to="/">Hjem</Link> · Temaer
        </p>
        <h1>Øv på et tema</h1>
        <p>
          Velg et tema for å få samlet oppgavene, videoene og forklaringene som hører til, på tvers av kapitlene. Fremdriften
          din følger med fra oppgavesidene.
        </p>
        <label className="tema-filter">
          <Search size={16} aria-hidden="true" />
          <span className="sr-only">Filtrer temaer</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Skriv et tema, for eksempel fellesnevner eller abc-formelen"
            aria-label="Filtrer temaer"
          />
        </label>
      </div>
      <div className="tema-grid-wrap">
        {synlige.length === 0 ? (
          <p className="tema-tom">
            Ingen temaer passer til «{q}». Prøv et annet ord, eller bruk søket øverst for å lete i alle oppgavene.
          </p>
        ) : (
          <p className="tema-antall" aria-live="polite">
            {synlige.length === TEMAER.length ? `${TEMAER.length} temaer` : `${synlige.length} av ${TEMAER.length} temaer`}
          </p>
        )}
        <ul className="tema-grid">
          {synlige.map(({ tema, treff }) => {
            const tall = TALL[tema.id]!;
            const fr = temaFremdrift(tema, p);
            const viserTreff = treff && normaliserSok(treff) !== normaliserSok(tema.navn);
            return (
              <li key={tema.id}>
                <Link to="/tema/$temaId" params={{ temaId: tema.id }} className="tema-card">
                  <strong className="tema-card-title">{tema.navn}</strong>
                  {viserTreff && <span className="tema-card-treff">Treff: {treff}</span>}
                  <span className="tema-card-desc">{tema.kortBeskrivelse}</span>
                  <span className="tema-card-meta">
                    <span>
                      <BookOpen size={14} aria-hidden="true" /> {tall.hovedOppgaver} oppgaver
                      {tall.relaterteOppgaver ? ` + ${tall.relaterteOppgaver} relaterte` : ""}
                    </span>
                    {tall.videoer > 0 && (
                      <span>
                        <Video size={14} aria-hidden="true" /> {tall.videoer} videoer
                      </span>
                    )}
                  </span>
                  <span className="tema-card-progress">
                    <span className="progress-track">
                      <span className={`progress-fill${fr.pct === 100 ? " is-complete" : ""}`} style={{ width: `${hydrated ? fr.pct : 0}%` }} />
                    </span>
                    <span className="tema-card-progress-label">
                      {hydrated ? fr.done : 0} / {fr.total} ferdig
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
