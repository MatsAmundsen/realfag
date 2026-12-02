// Sjekker temaregisteret (src/data/temaer.ts) og det felles videoregisteret (src/data/videoer.ts) mot de ekte dataene:
// unike id-er, at alle delkapitler, temaer, ressursfaner og videoer det vises til finnes, at hvert delkapittel 1A–7G
// (og sammendragene) har nøyaktig ett hovedtema, og at videoene fra de gamle listene fortsatt er med.
// Dataene pakkes med rolldown (kommer med vite), som i deloppgaver-data.test.mjs.
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { describe, it } from "node:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(join(root, "package.json"));
const { rolldown } = require("rolldown");
const dir = mkdtempSync(join(tmpdir(), "temaer-"));
const inn = join(dir, "inn.ts");
writeFileSync(
  inn,
  `export { fagsok, fagstoff, programmeringData, VIDEO_BY_SUB } from ${JSON.stringify(join(root, "src/data/content.ts"))};
export { FORKLARING_VIDEOER } from ${JSON.stringify(join(root, "src/data/forklaring-videoer.ts"))};
export * from ${JSON.stringify(join(root, "src/data/temaer.ts"))};
export * from ${JSON.stringify(join(root, "src/data/videoer.ts"))};
export * from ${JSON.stringify(join(root, "src/lib/tema-tekst.ts"))};
export { PREREQS } from ${JSON.stringify(join(root, "src/data/mindmap.ts"))};
`,
);
const bunt = await rolldown({
  input: inn,
  platform: "node",
  logLevel: "silent",
  resolve: { alias: { "@": join(root, "src") } },
  moduleTypes: { ".html": "text", ".md": "text" },
  plugins: [
    {
      name: "raw",
      resolveId(id, importer) {
        return id.endsWith("?raw") && importer ? resolve(dirname(importer), id) : null;
      },
      load(id) {
        return id.endsWith("?raw") ? `export default ${JSON.stringify(readFileSync(id.slice(0, -4), "utf8"))};` : null;
      },
    },
  ],
});
await bunt.write({ file: join(dir, "ut.mjs"), format: "esm" });
await bunt.close();
const m = await import(pathToFileURL(join(dir, "ut.mjs")).href);

const { TEMAER, VIDEOER, fagsok, fagstoff, programmeringData } = m;
const alleDelkap = new Map(fagsok.flatMap((k) => k.delkapitler.map((d) => [d.id, { kap: k.id, dk: d }])));
const vanligeDelkap = [...alleDelkap.keys()].filter((id) => /^[1-7][A-Z]$/.test(id) || /^[1-7]SM$/.test(id));
const temaIder = new Set(TEMAER.map((t) => t.id));
const videoIder = new Set(VIDEOER.map((v) => v.id));

