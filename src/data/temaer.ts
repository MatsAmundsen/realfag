// Temaregister for 1T: kobler hvert tema til delkapitler, fagforklaringer, videoer og ressurser som allerede ligger på siden.
// Brukes av /tema/ og /tema/<id>/, hurtigsøket i toppmenyen og lenkene fra delkapittelsidene.
//
// Regler (sjekkes av scripts/temaer.test.mjs):
//  - Hvert delkapittel 1A–7G (og sammendragene 6SM og 7SM) er hoveddelkapittel i nøyaktig ett tema.
//  - Øveprøvene (1OP–7OP) er ikke tema-tagget. De vises som lenke via «kapitler».
//  - «relaterteDelkapitler» er hoveddelkapitler i andre temaer som også øver på dette temaet.
//  - Eksamensoppgaver kobles på i fase 2.
// Rediger fritt: legg til synonymer, flytt delkapitler eller endre rekkefølgen. Kjør `npm test` etterpå.

export type Tema = {
  /** Brukes i adressen: /tema/<id>/ */
  id: string;
  navn: string;
  /** 1–2 setninger om hva temaet handler om. */
  kortBeskrivelse: string;
  /** Ord og uttrykk elever skriver i søket. Små bokstaver. */
  synonymer: string[];
  hovedDelkapitler: string[];
  relaterteDelkapitler: string[];
  /** Fane i fagbiblioteket: /ressurser/?t=<id> */
  ressursFane?: string[];
  /** «Se også» */
  relaterteTemaer: string[];
  /** Kapitler som har øveprøve for temaet: kap1 → /oppgaver/kap1/1OP/ */
  kapitler: string[];
  /** Egen oppgavesamling utenfor delkapitlene (programmering). */
  oppgaveKilde?: "programmering";
};

