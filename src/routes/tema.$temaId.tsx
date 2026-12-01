import { useMemo, useState } from "react";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Check, CircleHelp, ClipboardList, Library, Video } from "lucide-react";
import { CHAPTER_META, fagstoff } from "@/data/content";
import { lastForklaring } from "@/data/forklaring";
import { finnTema } from "@/data/temaer";
import { youtubeUrl, type Video as VideoT } from "@/data/videoer";
import { KatexHtml } from "@/components/KatexHtml";
import { useVideoPlayer } from "@/components/VideoPlayer";
import { useProgressStore } from "@/lib/progress-store";
import {
  forklaringUtdrag,
  oppgaveFerdig,
  oppgaveUtdrag,
  temaDelkapitler,
  temaFremdrift,
  temaOppgaver,
  temaOveprover,
  temaSeOgsa,
  temaTall,
  temaVideoer,
  type TemaOppgave,
} from "@/lib/tema-innhold";
import { learningResource, seoHead } from "@/lib/seo";

type Filter = "alle" | "hoved" | "relatert";

export const Route = createFileRoute("/tema/$temaId")({
  beforeLoad: ({ params }) => {
    if (!finnTema(params.temaId)) throw redirect({ to: "/tema" });
  },
  loader: async ({ params }) => {
    const tema = finnTema(params.temaId);
    const utdrag: Record<string, string> = {};
    if (tema) {
      const subs = temaDelkapitler(tema).filter((d) => d.rolle === "hoved" && d.harForklaring).map((d) => d.dk.id);
      await Promise.all(
        subs.map(async (subId) => {
          utdrag[subId] = forklaringUtdrag(await lastForklaring(subId));
        }),
      );
    }
    return { utdrag };
  },
  head: ({ params }) => {
    const tema = finnTema(params.temaId);
    const navn = tema?.navn ?? "Tema";
    const path = `/tema/${params.temaId}/`;
    const title = `${navn} – tema i matematikk 1T | Matteguiden`;
    const description = tema
      ? `${tema.kortBeskrivelse} Oppgaver med løsning, videoer og forklaringer samlet på ett sted.`
      : "Temaer i matematikk 1T.";
    return seoHead(path, title, description, {
      crumbs: [
        { name: "Temaer", path: "/tema/" },
        { name: navn, path },
      ],
      jsonLd: tema ? [learningResource({ path, name: `${navn} – oppgaver, videoer og forklaringer (1T)`, description, type: "Temaside", teaches: navn })] : [],
    });
  },
  component: TemaSide,
});