describe("temaregisteret", () => {
  it("har 19 temaer med unike, gyldige id-er", () => {
    assert.equal(TEMAER.length, 19);
    assert.equal(temaIder.size, TEMAER.length, "dupliserte tema-id-er");
    for (const t of TEMAER) assert.match(t.id, /^[a-z0-9]+(-[a-z0-9]+)*$/, `ugyldig id: ${t.id}`);
  });

  it("hvert tema har navn, kort beskrivelse og 4–12 unike synonymer", () => {
    for (const t of TEMAER) {
      assert.ok(t.navn.trim(), `${t.id}: mangler navn`);
      assert.ok(t.kortBeskrivelse.length >= 40 && t.kortBeskrivelse.length <= 220, `${t.id}: kortBeskrivelse bør være 1–2 setninger`);
      assert.ok(t.synonymer.length >= 4 && t.synonymer.length <= 12, `${t.id}: ${t.synonymer.length} synonymer`);
      assert.equal(new Set(t.synonymer).size, t.synonymer.length, `${t.id}: dupliserte synonymer`);
      for (const s of t.synonymer) assert.equal(s, s.toLowerCase(), `${t.id}: synonym med store bokstaver: ${s}`);
    }
  });

  it("alle hoved- og relaterte delkapitler finnes, og ingen er øveprøver", () => {
    for (const t of TEMAER) {
      for (const sub of [...t.hovedDelkapitler, ...t.relaterteDelkapitler]) {
        assert.ok(alleDelkap.has(sub), `${t.id}: ukjent delkapittel ${sub}`);
        assert.ok(!sub.endsWith("OP"), `${t.id}: øveprøven ${sub} skal ikke tagges`);
      }
      const overlapp = t.hovedDelkapitler.filter((s) => t.relaterteDelkapitler.includes(s));
      assert.deepEqual(overlapp, [], `${t.id}: delkapittel både hoved og relatert`);
    }
  });

  it("hvert delkapittel 1A–7G (og 6SM/7SM) har nøyaktig ett hovedtema", () => {
    for (const sub of vanligeDelkap) {
      const hos = TEMAER.filter((t) => t.hovedDelkapitler.includes(sub)).map((t) => t.id);
      assert.equal(hos.length, 1, `${sub} er hoveddelkapittel i ${hos.length} temaer (${hos.join(", ")})`);
    }
    assert.ok(vanligeDelkap.includes("1A") && vanligeDelkap.includes("7G") && vanligeDelkap.includes("6SM"));
  });

  it("relaterte temaer finnes og peker ikke på seg selv", () => {
    for (const t of TEMAER) {
      for (const r of t.relaterteTemaer) {
        assert.ok(temaIder.has(r), `${t.id}: ukjent relatert tema ${r}`);
        assert.notEqual(r, t.id, `${t.id}: peker på seg selv`);
      }
    }
  });

  it("ressursfanene finnes i fagbiblioteket", () => {
    const faner = new Set(fagstoff.map((f) => f.id));
    for (const t of TEMAER) for (const r of t.ressursFane ?? []) assert.ok(faner.has(r), `${t.id}: ukjent ressursfane ${r}`);
  });

  it("kapitlene har en øveprøve å lenke til", () => {
    for (const t of TEMAER) {
      for (const kapId of t.kapitler) {
        const kap = fagsok.find((k) => k.id === kapId);
        assert.ok(kap, `${t.id}: ukjent kapittel ${kapId}`);
        assert.ok(kap.delkapitler.some((d) => d.id.endsWith("OP")), `${t.id}: ${kapId} har ingen øveprøve`);
      }
      for (const sub of t.hovedDelkapitler) assert.ok(t.kapitler.includes(`kap${sub[0]}`), `${t.id}: kap${sub[0]} mangler i kapitler`);
    }
  });

  it("programmering er koblet til de 15 programmeringsoppgavene", () => {
    const prog = TEMAER.find((t) => t.id === "programmering");
    assert.equal(prog.oppgaveKilde, "programmering");
    assert.equal(programmeringData.length, 15);
    assert.deepEqual(prog.ressursFane, ["programmering"]);
  });

  it("sokTemaer finner temaer på navn og synonymer, best treff først", () => {
    assert.equal(m.sokTemaer("fellesnevner")[0].tema.id, "brok");
    assert.equal(m.sokTemaer("polynomdivisjon")[0].tema.id, "polynomdivisjon");
    assert.equal(m.sokTemaer("abc-formelen")[0].tema.id, "likninger");
    assert.equal(m.sokTemaer("Potens")[0].tema.id, "potenser");
    assert.equal(m.sokTemaer("brøk")[0].tema.id, "brok");
    assert.equal(m.sokTemaer("cosinussetningen")[0].tema.id, "trigonometri");
    assert.deepEqual(m.sokTemaer("x"), []);
  });

  it("temaForDelkapittel gir hovedtemaet, og ingenting for øveprøver", () => {
    assert.equal(m.temaForDelkapittel("3G").id, "polynomdivisjon");
    assert.equal(m.temaForDelkapittel("1C").id, "brok");
    assert.equal(m.temaForDelkapittel("3OP"), undefined);
  });
});

