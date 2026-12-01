import { useEffect, useMemo } from "react";
import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { CHAPTER_META, fagsok, findKap, findSub } from "@/data/content";
import { harForklaring, lastForklaring } from "@/data/forklaring";
import { videoerForForklaring } from "@/data/forklaring-videoer";
import { ForklaringVideoer } from "@/components/ForklaringVideoer";
import { ChapterSidebar } from "@/components/ChapterSidebar";
import { MobilDelkapNav } from "@/components/MobilDelkapNav";
import { KatexHtml } from "@/components/KatexHtml";
import { learningResource, seoHead } from "@/lib/seo";

export const Route = createFileRoute("/oppgaver/$kapId/$subId_/forklaring")({
  beforeLoad: ({ params }) => {
    // Ukjent delkapittel eller delkapittel uten forklaring: tilbake til oppgavene.
    if (!findSub(params.kapId, params.subId)) throw redirect({ to: "/oppgaver" });
    if (!harForklaring(params.subId)) {
      throw redirect({ to: "/oppgaver/$kapId/$subId", params: { kapId: params.kapId, subId: params.subId } });
    }
  },
  loader: async ({ params }) => ({ html: await lastForklaring(params.subId) }),
  head: ({ params }) => {
    const kap = findKap(params.kapId);
    const dk = findSub(params.kapId, params.subId);
    const kapNavn = CHAPTER_META[params.kapId]?.short ?? kap?.tittel ?? "Matematikk 1T";
    const navn = dk?.tittel ?? params.subId;
    const subPath = `/oppgaver/${params.kapId}/${params.subId}/`;
    const path = `${subPath}forklaring/`;
    const title = `Forklaring: ${navn} – ${kapNavn} | Matematikk 1T`;
    const description = `Forklaring med eksempler, typiske feil og digitale verktøy i ${navn} (${kapNavn}), matematikk 1T.`;
    return seoHead(path, title, description, {
      ogType: "article",
      crumbs: [
        { name: "Oppgaver", path: "/oppgaver/" },
        { name: navn, path: subPath },
        { name: "Forklaring", path },
      ],
      jsonLd: dk ? [learningResource({ path, name: `Forklaring: ${navn}`, description, type: "Forklaring", teaches: navn })] : [],
    });
  },
  component: ForklaringPage,
});

function ForklaringPage() {
  const { kapId, subId } = Route.useParams();
  const { html } = Route.useLoaderData();
  const navigate = useNavigate();
  const kap = findKap(kapId);
  const dk = findSub(kapId, subId);
  const videoer = useMemo(() => videoerForForklaring(subId), [subId]);

  // Forrige/neste forklaring: i rekkefølgen i fagsok, bare delkapitler som har forklaring.
  const nav = useMemo(() => {
    const liste = fagsok.flatMap((k) =>
      k.delkapitler.filter((d) => harForklaring(d.id)).map((d) => ({ kapId: k.id, subId: d.id, tittel: d.tittel })),
    );
    const i = liste.findIndex((x) => x.kapId === kapId && x.subId === subId);
    return { prev: i > 0 ? liste[i - 1]! : null, next: i >= 0 && i < liste.length - 1 ? liste[i + 1]! : null };
  }, [kapId, subId]);

  // Hopp til #anker ved første innlasting (kortene øverst i forklaringen lenker til #<prefiks>-<tema>).
  useEffect(() => {
    const hash = typeof window !== "undefined" ? window.location.hash.replace(/^#/, "") : "";
    if (!hash) return;
    const t = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(hash))?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
    return () => window.clearTimeout(t);
  }, [kapId, subId]);

  // Interne lenker i teksten (/oppgaver/kapX/YY#oppgave-…) bruker klient-navigasjon i stedet for full sidelasting.
  function onContentClick(e: React.MouseEvent) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const raw = e.target;
    const el = raw instanceof Element ? raw : (raw as Node | null)?.parentElement;
    const a = el?.closest("a");
    if (!(a instanceof HTMLAnchorElement)) return;
    const href = a.getAttribute("href") || "";
    const m = /^\/oppgaver\/(kap\d+)\/([0-9A-Za-z]+)\/?(?:#(.*))?$/.exec(href);
    if (!m || !findSub(m[1]!, m[2]!)) return;
    e.preventDefault();
    void navigate({
      to: "/oppgaver/$kapId/$subId",
      params: { kapId: m[1]!, subId: m[2]! },
      hash: m[3] || undefined,
    });
  }

  if (!kap || !dk) {
    return (
      <section className="view-section">
        <p>Fant ikke delkapittelet.</p>
      </section>
    );
  }

  return (
    <section className="view-section forklaring-wide">
      <ChapterSidebar kapId={kapId} subId={subId} />
      <div className="content-area">
        <MobilDelkapNav kapId={kapId} subId={subId} />
        <p className="crumb">
          {kap.tittel} · {dk.tittel}
        </p>
        <p>
          <Link to="/oppgaver/$kapId/$subId" params={{ kapId, subId }} className="forklaring-tilbake">
            <ArrowLeft size={16} aria-hidden="true" /> Tilbake til oppgavene i {dk.tittel}
          </Link>
        </p>
        <div className={`forklaring-layout${videoer.length ? " har-videoer" : ""}`}>
          <ForklaringVideoer videoer={videoer} tema={dk.tittel} />
          <article className="task-card fagstoff-article forklaring-article" onClick={onContentClick}>
            <h1 className="task-title" style={{ marginBottom: "1rem" }}>
              Forklaring: {dk.tittel}
            </h1>
            <div className="fagstoff-content">
              <KatexHtml html={html} mode="article" />
            </div>
          </article>
        </div>
        <div className="sub-nav">
          {nav.prev ? (
            <Link to="/oppgaver/$kapId/$subId/forklaring" params={{ kapId: nav.prev.kapId, subId: nav.prev.subId }} className="hint-btn">
              Forrige forklaring: {nav.prev.tittel}
            </Link>
          ) : (
            <span />
          )}
          {nav.next && (
            <Link to="/oppgaver/$kapId/$subId/forklaring" params={{ kapId: nav.next.kapId, subId: nav.next.subId }} className="btn-primary">
              Neste forklaring: {nav.next.tittel}
            </Link>
          )}
        </div>
        <div className="sub-nav">
          <Link to="/oppgaver/$kapId/$subId" params={{ kapId, subId }} className="btn-primary">
            Til oppgavene i {dk.tittel}
          </Link>
        </div>
      </div>
    </section>
  );
}