function TemaSide() {
  const { temaId } = Route.useParams();
  const { utdrag } = Route.useLoaderData();
  const tema = finnTema(temaId)!;
  const p = useProgressStore((s) => s.p);
  const hydrated = useProgressStore((s) => s.hydrated);
  const [filter, setFilter] = useState<Filter>("alle");
  const [visAlleVideoer, setVisAlleVideoer] = useState(false);

  const delkapitler = useMemo(() => temaDelkapitler(tema), [tema]);
  const oppgaver = useMemo(() => temaOppgaver(tema), [tema]);
  const videoer = useMemo(() => temaVideoer(tema), [tema]);
  const tall = useMemo(() => temaTall(tema), [tema]);
  const overprover = useMemo(() => temaOveprover(tema), [tema]);
  const seOgsa = useMemo(() => temaSeOgsa(tema), [tema]);
  const fr = temaFremdrift(tema, p, "hoved");
  const frAlle = temaFremdrift(tema, p, "alle");

  const forklaringer = delkapitler.filter((d) => d.harForklaring);
  const ressurser = (tema.ressursFane ?? [])
    .map((id) => fagstoff.find((f) => f.id === id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));
  const harRelaterte = tall.relaterteOppgaver > 0;

  const grupper = useMemo(() => {
    if (tema.oppgaveKilde === "programmering") {
      return [{ key: "prog", tittel: "Programmering i Python", rolle: "hoved" as const, kapId: "prog", subId: "prog", oppgaver, quiz: 0, forklaring: false }];
    }
    return delkapitler.map((d) => ({
      key: d.dk.id,
      tittel: d.dk.tittel,
      rolle: d.rolle,
      kapId: d.kap.id,
      subId: d.dk.id,
      oppgaver: oppgaver.filter((o) => o.subId === d.dk.id),
      quiz: d.quizAntall,
      forklaring: d.harForklaring,
    }));
  }, [tema, delkapitler, oppgaver]);
  const synligeGrupper = grupper.filter((g) => filter === "alle" || g.rolle === filter);

  return (
    <section className="view-section full-page tema-side">
      <div className="page-intro tema-intro">
        <p className="crumb">
          <Link to="/">Hjem</Link> · <Link to="/tema">Temaer</Link> · {tema.navn}
        </p>
        <h1>{tema.navn}</h1>
        <p>{tema.kortBeskrivelse}</p>
        <div className="tema-status">
          <div className="tema-status-progress">
            <div className="tema-status-label">
              <strong>{hydrated ? fr.pct : 0} %</strong> av hovedoppgavene ferdig ({hydrated ? fr.done : 0} av {fr.total})
              {harRelaterte && hydrated && frAlle.done > fr.done ? ` · ${frAlle.done - fr.done} relaterte ferdig` : ""}
            </div>
            <div className="progress-track lg">
              <div className={`progress-fill${fr.pct === 100 ? " is-complete" : ""}`} style={{ width: `${hydrated ? fr.pct : 0}%` }} />
            </div>
          </div>
          <nav className="tema-hopp" aria-label="Hopp til del av siden">
            {forklaringer.length > 0 && <a href="#tema-forklaring">Forklaring</a>}
            {tall.videoer > 0 && <a href="#tema-videoer">Videoer ({tall.videoer})</a>}
            {ressurser.length > 0 && <a href="#tema-ressurser">Fagbibliotek</a>}
            <a href="#tema-oppgaver">Oppgaver ({tall.hovedOppgaver + tall.relaterteOppgaver})</a>
            {seOgsa.length > 0 && <a href="#tema-se-ogsa">Se også</a>}
          </nav>
        </div>
      </div>

      <div className="tema-body">
        {forklaringer.length > 0 && (
          <section id="tema-forklaring" className="tema-section" aria-labelledby="tema-forklaring-h">
            <h2 id="tema-forklaring-h" className="section-title">
              <BookOpen size={18} aria-hidden="true" /> Forklaring
            </h2>
            <div className="tema-forklaring-grid">
              {forklaringer.map((d) => (
                <Link
                  key={d.dk.id}
                  to="/oppgaver/$kapId/$subId/forklaring"
                  params={{ kapId: d.kap.id, subId: d.dk.id }}
                  className={`tema-forklaring-card${d.rolle === "relatert" ? " is-relatert" : ""}`}
                >
                  <span className="tema-kicker">{d.rolle === "hoved" ? "Les først" : "Relatert"}</span>
                  <strong>{d.dk.tittel}</strong>
                  {d.rolle === "hoved" && utdrag[d.dk.id] && <KatexHtml as="span" mode="article" className="tema-utdrag" html={utdrag[d.dk.id]!} />}
                  <span className="tema-lenke">
                    Les forklaringen <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {tall.videoer > 0 && (
          <section id="tema-videoer" className="tema-section" aria-labelledby="tema-videoer-h">
            <h2 id="tema-videoer-h" className="section-title">
              <Video size={18} aria-hidden="true" /> Videoer
            </h2>
            <p className="muted-lead tema-lead">
              Korte forklaringer fra norske 1T-kanaler. Videoen åpnes her på siden og lastes først når du trykker.
            </p>
            {videoer.hoved.length > 0 && <VideoListe videoer={videoer.hoved} />}
            {videoer.relatert.length > 0 &&
              (visAlleVideoer || videoer.hoved.length === 0 ? (
                <>
                  {videoer.hoved.length > 0 && <h3 className="tema-subhead">Fra relaterte delkapitler</h3>}
                  <VideoListe videoer={videoer.relatert} />
                </>
              ) : (
                <button type="button" className="hint-btn tema-mer-btn" onClick={() => setVisAlleVideoer(true)}>
                  Vis {videoer.relatert.length} videoer fra relaterte delkapitler
                </button>
              ))}
          </section>
        )}

        {ressurser.length > 0 && (
          <section id="tema-ressurser" className="tema-section" aria-labelledby="tema-ressurser-h">
            <h2 id="tema-ressurser-h" className="section-title">
              <Library size={18} aria-hidden="true" /> Fagbibliotek
            </h2>
            <div className="tema-ressurs-rad">
              {ressurser.map((r) => (
                <Link key={r.id} to="/ressurser" search={{ t: r.id }} className="tema-ressurs-card">
                  <strong>{r.tittel.replace(/^Fagbibliotek:\s*/, "")}</strong>
                  <span>Samlet fagstoff i Ressurser</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        )}

        <section id="tema-oppgaver" className="tema-section" aria-labelledby="tema-oppgaver-h">
          <div className="tema-oppgaver-head">
            <h2 id="tema-oppgaver-h" className="section-title">
              <ClipboardList size={18} aria-hidden="true" /> Oppgaver
            </h2>
            {harRelaterte && (
              <div className="tema-filter-knapper" role="group" aria-label="Vis oppgaver">
                {(
                  [
                    ["alle", `Alle (${tall.hovedOppgaver + tall.relaterteOppgaver})`],
                    ["hoved", `Hovedoppgaver (${tall.hovedOppgaver})`],
                    ["relatert", `Relaterte (${tall.relaterteOppgaver})`],
                  ] as const
                ).map(([verdi, tekst]) => (
                  <button
                    key={verdi}
                    type="button"
                    className={`tema-filter-btn${filter === verdi ? " active" : ""}`}
                    aria-pressed={filter === verdi}
                    onClick={() => setFilter(verdi)}
                  >
                    {tekst}
                  </button>
                ))}
              </div>
            )}
          </div>
          <p className="muted-lead tema-lead">
            Trykk på en oppgave for å åpne den med hint og løsning. Hovedoppgavene øver direkte på temaet. De relaterte bruker
            temaet i en ny sammenheng.
          </p>
          <div className="tema-grupper">
            {synligeGrupper.map((g) => {
              const ferdig = g.oppgaver.filter((o) => oppgaveFerdig(o, p)).length;
              return (
                <div key={g.key} className={`tema-gruppe${g.rolle === "relatert" ? " is-relatert" : ""}`}>
                  <div className="tema-gruppe-head">
                    <div>
                      <span className="tema-kicker">
                        {g.rolle === "hoved" ? "Hoveddelkapittel" : "Relatert"}
                        {g.kapId !== "prog" ? ` · ${CHAPTER_META[g.kapId]?.short ?? ""}` : ""}
                      </span>
                      <h3>{g.tittel}</h3>
                    </div>
                    <span className="tema-gruppe-count">
                      {hydrated ? ferdig : 0} / {g.oppgaver.length} ferdig
                    </span>
                  </div>
                  <div className="tema-gruppe-actions">
                    {g.kapId === "prog" ? (
                      <Link to="/programmering" className="hint-btn">
                        Åpne alle programmeringsoppgavene
                      </Link>
                    ) : (
                      <>
                        <Link to="/oppgaver/$kapId/$subId" params={{ kapId: g.kapId, subId: g.subId }} className="hint-btn">
                          Åpne delkapittelet
                        </Link>
                        {g.forklaring && (
                          <Link to="/oppgaver/$kapId/$subId/forklaring" params={{ kapId: g.kapId, subId: g.subId }} className="hint-btn">
                            <BookOpen size={15} aria-hidden="true" /> Forklaring
                          </Link>
                        )}
                        {g.quiz > 0 && (
                          <Link to="/oppgaver/$kapId/$subId" params={{ kapId: g.kapId, subId: g.subId }} hash="quiz" className="hint-btn">
                            <CircleHelp size={15} aria-hidden="true" /> Quiz ({g.quiz} spørsmål)
                          </Link>
                        )}
                      </>
                    )}
                  </div>
                  <ol className="tema-oppgave-liste">
                    {g.oppgaver.map((o) => (
                      <OppgaveRad key={o.oppgave.id} o={o} ferdig={hydrated && oppgaveFerdig(o, p)} />
                    ))}
                  </ol>
                </div>
              );
            })}
          </div>
          {overprover.length > 0 && (
            <div className="tema-overprover">
              <h3 className="tema-subhead">Test deg selv</h3>
              <div className="tema-ressurs-rad">
                {overprover.map((op) => (
                  <Link key={op.subId} to="/oppgaver/$kapId/$subId" params={{ kapId: op.kapId, subId: op.subId }} className="tema-ressurs-card is-ove">
                    <strong>
                      {op.tittel}: {op.kapNavn}
                    </strong>
                    <span>{op.antall} oppgaver fra hele kapittelet, i prøvemodus</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>

        {seOgsa.length > 0 && (
          <section id="tema-se-ogsa" className="tema-section" aria-labelledby="tema-se-ogsa-h">
            <h2 id="tema-se-ogsa-h" className="section-title">
              Se også
            </h2>
            <ul className="tema-grid tema-grid-sm">
              {seOgsa.map(({ tema: t, grunn }) => (
                <li key={t.id}>
                  <Link to="/tema/$temaId" params={{ temaId: t.id }} className="tema-card">
                    <span className="tema-kicker">{grunn === "bygger-pa" ? "Bygger på" : "Relatert tema"}</span>
                    <strong className="tema-card-title">{t.navn}</strong>
                    <span className="tema-card-desc">{t.kortBeskrivelse}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="tema-tilbake">
              <Link to="/tema" className="hint-btn">
                Alle temaer
              </Link>
            </p>
          </section>
        )}
      </div>
    </section>
  );
}

function OppgaveRad({ o, ferdig }: { o: TemaOppgave; ferdig: boolean }) {
  const utdrag = useMemo(() => oppgaveUtdrag(o.oppgave.tekst), [o.oppgave.tekst]);
  const innhold = (
    <>
      <span className={`tema-oppgave-check${ferdig ? " is-done" : ""}`} aria-hidden="true">
        {ferdig && <Check size={13} />}
      </span>
      <span className="tema-oppgave-tekst">
        <strong>
          {o.oppgave.tittel}
          {ferdig && <span className="sr-only"> (ferdig)</span>}
        </strong>
        {utdrag && <KatexHtml as="span" mode="article" className="tema-oppgave-utdrag" html={utdrag} />}
      </span>
      <ArrowRight size={16} aria-hidden="true" className="tema-oppgave-pil" />
    </>
  );
  return (
    <li>
      {o.kapId === "prog" ? (
        <Link to="/programmering" hash={`oppgave-${o.oppgave.id}`} className="tema-oppgave">
          {innhold}
        </Link>
      ) : (
        <Link
          to="/oppgaver/$kapId/$subId"
          params={{ kapId: o.kapId, subId: o.subId }}
          hash={`oppgave-${o.oppgave.id}`}
          className="tema-oppgave"
        >
          {innhold}
        </Link>
      )}
    </li>
  );
}

function VideoListe({ videoer }: { videoer: VideoT[] }) {
  const player = useVideoPlayer();
  return (
    <ol className="topic-video-list tema-video-list">
      {videoer.map((v) => {
        const navn = `${v.tittel} (${v.kanal}${v.varighet ? `, ${v.varighet}` : ""})`;
        return (
          <li key={v.id}>
            <button
              type="button"
              className="topic-video-item"
              onClick={() => player?.open({ tittel: v.tittel, url: youtubeUrl(v.id) })}
              aria-label={`Spill av video: ${navn}`}
            >
              <span className="topic-video-item-thumb" aria-hidden="true">
                <img src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`} alt="" width={320} height={180} loading="lazy" decoding="async" />
                <span className="vid-play">▶</span>
              </span>
              <span className="topic-video-item-text">
                <span className="topic-video-item-title">{v.tittel}</span>
                <span className="tema-video-meta">
                  {v.kanal}
                  {v.varighet ? ` · ${v.varighet}` : ""} · {v.subs.join(", ")}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