describe("videoregisteret", () => {
  it("har 199 unike, gyldige YouTube-id-er", () => {
    assert.equal(videoIder.size, VIDEOER.length, "duplikater i VIDEOER");
    assert.equal(VIDEOER.length, 199);
    for (const v of VIDEOER) {
      assert.match(v.id, /^[\w-]{11}$/, `ugyldig id ${v.id}`);
      assert.ok(v.tittel && v.kanal, `${v.id}: mangler tittel eller kanal`);
      assert.ok(v.subs.length > 0, `${v.id}: mangler delkapittel`);
      for (const s of v.subs) assert.ok(alleDelkap.has(s), `${v.id}: ukjent delkapittel ${s}`);
      assert.ok(v.bruk.length > 0, `${v.id}: brukes ingen steder`);
      if (v.varighet) assert.match(v.varighet, /^\d{1,2}:\d{2}$/);
    }
  });

  it("tema-taggene stemmer med hoveddelkapitlene", () => {
    for (const v of VIDEOER) {
      const forventet = TEMAER.filter((t) => t.hovedDelkapitler.some((s) => v.subs.includes(s))).map((t) => t.id);
      assert.deepEqual([...v.temaer].sort(), forventet.sort(), `${v.id}: temaer`);
    }
  });

  it("hver video i Ressurser → Videoer (videoer.html) finnes i registeret", () => {
    const html = readFileSync(join(root, "src/data/fagstoff/videoer.html"), "utf8");
    const ids = new Set([...html.matchAll(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/g)].map((x) => x[1]));
    assert.ok(ids.size > 100);
    for (const id of ids) assert.ok(videoIder.has(id), `videoer.html: ${id} mangler i videoer.ts`);
  });

  it("VIDEO_BY_SUB og FORKLARING_VIDEOER lages fra registeret og har gyldige id-er", () => {
    for (const [sub, liste] of Object.entries(m.VIDEO_BY_SUB)) {
      assert.ok(alleDelkap.has(sub));
      for (const v of liste) assert.ok(videoIder.has(/v=([\w-]{11})/.exec(v.url)[1]), `${sub}: ${v.url}`);
    }
    for (const [sub, liste] of Object.entries(m.FORKLARING_VIDEOER)) {
      assert.ok(existsSync(join(root, `src/data/forklaring/${sub}.html`)), `forklaringsvideoer for ${sub} uten forklaring`);
      assert.equal(new Set(liste.map((v) => v.id)).size, liste.length, `${sub}: samme video to ganger`);
      for (const v of liste) assert.ok(videoIder.has(v.id));
    }
    assert.equal(Object.values(m.VIDEO_BY_SUB).flat().length, 69);
    assert.equal(Object.values(m.FORKLARING_VIDEOER).flat().length, 122);
  });

  it("hvert delkapittel 1A–7G har minst én video", () => {
    for (const sub of vanligeDelkap.filter((s) => !s.endsWith("SM"))) {
      assert.ok(VIDEOER.some((v) => v.subs.includes(sub)), `${sub} har ingen video`);
    }
  });
});

describe("tekstutdrag", () => {
  it("forklaringUtdrag tar lead-avsnittet og fjerner «Trykk på et kort …»", () => {
    const html = '<p class="brok-lead">En potens er kort. Trykk på et kort for å hoppe til temaet.</p><p>mer</p>';
    assert.equal(m.forklaringUtdrag(html), "En potens er kort.");
    assert.equal(m.forklaringUtdrag("<p>ingen lead</p>"), "");
  });

  it("oppgaveUtdrag kutter aldri inne i en formel", () => {
    const lang = "Regn ut og forenkle uttrykket " + "$\\dfrac{2x^2-8}{x^2+4x+4}\\cdot\\dfrac{x+2}{x-2}$ ".repeat(4) + "og forklar hva du gjør.";
    const u = m.oppgaveUtdrag(lang, 90);
    assert.ok(u.endsWith(" …"));
    assert.equal((u.match(/\$/g) || []).length % 2, 0, `odde antall $: ${u}`);
    const d = m.oppgaveUtdrag("Se på likningen " + "a ".repeat(30) + "$$x^2+2x+1=0 og mer tekst inne i formelen$$ til slutt.", 80);
    assert.equal((d.match(/\$\$/g) || []).length % 2, 0);
  });

  it("oppgaveUtdrag stopper før deloppgave a) og fjerner HTML", () => {
    const u = m.oppgaveUtdrag("En butikk selger epler og pærer til ulike priser hver dag.<br><strong>a)</strong> Finn prisen.");
    assert.equal(u, "En butikk selger epler og pærer til ulike priser hver dag.");
  });

  it("alle oppgaveutdrag i temaene har like mange $ (balanserte formler)", () => {
    for (const k of fagsok) {
      for (const d of k.delkapitler) {
        for (const o of d.oppgaver) {
          const u = m.oppgaveUtdrag(o.tekst).replace(/\\\$/g, "");
          const doble = (u.match(/\$\$/g) || []).length;
          const enkle = (u.replace(/\$\$/g, "").match(/\$/g) || []).length;
          assert.equal(doble % 2, 0, `${o.id}: ${u}`);
          assert.equal(enkle % 2, 0, `${o.id}: ${u}`);
        }
      }
    }
  });
});