export const TEMAER: Tema[] = [
  {
    id: "tall",
    navn: "Tallmengder, primtall og kvadratrot",
    kortBeskrivelse:
      "Hvilke tall som hører til ℕ, ℤ, ℚ og ℝ, hvordan du skriver intervaller, og hvordan du regner med primtall og kvadratrøtter.",
    synonymer: ["tallmengder", "naturlige tall", "rasjonale tall", "irrasjonale tall", "intervall", "absoluttverdi", "primtall", "primtallsfaktorisering", "kvadratrot", "regnerekkefølge"],
    hovedDelkapitler: ["1A", "1B"],
    relaterteDelkapitler: ["1C", "2F"],
    ressursFane: ["tallmengder", "kvadratrotter"],
    relaterteTemaer: ["brok", "potenser", "monstre-formler"],
    kapitler: ["kap1"],
  },
  {
    id: "logikk-bevis",
    navn: "Logikk og bevis",
    kortBeskrivelse: "Implikasjon, ekvivalens og hvordan du fører et enkelt matematisk bevis eller finner et moteksempel.",
    synonymer: ["bevis", "implikasjon", "ekvivalens", "moteksempel", "motbevis", "hvis så", "bevise"],
    hovedDelkapitler: ["1F"],
    relaterteDelkapitler: ["2C"],
    relaterteTemaer: ["faktorisering", "rasjonale-likninger"],
    kapitler: ["kap1"],
  },
  {
    id: "brok",
    navn: "Brøk og algebraiske brøker",
    kortBeskrivelse:
      "Forkorte, utvide og finne fellesnevner, først med tall og så med bokstaver. Grunnlaget for rasjonale likninger, funksjoner og ulikheter.",
    synonymer: ["brøk", "brøker", "brøkregning", "forkorte", "utvide", "fellesnevner", "brudden brøk", "sff", "mfm", "algebraiske brøker", "rasjonale uttrykk"],
    hovedDelkapitler: ["1C", "2E"],
    relaterteDelkapitler: ["3E", "4D", "5H"],
    ressursFane: ["brokregning"],
    relaterteTemaer: ["rasjonale-likninger", "faktorisering", "ulikheter"],
    kapitler: ["kap1", "kap2"],
  },
  {
    id: "potenser",
    navn: "Potenser og standardform",
    kortBeskrivelse: "Potensreglene, negative og rasjonale eksponenter, og hvordan du skriver og regner med store og små tall på standardform.",
    synonymer: ["potens", "potenser", "potensregler", "eksponent", "negativ eksponent", "brøkeksponent", "n-te rot", "standardform", "tierpotens"],
    hovedDelkapitler: ["1D", "1E"],
    relaterteDelkapitler: ["4E", "4F"],
    relaterteTemaer: ["funksjonstyper", "tall"],
    kapitler: ["kap1"],
  },
  {
    id: "algebra",
    navn: "Forenkle uttrykk og kvadratsetninger",
    kortBeskrivelse: "Trekke sammen ledd, gange ut parenteser og bruke de tre kvadratsetningene begge veier.",
    synonymer: ["forenkle", "bokstavuttrykk", "gange ut parentes", "parentes", "kvadratsetning", "kvadratsetningene", "konjugatsetningen", "(a+b)^2"],
    hovedDelkapitler: ["2A", "2B"],
    relaterteDelkapitler: ["2C", "2D"],
    relaterteTemaer: ["faktorisering", "brok"],
    kapitler: ["kap2"],
  },
  {
    id: "faktorisering",
    navn: "Faktorisering",
    kortBeskrivelse: "Sette felles faktor utenfor parentes, kjenne igjen kvadratsetningene baklengs og faktorisere andregradsuttrykk.",
    synonymer: ["faktorisere", "faktorisering", "felles faktor", "utenfor parentes", "fullstendig kvadrat", "kvadratkomplettering", "nullpunktfaktorisering"],
    hovedDelkapitler: ["2C", "2D"],
    relaterteDelkapitler: ["2B", "3C", "3F", "3G"],
    relaterteTemaer: ["algebra", "polynomdivisjon", "likninger"],
    kapitler: ["kap2"],
  },
  {
    id: "monstre-formler",
    navn: "Figurtall, mønstre og formler",
    kortBeskrivelse: "Finne en formel for et mønster eller figurtall, og snu en formel slik at du får den ukjente alene.",
    synonymer: ["figurtall", "mønster", "mønstre", "tallfølge", "lage formel", "løse formel for", "omforme formel", "snu formel"],
    hovedDelkapitler: ["2F", "3B"],
    relaterteDelkapitler: ["1B", "3A"],
    relaterteTemaer: ["likninger", "tall"],
    kapitler: ["kap2", "kap3"],
  },
  {
    id: "likninger",
    navn: "Førstegrads- og andregradslikninger",
    kortBeskrivelse: "Løse lineære likninger og andregradslikninger, med faktorisering eller ABC-formelen, og tolke diskriminanten.",
    synonymer: ["likning", "likninger", "løse likning", "førstegradslikning", "andregradslikning", "abc-formelen", "abc formel", "diskriminant"],
    hovedDelkapitler: ["3A", "3C", "3D"],
    relaterteDelkapitler: ["3B", "3F", "5A", "5D"],
    relaterteTemaer: ["faktorisering", "rasjonale-likninger", "likningssett"],
    kapitler: ["kap3"],
  },
  {
    id: "rasjonale-likninger",
    navn: "Rasjonale likninger og proporsjoner",
    kortBeskrivelse: "Likninger med x i nevneren, ekvivalente omforminger og forholdsregning. Husk å sjekke at nevneren ikke blir null.",
    synonymer: ["brøklikning", "likning med brøk", "rasjonal likning", "x i nevneren", "proporsjon", "proporsjoner", "forhold", "ekvivalens"],
    hovedDelkapitler: ["3E"],
    relaterteDelkapitler: ["1C", "2E", "4D", "5H"],
    ressursFane: ["brokregning"],
    relaterteTemaer: ["brok", "likninger", "ulikheter"],
    kapitler: ["kap3"],
  },
  {
    id: "polynomdivisjon",
    navn: "Polynomdivisjon og nullpunktfaktorisering",
    kortBeskrivelse: "Dele et polynom på x − a, finne nullpunkter og faktorisere tredjegradsuttrykk.",
    synonymer: ["polynomdivisjon", "polynom", "dele polynom", "nullpunkt", "nullpunkter", "nullpunktfaktorisering", "tredjegradslikning", "rest"],
    hovedDelkapitler: ["3F", "3G"],
    relaterteDelkapitler: ["2D", "4C", "5D"],
    relaterteTemaer: ["faktorisering", "funksjonstyper", "likninger"],
    kapitler: ["kap3"],
  },
  {
    id: "funksjoner",
    navn: "Funksjonsbegrepet og lineære funksjoner",
    kortBeskrivelse: "Hva en funksjon er, definisjons- og verdimengde, og hvordan stigningstall og konstantledd styrer en rett linje.",
    synonymer: ["funksjon", "funksjoner", "definisjonsmengde", "verdimengde", "graf", "stigningstall", "konstantledd", "lineær funksjon", "rett linje"],
    hovedDelkapitler: ["4A", "4B"],
    relaterteDelkapitler: ["5A", "6A"],
    relaterteTemaer: ["funksjonstyper", "likningssett", "modellering"],
    kapitler: ["kap4"],
  },
  {
    id: "funksjonstyper",
    navn: "Polynom-, rasjonale, potens- og eksponentialfunksjoner",
    kortBeskrivelse: "Grafene og egenskapene til de viktigste funksjonstypene i 1T, med asymptoter, vekstfaktor og nullpunkter.",
    synonymer: ["polynomfunksjon", "andregradsfunksjon", "rasjonal funksjon", "asymptote", "potensfunksjon", "eksponentialfunksjon", "eksponentiell vekst", "vekstfaktor"],
    hovedDelkapitler: ["4C", "4D", "4E", "4F"],
    relaterteDelkapitler: ["3G", "5D", "6A"],
    relaterteTemaer: ["funksjoner", "potenser", "polynomdivisjon", "modellering"],
    kapitler: ["kap4"],
  },
  {
    id: "derivasjon",
    navn: "Vekstfart og derivasjon",
    kortBeskrivelse: "Gjennomsnittlig og momentan vekstfart, derivasjonsreglene og hvordan du finner topp- og bunnpunkter.",
    synonymer: ["derivasjon", "derivere", "den deriverte", "vekstfart", "momentan vekstfart", "tangent", "toppunkt", "bunnpunkt", "ekstremalpunkt", "drøfte"],
    hovedDelkapitler: ["4G", "4H"],
    relaterteDelkapitler: ["4B", "4C"],
    relaterteTemaer: ["funksjoner", "funksjonstyper", "ulikheter"],
    kapitler: ["kap4"],
  },
  {
    id: "likningssett",
    navn: "Likningssett",
    kortBeskrivelse: "Løse likningssett med to og tre ukjente, både lineære og ikkelineære, og bruke dem til å modellere en situasjon.",
    synonymer: ["likningssett", "likningssystem", "to ukjente", "tre ukjente", "innsettingsmetoden", "addisjonsmetoden", "ikkelineært likningssett"],
    hovedDelkapitler: ["5A", "5B", "5C", "5E"],
    relaterteDelkapitler: ["3A", "3C", "4B"],
    relaterteTemaer: ["likninger", "funksjoner", "modellering"],
    kapitler: ["kap5"],
  },
  {
    id: "ulikheter",
    navn: "Ulikheter og fortegnslinje",
    kortBeskrivelse: "Løse første- og andregradsulikheter og rasjonale ulikheter med fortegnslinje, og skrive svaret som intervall.",
    synonymer: ["ulikhet", "ulikheter", "fortegnslinje", "fortegnsskjema", "andregradsulikhet", "rasjonal ulikhet", "større enn", "mindre enn"],
    hovedDelkapitler: ["5F", "5G", "5H"],
    relaterteDelkapitler: ["3A", "3C", "3E"],
    relaterteTemaer: ["likninger", "brok", "derivasjon"],
    kapitler: ["kap5"],
  },
  {
    id: "modellering",
    navn: "Modellering og regresjon",
    kortBeskrivelse: "Lage, tolke og vurdere matematiske modeller, blant annet med regresjon i GeoGebra.",
    synonymer: ["modell", "modellering", "regresjon", "geogebra", "regneark", "tolke modell", "ekstrapolere", "andregradsmodell"],
    hovedDelkapitler: ["5D", "6A", "6B", "6C", "6SM"],
    relaterteDelkapitler: ["4B", "4C", "4F", "5B"],
    relaterteTemaer: ["funksjonstyper", "likningssett", "funksjoner"],
    kapitler: ["kap5", "kap6"],
  },
  {
    id: "pytagoras-formlikhet",
    navn: "Pytagoras og formlikhet",
    kortBeskrivelse: "Pytagorassetningen i rettvinklede trekanter, og formlike trekanter der sidene står i samme forhold.",
    synonymer: ["pytagoras", "pytagorassetningen", "katet", "hypotenus", "formlikhet", "formlike trekanter", "målestokk"],
    hovedDelkapitler: ["7A", "7B"],
    relaterteDelkapitler: ["7C"],
    relaterteTemaer: ["trigonometri"],
    kapitler: ["kap7"],
  },
  {
    id: "trigonometri",
    navn: "Trigonometri",
    kortBeskrivelse: "Sinus, cosinus og tangens i rettvinklede og vilkårlige trekanter, med arealsetningen, sinussetningen og cosinussetningen.",
    synonymer: ["trigonometri", "sinus", "cosinus", "tangens", "enhetssirkelen", "sinussetningen", "cosinussetningen", "arealsetningen", "trekant"],
    hovedDelkapitler: ["7C", "7D", "7E", "7F", "7G", "7SM"],
    relaterteDelkapitler: ["7A", "7B"],
    relaterteTemaer: ["pytagoras-formlikhet", "funksjonstyper"],
    kapitler: ["kap7"],
  },
  {
    id: "programmering",
    navn: "Programmering",
    kortBeskrivelse: "Python i 1T: variabler, if-tester, løkker og små programmer som regner ut matematiske modeller.",
    synonymer: ["programmering", "python", "kode", "løkke", "for-løkke", "while-løkke", "if-test", "algoritme"],
    hovedDelkapitler: [],
    relaterteDelkapitler: [],
    ressursFane: ["programmering"],
    relaterteTemaer: ["modellering", "likninger"],
    kapitler: [],
    oppgaveKilde: "programmering",
  },
];

