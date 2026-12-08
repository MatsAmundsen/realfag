import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { programmeringData } from "@/data/content";
import { PY_GRUPPER, PY_KOMMANDOARK } from "@/data/python-pakke";
import { PY_FOR_DU_LEVERER } from "@/data/for-du-leverer";
import { TaskCard } from "@/components/TaskCard";
import { KatexHtml } from "@/components/KatexHtml";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/programmering")({
  head: () =>
    seoHead(
      "/programmering/",
      "Programmering i 1T – Python-oppgaver",
      "Programmeringsoppgaver i Python for matematikk 1T, med kode du kan kjøre direkte i nettleseren.",
      { crumbs: [{ name: "Programmering", path: "/programmering/" }] },
    ),
  component: ProgrammeringPage,
});

function ProgrammeringPage() {
  // Lenker fra «Slik gjør du»-boksene går til en gruppe eller en oppgave med #anker.
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    const t = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(hash))?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => window.clearTimeout(t);
  }, []);
  const antallPy = PY_GRUPPER.reduce((n, g) => n + g.oppgaver.length, 0);
  return (
    <section className="view-section full-page">
      <div className="page-intro with-photo">
        <img src="/images/programmering.jpg" alt="" />
        <div>
          <h1>Programmering</h1>
          <p>
            Python-oppgaver til 1T: løkker, vilkår og modeller. Åpne gjerne{" "}
            <Link to="/ressurser">programmeringsressursen</Link> først.
          </p>
          <p>
            Skal du ha prøve? Gå til <a href="#python-til-proven">Python til prøven</a>: kommandoark og {antallPy} oppgaver
            fra nivå 1 til prøvenivå, som løses med blyant og papir.
          </p>
        </div>
      </div>
      <div className="prog-list">
        {programmeringData.map((o, i) => (
          <TaskCard
            key={o.id}
            oppgave={o}
            kapId="prog"
            subId="prog"
            index={i}
            total={programmeringData.length}
            mode="ove"
          />
        ))}
      </div>
      <div className="prog-list py-pakke">
        <h2 id="python-til-proven">Python til prøven</h2>
        <p>
          På prøven kan du ikke kjøre koden. Du må lese den, spore den for hånd og forklare hva som skjer. Oppgavene under er
          ordnet etter oppgavetypene som går igjen på terminprøvene, og hver gruppe går fra nivå 1 til nivå 4 (prøvenivå).
        </p>
        <nav className="py-meny" aria-label="Oppgavetyper i Python til prøven">
          <a href="#py-kommandoark">Kommandoark</a>
          <a href="#py-lever-python">Før du leverer</a>
          {PY_GRUPPER.map((g) => (
            <a key={g.id} href={`#${g.id}`}>{g.tittel}</a>
          ))}
        </nav>
        <KatexHtml html={PY_KOMMANDOARK} className="py-ark-wrap" />
        <KatexHtml html={PY_FOR_DU_LEVERER} className="py-ark-wrap py-lever" />
        {PY_GRUPPER.map((g) => (
          <section key={g.id} className="py-gruppe" aria-labelledby={g.id}>
            <h3 id={g.id}>{g.tittel}</h3>
            <p className="py-gruppe-besk">{g.beskrivelse}</p>
            {g.oppgaver.map((o, i) => (
              <TaskCard
                key={o.id}
                oppgave={o}
                kapId="prog"
                subId="prog"
                index={i}
                total={g.oppgaver.length}
                mode="ove"
              />
            ))}
          </section>
        ))}
      </div>
    </section>
  );
}
