// Videoer som supplement til forklaringssidene (/oppgaver/<kap>/<sub>/forklaring).
// Hver oppføring er sjekket mot YouTube (oEmbed: tittel og kanal, og at videoen kan bygges inn) 29.11.2026.
// «tittel» og «kanal» er slik de står på YouTube. «tema» er vår egen korte beskrivelse av hva videoen passer til.
// Rediger fritt: legg til, fjern eller bytt rekkefølge. Første video vises øverst.
// Merk: kanalen «Matematikk 1T» nummererer kapittel 5 annerledes enn matteguiden (5B der = 5C her osv.).

export type ForklaringVideo = {
  /** YouTube-ID (11 tegn) */
  id: string;
  tittel: string;
  kanal: string;
  /** Lengde, m:ss */
  varighet: string;
  /** Hva videoen passer til, med våre ord */
  tema: string;
};

export const FORKLARING_VIDEOER: Record<string, ForklaringVideo[]> = {
  "1A": [
    { id: "q3WpA9_qGLo", tittel: "1A Tallmengder", kanal: "Matematikk 1T", varighet: "5:32", tema: "Tallmengder, mengdesymboler og intervaller" },
    { id: "X4HiQJiQ6Xw", tittel: "Matematikk 1T: Tallmengder og intervaller", kanal: "Håvard Tjøstheim", varighet: "9:20", tema: "Tallmengder og intervallnotasjon" },
    { id: "HXVhZsBizoo", tittel: "Absoluttverdi 1 - Introduksjon", kanal: "Aleksander L. Rasch", varighet: "5:18", tema: "Hva absoluttverdi betyr" },
  ],
  "1B": [
    { id: "hRhTjcc2Mi4", tittel: "1B Tallmønstre", kanal: "Matematikk 1T", varighet: "10:12", tema: "Tallmønstre og figurtall" },
    { id: "OK71igVNz_U", tittel: "Primtallsfaktorisering", kanal: "NRK Skole", varighet: "2:03", tema: "Primtallsfaktorisering trinn for trinn" },
    { id: "NRx60-H6ZY0", tittel: "Regneregler: Kvadratrot", kanal: "Hege Rødsdalen", varighet: "3:22", tema: "Regneregler for kvadratrot" },
  ],
  "1C": [
    { id: "RPkLVLmCSWw", tittel: "1C Algoritmer", kanal: "Matematikk 1T", varighet: "15:13", tema: "Algoritmer, SFF og MFM" },
    { id: "XBWTHZluajs", tittel: "Euklids algoritme og største felles faktor", kanal: "Hjelp med matte", varighet: "13:55", tema: "Euklids algoritme og største felles faktor" },
    { id: "lM__s-7DLLY", tittel: "Hvordan regne med brøk?", kanal: "Leksehjelperne", varighet: "17:56", tema: "Regning med brøk" },
  ],
  "1D": [
    { id: "teM5GcgHye4", tittel: "1D Potenser", kanal: "Matematikk 1T", varighet: "9:02", tema: "Potensreglene" },
    { id: "F6fjUiHpS5g", tittel: "Introduksjon til potens", kanal: "Leksehjelperne", varighet: "13:18", tema: "Hva en potens er" },
    { id: "iBLLO3N-NU4", tittel: "Matematikk 1T: Potenser med brøkeksponenter. n-terøtter", kanal: "Håvard Tjøstheim", varighet: "10:19", tema: "Brøkeksponenter og n-te røtter" },
  ],
  "1E": [
    { id: "dwFQKvrJa1U", tittel: "1E Store og små tall", kanal: "Matematikk 1T", varighet: "6:35", tema: "Store og små tall" },
    { id: "fECHMDkB_s0", tittel: "Det du trenger å vite om standardform", kanal: "Leksehjelperne", varighet: "10:41", tema: "Standardform og regning med standardform" },
    { id: "SSb_IddmrdE", tittel: "Standardform", kanal: "NRK Skole", varighet: "4:00", tema: "Kort innføring i standardform" },
  ],
  "1F": [
    { id: "6OnAkA6xGWc", tittel: "1F Bevis", kanal: "Matematikk 1T", varighet: "14:57", tema: "Bevis, implikasjon og ekvivalens" },
    { id: "uIgbOKSlOQM", tittel: "Implikasjon og ekvivalens", kanal: "Håvard Tjøstheim", varighet: "2:09", tema: "Implikasjon og ekvivalens (nynorsk)" },
    { id: "lnB4y3IyCRQ", tittel: "Matematikk R1 Implikasjon og ekvivalens", kanal: "Nasjonal digital læringsarena", varighet: "1:44", tema: "Implikasjon og ekvivalens (NDLA)" },
  ],
  "2A": [
    { id: "3P_Tvvr6TWg", tittel: "2A Bokstavuttrykk", kanal: "Matematikk 1T", varighet: "6:32", tema: "Bokstavuttrykk og parenteser" },
    { id: "PA7Q18hLK0E", tittel: "Vi trekker sammen ledd med bokstaver", kanal: "MatematikkMedBirger", varighet: "2:35", tema: "Å trekke sammen like ledd" },
  ],
  "2B": [
    { id: "kOlK6z3RfIQ", tittel: "2B Kvadratsetningene", kanal: "Matematikk 1T", varighet: "13:45", tema: "Kvadratsetningene og konjugatsetningen" },
    { id: "odZRnf5rVzg", tittel: "Hvordan regne med kvadratsetninger?", kanal: "Leksehjelperne", varighet: "8:05", tema: "Regning med kvadratsetningene" },
    { id: "c77DnEZiMaQ", tittel: "Første kvadratsetning visualisert", kanal: "Nils Mulder", varighet: "8:13", tema: "Første kvadratsetning vist med areal" },
  ],
  "2C": [
    { id: "YzrE-_H_Vas", tittel: "2C Faktorisering", kanal: "Matematikk 1T", varighet: "8:58", tema: "Faktorisering" },
    { id: "GA8hTmNLkwY", tittel: "Introduksjon til faktorisering", kanal: "Leksehjelperne", varighet: "10:19", tema: "Innføring i faktorisering" },
    { id: "7L7mYWpMY9U", tittel: "Faktorisering med felles faktor", kanal: "Jon Nyfløtt", varighet: "4:20", tema: "Felles faktor utenfor parentes" },
  ],
  "2D": [
    { id: "eqZnp5v3_hc", tittel: "2D Faktorisering med kvadratsetningene", kanal: "Matematikk 1T", varighet: "17:23", tema: "Faktorisering med kvadratsetningene" },
    { id: "sWZ7ug0JnvA", tittel: "Sum-produkt-metoden", kanal: "Nils Mulder", varighet: "9:41", tema: "Sum-produkt-metoden" },
    { id: "7nri1E0v_xE", tittel: "Fullstendige kvadraters metode", kanal: "Nils Mulder", varighet: "11:37", tema: "Fullstendige kvadraters metode" },
  ],
  "2E": [
    { id: "NY58SRxQgvM", tittel: "2E Brøkregning", kanal: "Matematikk 1T", varighet: "14:53", tema: "Brøkregning med bokstaver" },
    { id: "nJhbaMlca3Q", tittel: "2.7 - Forkorting av rasjonale uttrykk 1 (1T)", kanal: "Aleksander L. Rasch", varighet: "5:29", tema: "Forkorting av rasjonale uttrykk" },
    { id: "p2SeSghAyEE", tittel: "brøkregning med bokstaver", kanal: "Marit Trøen", varighet: "6:53", tema: "Fellesnevner med bokstaver" },
  ],
  "2F": [
    { id: "ZSthOCsaYb8", tittel: "2F Formler", kanal: "Matematikk 1T", varighet: "11:03", tema: "Formler" },
    { id: "oGn8ENgyrYo", tittel: "Figurtall", kanal: "Hege Rødsdalen", varighet: "6:35", tema: "Figurtall og formler for dem" },
    { id: "bDZ7JL4ZUzY", tittel: "Omgjøring av formler", kanal: "Hege Rødsdalen", varighet: "4:55", tema: "Å snu en formel" },
  ],
  "3A": [
    { id: "T1a1-mbv4KQ", tittel: "3A Lineære likninger", kanal: "Matematikk 1T", varighet: "13:40", tema: "Lineære likninger" },
    { id: "gtUFSzijT5c", tittel: "Hvordan løse førstegradslikninger?", kanal: "Leksehjelperne", varighet: "17:34", tema: "Førstegradslikninger steg for steg" },
    { id: "x31qmkmhW30", tittel: "Fra tekst til likning", kanal: "Leksehjelperne", varighet: "5:18", tema: "Fra tekst til likning" },
  ],
  "3B": [
    { id: "rJNA94bT0ZA", tittel: "3B Formelregning", kanal: "Matematikk 1T", varighet: "8:18", tema: "Formelregning" },
    { id: "n5k-x-05X00", tittel: "Omskriving av formler", kanal: "Leksehjelperne", varighet: "5:01", tema: "Omskriving av formler" },
  ],
  "3C": [
    { id: "-LS_7_lB8r8", tittel: "3C Andregradslikninger", kanal: "Matematikk 1T", varighet: "9:05", tema: "Andregradslikninger" },
    { id: "0whI02keEmw", tittel: "Løse andregradslikninger uten abc-formel", kanal: "Nils Mulder", varighet: "10:48", tema: "Andregradslikninger uten abc-formelen" },
    { id: "xuzSXmuSWho", tittel: "Andregradslikninger og faktorisering av andregradsuttrykk", kanal: "Leksehjelperne", varighet: "12:21", tema: "Andregradslikninger og faktorisering" },
  ],
  "3D": [
    { id: "pUzAnXFXQuM", tittel: "3D abc-formelen del 1 (intro.)", kanal: "Matematikk 1T", varighet: "10:44", tema: "Abc-formelen: innføring" },
    { id: "CEKwQwFOrsE", tittel: "3D abc-formelen del 2 (bevis)", kanal: "Matematikk 1T", varighet: "7:13", tema: "Abc-formelen: utledning" },
    { id: "iHHq2i2rdnc", tittel: "Antall løsninger for andregradslikninger", kanal: "Nils Mulder", varighet: "11:29", tema: "Antall løsninger og diskriminanten" },
  ],
  "3E": [
    { id: "OyPe7cpNDY4", tittel: "3E Ekvivalens ved løsning av likninger", kanal: "Matematikk 1T", varighet: "9:35", tema: "Ekvivalens og falske løsninger" },
    { id: "fk_fa_CNxIs", tittel: "Rasjonale likninger 1", kanal: "Aleksander L. Rasch", varighet: "7:08", tema: "Rasjonale likninger" },
    { id: "YeWTTAqUbPg", tittel: "Introduksjon til forhold", kanal: "Leksehjelperne", varighet: "6:48", tema: "Forhold og proporsjoner" },
  ],
  "3F": [
    { id: "ewgTSNa3a04", tittel: "3F Nullpunktfaktorisering", kanal: "Matematikk 1T", varighet: "7:54", tema: "Nullpunktfaktorisering" },
    { id: "zR6ZtTSXXbk", tittel: "Matematikk 1T: Nullpunktfaktorisering", kanal: "Håvard Tjøstheim", varighet: "3:47", tema: "Nullpunktfaktorisering med abc-formelen" },
    { id: "U95jMFd-7ko", tittel: "Nullpunktfaktorisering", kanal: "Nils Mulder", varighet: "7:16", tema: "Nullpunktfaktorisering, flere eksempler" },
  ],
  "3G": [
    { id: "ECDoh_3Zafw", tittel: "3G Polynomdivisjon del 1 (intro.)", kanal: "Matematikk 1T", varighet: "7:22", tema: "Polynomdivisjon: innføring" },
    { id: "N5jCNAmN4zM", tittel: "3G Polynomdivisjon del 2", kanal: "Matematikk 1T", varighet: "10:11", tema: "Polynomdivisjon: flere eksempler" },
    { id: "PPtR1-dmIvY", tittel: "Polynomdivisjon", kanal: "Leksehjelperne", varighet: "9:13", tema: "Polynomdivisjon og faktorisering" },
  ],
  "4A": [
    { id: "z2G-0PCP0hA", tittel: "4A Funksjonsbegrepet del 1", kanal: "Matematikk 1T", varighet: "9:01", tema: "Funksjonsbegrepet, del 1" },
    { id: "Dhhw2j2txvQ", tittel: "4A Funksjonsbegrepet del 2", kanal: "Matematikk 1T", varighet: "11:23", tema: "Funksjonsbegrepet, del 2" },
    { id: "i9sC5GFJJuA", tittel: "Introduksjon til funksjoner", kanal: "Leksehjelperne", varighet: "12:53", tema: "Innføring i funksjoner" },
  ],
  "4B": [
    { id: "TreINqtEUR0", tittel: "4B Lineære funksjoner", kanal: "Matematikk 1T", varighet: "10:15", tema: "Lineære funksjoner" },
    { id: "0qoEA0Kgobo", tittel: "Lineære funksjoner", kanal: "Leksehjelperne", varighet: "14:07", tema: "Stigningstall og konstantledd" },
    { id: "wRmOpe_X5Xs", tittel: "4B Øvelse: Se for deg grafen", kanal: "Matematikk 1T", varighet: "6:30", tema: "Øvelse: se for deg grafen" },
  ],
  "4C": [
    { id: "DbCu-WKyb3k", tittel: "4C Polynomfunksjoner del 1", kanal: "Matematikk 1T", varighet: "8:59", tema: "Polynomfunksjoner, del 1" },
    { id: "vrl-3xqeR2w", tittel: "4C Polynomfunksjoner del 2", kanal: "Matematikk 1T", varighet: "7:29", tema: "Polynomfunksjoner, del 2" },
    { id: "3oWCt9o6F4Q", tittel: "Introduksjon til polynomfunksjoner", kanal: "Leksehjelperne", varighet: "12:48", tema: "Innføring i polynomfunksjoner" },
  ],
  "4D": [
    { id: "u4xTJUhIlrE", tittel: "4D Rasjonale funksjoner", kanal: "Matematikk 1T", varighet: "19:42", tema: "Rasjonale funksjoner" },
    { id: "GSPJxrWmVKs", tittel: "Rasjonale funksjoner", kanal: "Leksehjelperne", varighet: "16:14", tema: "Rasjonale funksjoner og asymptoter" },
    { id: "T3uj2Dp0djc", tittel: "4D Øvelse: Se for deg nullpunkter og asymptoter", kanal: "Matematikk 1T", varighet: "10:23", tema: "Øvelse: nullpunkter og asymptoter" },
  ],
  "4E": [
    { id: "nnBOEbDsxr8", tittel: "4E Potensfunksjoner", kanal: "Matematikk 1T", varighet: "10:43", tema: "Potensfunksjoner" },
    { id: "xedBSJKLA1o", tittel: "Introduksjon til potensfunksjoner", kanal: "Leksehjelperne", varighet: "4:00", tema: "Innføring i potensfunksjoner" },
    { id: "YcUTV1lmlAU", tittel: "4E Øvelse: Koble graf og funksjonsuttrykk", kanal: "Matematikk 1T", varighet: "4:44", tema: "Øvelse: koble graf og uttrykk" },
  ],
  "4F": [
    { id: "cxhJxy6Kil8", tittel: "4F Eksponentialfunksjoner del 1", kanal: "Matematikk 1T", varighet: "8:40", tema: "Eksponentialfunksjoner" },
    { id: "QWsCuGz-38A", tittel: "Eksponentialfunksjoner", kanal: "Leksehjelperne", varighet: "8:52", tema: "Eksponentialfunksjoner og vekstfaktor" },
    { id: "mJR5PqKK7VQ", tittel: "Vekstfaktor og eksponentialfunksjoner", kanal: "Nils Mulder", varighet: "14:17", tema: "Vekstfaktor og eksponentialfunksjoner" },
  ],
  "4G": [
    { id: "lNGyMLBvRMA", tittel: "4G Vekstfart", kanal: "Matematikk 1T", varighet: "5:52", tema: "Vekstfart" },
    { id: "nKTMpvFzTi0", tittel: "Gjennomsnittlig vekstfart", kanal: "Leksehjelperne", varighet: "4:57", tema: "Gjennomsnittlig vekstfart" },
    { id: "fOr61Qmdf0A", tittel: "Matematikk 1T: Gjennomsnittlig vekstfart", kanal: "Håvard Tjøstheim", varighet: "5:55", tema: "Gjennomsnittlig vekstfart, eksempler" },
  ],
  "4H": [
    { id: "QgKXu4-UYy4", tittel: "4H Den deriverte del 1", kanal: "Matematikk 1T", varighet: "6:08", tema: "Den deriverte, del 1" },
    { id: "592LQ2T0Sqk", tittel: "Hva er den deriverte? Enkelt forklart med klare eksempler", kanal: "Leksehjelperne", varighet: "9:46", tema: "Hva den deriverte forteller" },
    { id: "d168-KY7sOM", tittel: "Derivasjonsregler", kanal: "Leksehjelperne", varighet: "7:52", tema: "Derivasjonsreglene" },
  ],
  "5A": [
    { id: "0w-kZMkIalc", tittel: "5A Lineære likningssystemer", kanal: "Matematikk 1T", varighet: "12:46", tema: "Lineære likningssystemer" },
    { id: "cqWAJYMejL8", tittel: "Lineære ligningssystemer", kanal: "Leksehjelperne", varighet: "9:07", tema: "Innsetting og grafisk løsning" },
    { id: "Muic0xxweg0", tittel: "Matematikk 1T: Likningssett del 3: Addisjonsmetoden", kanal: "Håvard Tjøstheim", varighet: "4:01", tema: "Addisjonsmetoden" },
  ],
  "5B": [
    { id: "5tRVlUkNdOA", tittel: "Matematikk 1T Likningssett Del 1", kanal: "Håvard Tjøstheim", varighet: "5:27", tema: "Likningssett, del 1" },
    { id: "2IcwCFclzZw", tittel: "Likninger med to ukjente", kanal: "Leksehjelperne", varighet: "10:32", tema: "Likninger med to ukjente" },
    { id: "x31qmkmhW30", tittel: "Fra tekst til likning", kanal: "Leksehjelperne", varighet: "5:18", tema: "Fra tekst til likning" },
  ],
  "5C": [
    { id: "eSkmwkUAIh4", tittel: "5B Likningssystemer med flere enn to ukjente", kanal: "Matematikk 1T", varighet: "10:37", tema: "Likningssett med tre ukjente" },
    { id: "nNrh1iXaykc", tittel: "S2 - #2-4a - Likningssett med tre ukjente", kanal: "Ørjan B", varighet: "2:58", tema: "Kort eksempel med tre ukjente" },
  ],
  "5D": [
    { id: "rYpEIRjYwOI", tittel: "4.5 - Praktisk bruk av andregradslikninger (1T)", kanal: "Aleksander L. Rasch", varighet: "6:12", tema: "Andregradsmodeller i praksis" },
    { id: "7fOLnBFNf9U", tittel: "8 - Finne funksjon ut fra graf-tegning - 1T Eksamen Høst 2016 , Del 1", kanal: "Aleksander L. Rasch", varighet: "5:49", tema: "Finne funksjonsuttrykket fra en graf" },
    { id: "CDZ8AzM0Yj8", tittel: "andregradsregresjon 1T", kanal: "Bjarte Ursin", varighet: "5:21", tema: "Andregradsregresjon" },
  ],
  "5E": [
    { id: "bHooi9jFf2A", tittel: "5C Ikke-lineære likningssystemer", kanal: "Matematikk 1T", varighet: "6:02", tema: "Ikkelineære likningssett" },
    { id: "AD-feHClghM", tittel: "Matematikk 1T Likningssett av første og andre grad", kanal: "Håvard Tjøstheim", varighet: "4:18", tema: "Likningssett av første og andre grad" },
  ],
  "5F": [
    { id: "kar48E3TxLg", tittel: "5D Lineære ulikheter", kanal: "Matematikk 1T", varighet: "8:10", tema: "Lineære ulikheter" },
    { id: "WvqUOhfhVSY", tittel: "Førstegradsulikheter 1T", kanal: "Torger Nilsen", varighet: "15:19", tema: "Førstegradsulikheter" },
    { id: "xVUzi3WE65s", tittel: "Ulikheter", kanal: "Leksehjelperne", varighet: "7:25", tema: "Ulikheter" },
  ],
  "5G": [
    { id: "zVRpmhsZYdw", tittel: "5E Polynomulikheter", kanal: "Matematikk 1T", varighet: "18:52", tema: "Polynomulikheter" },
    { id: "7eSS4QaFAJ8", tittel: "4.8 - Andregrads ulikheter 1 - Fortegnsskjema (1T)", kanal: "Aleksander L. Rasch", varighet: "10:21", tema: "Andregradsulikheter med fortegnsskjema" },
    { id: "Kr8EeF9vqfI", tittel: "Matematikk 1T Ulikheter av andre grad, alternativ løsning", kanal: "Håvard Tjøstheim", varighet: "5:25", tema: "Andregradsulikheter, løsning med graf" },
  ],
  "5H": [
    { id: "ZsbZLaN3aOc", tittel: "5F Rasjonale ulikheter", kanal: "Matematikk 1T", varighet: "9:50", tema: "Rasjonale ulikheter" },
    { id: "E9PdAMP4Vgw", tittel: "Rasjonale ulikheter", kanal: "Realfagshjelpen", varighet: "6:34", tema: "Rasjonale ulikheter, eksempel" },
  ],
};

export function videoerForForklaring(subId: string): ForklaringVideo[] {
  return FORKLARING_VIDEOER[subId] ?? [];
}