const TEMA_BY_ID: Record<string, Tema> = Object.fromEntries(TEMAER.map((t) => [t.id, t]));

export function finnTema(id: string | null | undefined): Tema | undefined {
  return id ? TEMA_BY_ID[id] : undefined;
}

/** Temaet der delkapittelet er hoveddelkapittel (øveprøver har ingen). */
export function temaForDelkapittel(subId: string): Tema | undefined {
  return TEMAER.find((t) => t.hovedDelkapitler.includes(subId));
}

/** kap-id for et delkapittel: "3G" → "kap3". */
export function kapForDelkapittel(subId: string): string {
  return `kap${subId[0]}`;
}

/** Normaliserer søketekst: små bokstaver, uten ekstra mellomrom og bindestrek. */
export function normaliserSok(s: string): string {
  return s.toLowerCase().replace(/[-–]/g, " ").replace(/\s+/g, " ").trim();
}

/**
 * Temaer som passer til søket, best treff først.
 * Treff i navnet slår treff i et synonym, og et synonym som begynner med søket slår et som bare inneholder det.
 */
export function sokTemaer(q: string): { tema: Tema; treff: string }[] {
  const needle = normaliserSok(q);
  if (needle.length < 2) return [];
  const out: { tema: Tema; treff: string; score: number }[] = [];
  for (const tema of TEMAER) {
    const navn = normaliserSok(tema.navn);
    let best: { treff: string; score: number } | null = null;
    if (navn.startsWith(needle)) best = { treff: tema.navn, score: 0 };
    else if (navn.includes(needle)) best = { treff: tema.navn, score: 1 };
    for (const syn of tema.synonymer) {
      const s = normaliserSok(syn);
      const score = s === needle ? 0.5 : s.startsWith(needle) ? 2 : s.includes(needle) ? 3 : needle.startsWith(s) && s.length >= 4 ? 4 : -1;
      if (score >= 0 && (!best || score < best.score)) best = { treff: syn, score };
    }
    if (best) out.push({ tema, ...best });
  }
  return out.sort((a, b) => a.score - b.score).map(({ tema, treff }) => ({ tema, treff }));
}
