import type { Oppgave } from "./types";

function o(id: string, niva: 1 | 2 | 3 | 4, tekst: string, hint: string, steg: string[]): Oppgave {
  return { id, tittel: `Oppgave ${id}`, tekst, bilde: null, hint, fasit: null, fasitSteg: steg, starter: "", niva, utenforPosisjon: true };
}

/**
 * Graderte oppgavesett til «Slik gjør du»-boksene (fase 3, desember 2026).
 * Hvert sett går fra nivå 1 (ett steg, for elever som trenger det enkleste) til nivå 4 (prøvenivå).
 * GRADERT_EKSTRA er nye oppgaver. SETT_NIVA gir eksisterende oppgaver i settene et fast nivå.
 * Generert av matteguiden-1t/analyse-jul-2026/graderte-sett/gen_ts.py. Matematikk og Python-utskrift
 * er kontrollert i graderte-sett/sjekk_sett.py.
 */
export const GRADERT_EKSTRA: Record<string, Oppgave[]> = {
  "1B": [
    o(
      "1B-G1", 1,
      "Regn ut uten kalkulator.<br><br><strong>a)</strong> $(-3)^2$<br><br><strong>b)</strong> $-3^2$<br><br><strong>c)</strong> $2^{-1}$<br><br><strong>d)</strong> $7^0$<br><br><strong>e)</strong> Mellom hvilke to hele tall ligger $\\sqrt{30}$?",
      "I $-3^2$ gjelder potensen bare $3$. Negativ eksponent gir en brøk: $2^{-1}=\\dfrac{1}{2}$. Finn kvadrattallene rett under og rett over $30$.",
      [
        "<strong>a)</strong> $(-3)^2=(-3)\\cdot(-3)=9$.<br><strong>Svar:</strong> $9$",
        "<strong>b)</strong> Potensen gjelder bare $3$: $-3^2=-(3\\cdot 3)=-9$.<br><strong>Svar:</strong> $-9$",
        "<strong>c)</strong> $2^{-1}=\\dfrac{1}{2^1}=\\dfrac{1}{2}$.<br><strong>Svar:</strong> $\\dfrac{1}{2}$",
        "<strong>d)</strong> Alle tall unntatt $0$ opphøyd i $0$ er $1$.<br><strong>Svar:</strong> $1$",
        "<strong>e)</strong> Kvadrattallene rundt $30$ er $25$ og $36$. Siden $25\\lt 30\\lt 36$, er $5\\lt\\sqrt{30}\\lt 6$.<br><br><em>Vanlig feil:</em> å regne $-3^2=9$. Uten parentes gjelder potensen bare $3$, og minustegnet kommer etterpå.<br><br><strong>Svar:</strong> mellom $5$ og $6$",
      ],
    ),
    o(
      "1B-G2", 4,
      "Skriv tallene i stigende rekkefølge. Vis nødvendige beregninger. Ingen hjelpemidler er tillatt.<br><br>$\\dfrac{\\pi^2}{4},\\quad 2\\sqrt{6},\\quad -2^2,\\quad \\left(-\\dfrac{1}{2}\\right)^{-2},\\quad 3^{-1},\\quad \\sqrt{20},\\quad 0{,}3$",
      "Negativ eksponent snur brøken: $\\left(\\dfrac{a}{b}\\right)^{-n}=\\left(\\dfrac{b}{a}\\right)^{n}$. Skriv hele tall og $2\\sqrt{6}$ som én rot for å sammenligne med $\\sqrt{20}$. Bruk $\\pi\\approx 3{,}14$.",
      [
        "<strong>Potensene:</strong> $-2^2=-4$, $\\left(-\\dfrac{1}{2}\\right)^{-2}=(-2)^2=4$ og $3^{-1}=\\dfrac{1}{3}$.",
        "<strong>Røttene:</strong> $2\\sqrt{6}=\\sqrt{4\\cdot 6}=\\sqrt{24}$ og $4=\\sqrt{16}$. Da er $\\sqrt{16}\\lt\\sqrt{20}\\lt\\sqrt{24}$, altså $4\\lt\\sqrt{20}\\lt 2\\sqrt{6}$.",
        "<strong>Overslag med $\\pi$:</strong> $\\pi^2\\approx 3{,}14^2\\approx 9{,}9$, så $\\dfrac{\\pi^2}{4}\\approx 2{,}5$. Tallet ligger mellom $1$ og $4$.",
        "<strong>De små tallene:</strong> $\\dfrac{1}{3}=0{,}333\\ldots$, så $0{,}3\\lt\\dfrac{1}{3}$. Det eneste negative tallet er $-4$.",
        "Rekkefølgen blir $-4,\\ 0{,}3,\\ \\dfrac{1}{3},\\ \\approx 2{,}5,\\ 4,\\ \\sqrt{20},\\ \\sqrt{24}$. Svaret skrives med tallene slik de sto i oppgaven.<br><br><em>Vanlig feil:</em> å tro at $\\left(-\\dfrac{1}{2}\\right)^{-2}$ er negativ. Den negative eksponenten snur brøken, og partallseksponenten gjør svaret positivt.<br><br><strong>Svar:</strong> $-2^2\\lt 0{,}3\\lt 3^{-1}\\lt\\dfrac{\\pi^2}{4}\\lt\\left(-\\dfrac{1}{2}\\right)^{-2}\\lt\\sqrt{20}\\lt 2\\sqrt{6}$",
      ],
    ),
  ],
  "2B": [
    o(
      "2B-G1", 1,
      "Finn tallene $m$ og $n$ slik at venstre og høyre side er like for alle $x$.<br><br><strong>a)</strong> $3x+5=mx+n$<br><br><strong>b)</strong> $7-2x=mx+n$<br><br><strong>c)</strong> $2(x-4)=mx+n$<br><br><strong>d)</strong> $(x+1)^2-x^2=mx+n$",
      "$m$ er tallet foran $x$, og $n$ er tallet uten $x$. Regn ut parentesene og ordne leddene først.",
      [
        "<strong>a)</strong> Tallet foran $x$ er $3$, og tallet uten $x$ er $5$.<br><strong>Svar:</strong> $m=3$ og $n=5$",
        "<strong>b)</strong> Vi ordner leddene: $7-2x=-2x+7$.<br><strong>Svar:</strong> $m=-2$ og $n=7$",
        "<strong>c)</strong> $2(x-4)=2x-8$.<br><strong>Svar:</strong> $m=2$ og $n=-8$",
        "<strong>d)</strong> $(x+1)^2-x^2=x^2+2x+1-x^2=2x+1$.<br><br><em>Vanlig feil:</em> i b) å svare $m=7$ fordi $7$ står først. Ordne leddene slik at $x$-leddet kommer først, og ta med fortegnet.<br><br><strong>Svar:</strong> $m=2$ og $n=1$",
      ],
    ),
    o(
      "2B-G2", 3,
      "Bestem tallene $m$ og $n$ slik at likningen gjelder for alle $x$.<br><br><strong>a)</strong> $(x+m)^2=x^2+6x+n$<br><br><strong>b)</strong> $(x+m)^2+n=x^2-8x+20$<br><br><strong>c)</strong> $m(x+2)^2+n=3x^2+12x+5$",
      "Regn ut venstre side. Sammenlign først tallet foran $x^2$ (hvis det er en bokstav der), så tallet foran $x$, og til slutt konstantleddet.",
      [
        "<strong>a)</strong> $(x+m)^2=x^2+2mx+m^2$. Tallet foran $x$ gir $2m=6$, så $m=3$. Konstantleddet gir $n=m^2=9$.<br><strong>Svar:</strong> $m=3$ og $n=9$",
        "<strong>b)</strong> $(x+m)^2+n=x^2+2mx+m^2+n$. Tallet foran $x$ gir $2m=-8$, så $m=-4$. Konstantleddet gir $m^2+n=20$, altså $16+n=20$ og $n=4$.<br><strong>Svar:</strong> $m=-4$ og $n=4$",
        "<strong>c)</strong> $m(x+2)^2+n=m(x^2+4x+4)+n=mx^2+4mx+4m+n$. Tallet foran $x^2$ gir $m=3$. Da er $4m=12$, som stemmer. Konstantleddet gir $4m+n=5$, altså $12+n=5$ og $n=-7$. Kontroll med $x=0$: $3\\cdot 4-7=5$.<br><br><em>Vanlig feil:</em> i b) å sette $n=20$ med en gang. Konstantleddet på venstre side er $m^2+n$, ikke bare $n$.<br><br><strong>Svar:</strong> $m=3$ og $n=-7$",
      ],
    ),
    o(
      "2B-G3", 4,
      "Bestem tallene $m$ og $n$ slik at $(x+3)^2-(x-1)(x+m)=2x+n$ for alle verdier av $x$.",
      "Regn ut hvert produkt for seg, og sett parentes rundt $(x-1)(x+m)$ før du trekker fra. Sammenlign så tallet foran $x$ og konstantleddet.",
      [
        "$(x+3)^2=x^2+6x+9$",
        "$(x-1)(x+m)=x^2+mx-x-m=x^2+(m-1)x-m$",
        "Vi trekker fra hele produktet: $x^2+6x+9-\\left(x^2+(m-1)x-m\\right)=x^2+6x+9-x^2-(m-1)x+m=(7-m)x+9+m$",
        "Sammenlign med $2x+n$: Tallet foran $x$ gir $7-m=2$, så $m=5$. Konstantleddet gir $n=9+m=14$.",
        "Kontroll med $x=1$: Venstre side er $16-0\\cdot 6=16$, og høyre side er $2+14=16$.<br><br><em>Vanlig feil:</em> å glemme at $-(-m)=+m$ når parentesen fjernes. Da blir konstantleddet $9-m$ og $n$ feil.<br><br><strong>Svar:</strong> $m=5$ og $n=14$",
      ],
    ),
  ],
  "2F": [
    o(
      "2F-G1", 2,
      "Femkanttallene er $1, 5, 12, 22, \\ldots$ Figur $n$ kan deles i et kvadrat med $n\\cdot n$ prikker og et trekanttall med $n-1$ rader. Derfor er $P_n=n^2+T_{n-1}$, der $T_k=\\dfrac{k(k+1)}{2}$.<br><br><strong>a)</strong> Kontroller at formelen gir $P_3=12$ og $P_4=22$.<br><br><strong>b)</strong> Finn $P_5$ og $P_6$.<br><br><strong>c)</strong> Vis at $P_n=\\dfrac{n(3n-1)}{2}$.<br><br><strong>d)</strong> Finn $P_{10}$.",
      "$T_{n-1}$ får du ved å bytte hver $k$ med $(n-1)$ i formelen for $T_k$. Da blir $k+1$ til $n$.",
      [
        "<strong>a)</strong> $P_3=3^2+T_2=9+3=12$ og $P_4=4^2+T_3=16+6=22$.<br><strong>Svar:</strong> formelen stemmer",
        "<strong>b)</strong> $P_5=25+T_4=25+10=35$ og $P_6=36+T_5=36+15=51$.<br><strong>Svar:</strong> $P_5=35$ og $P_6=51$",
        "<strong>c)</strong> $T_{n-1}=\\dfrac{(n-1)n}{2}$. Da er $P_n=n^2+\\dfrac{n(n-1)}{2}=\\dfrac{2n^2+n^2-n}{2}=\\dfrac{3n^2-n}{2}=\\dfrac{n(3n-1)}{2}$.<br><strong>Svar:</strong> vist",
        "<strong>d)</strong> $P_{10}=\\dfrac{10\\cdot 29}{2}=145$.<br><br><em>Vanlig feil:</em> å skrive $T_{n-1}=\\dfrac{(n-1)(n+1)}{2}$. Når $k=n-1$, blir $k+1=n$, ikke $n+1$.<br><br><strong>Svar:</strong> $P_{10}=145$",
      ],
    ),
    o(
      "2F-G2", 4,
      "Figur $n$ består av trekanttallet $T_n=\\dfrac{n(n+1)}{2}$ og i tillegg to søyler med $n$ prikker hver. La $H_n$ være antall prikker i figur $n$.<br><br><strong>a)</strong> Finn $H_1$, $H_2$, $H_3$ og $H_4$.<br><br><strong>b)</strong> Vis at $H_n=\\dfrac{n(n+5)}{2}$.<br><br><strong>c)</strong> Vis at $H_n+H_{n+3}=(n+2)(n+6)$.<br><br><strong>d)</strong> Hvilken figur har $75$ prikker?",
      "$H_n=T_n+2n$. I c) bytter du hver $n$ med $(n+3)$ i formelen fra b).",
      [
        "<strong>a)</strong> $H_1=1+2=3$, $H_2=3+4=7$, $H_3=6+6=12$ og $H_4=10+8=18$.<br><strong>Svar:</strong> $3$, $7$, $12$ og $18$",
        "<strong>b)</strong> $H_n=\\dfrac{n(n+1)}{2}+2n=\\dfrac{n^2+n+4n}{2}=\\dfrac{n^2+5n}{2}=\\dfrac{n(n+5)}{2}$. Kontroll: $H_4=\\dfrac{4\\cdot 9}{2}=18$.<br><strong>Svar:</strong> vist",
        "<strong>c)</strong> $H_{n+3}=\\dfrac{(n+3)(n+8)}{2}=\\dfrac{n^2+11n+24}{2}$. Da er $H_n+H_{n+3}=\\dfrac{n^2+5n+n^2+11n+24}{2}=\\dfrac{2n^2+16n+24}{2}=n^2+8n+12$. Høyre side er $(n+2)(n+6)=n^2+8n+12$. Kontroll med $n=1$: $3+18=21=3\\cdot 7$.<br><strong>Svar:</strong> vist",
        "<strong>d)</strong> $\\dfrac{n(n+5)}{2}=75$ gir $n^2+5n-150=0$. $n=\\dfrac{-5\\pm\\sqrt{25+600}}{2}=\\dfrac{-5\\pm 25}{2}$, så $n=10$ eller $n=-15$. Figurnummeret er positivt.<br><br><em>Vanlig feil:</em> i c) å skrive $H_{n+3}=\\dfrac{(n+3)(n+5)}{2}$. Hver $n$ skal byttes, så $n+5$ blir $(n+3)+5=n+8$.<br><br><strong>Svar:</strong> figur $10$",
      ],
    ),
    o(
      "2F-G3", 1,
      "<strong>Python.</strong> Les programmene uten datamaskin.<br><br><strong>a)</strong> Hva skriver programmet ut?<pre class=\"prog-code\"><code>x = 2<br>x = x + 3<br>x = 2*x<br>print(x)</code></pre><br><br><strong>b)</strong> Hva skriver programmet ut?<pre class=\"prog-code\"><code>n = 1<br>while n &lt; 4:<br>    print(n)<br>    n = n + 1</code></pre><br><br><strong>c)</strong> Hvilken verdi har <code>n</code> når programmet i b) er ferdig?",
      "Gå linje for linje og skriv ned den nye verdien hver gang en variabel endres. I b) tester du <code>n &lt; 4</code> før hver runde.",
      [
        "<strong>a)</strong> <code>x</code> blir først $2$, så $2+3=5$ og til slutt $2\\cdot 5=10$.<br><strong>Svar:</strong> <code>10</code>",
        "<strong>b)</strong> <code>n</code> er $1$, $2$ og $3$ når testen er sann, og hver av dem skrives ut før <code>n</code> økes.<br><strong>Svar:</strong> <code>1</code>, <code>2</code> og <code>3</code> på hver sin linje",
        "<strong>c)</strong> Etter tredje runde er <code>n</code> lik $4$. Da er <code>n &lt; 4</code> usann, og løkka stopper.<br><br><em>Vanlig feil:</em> å tro at $4$ også skrives ut. Testen kommer før utskriften, og $4\\lt 4$ er usant.<br><br><strong>Svar:</strong> $4$",
      ],
    ),
    o(
      "2F-G4", 4,
      "<strong>Python.</strong> Les programmet uten datamaskin. <code>k % 2</code> er resten når <code>k</code> deles på $2$.<br><br><pre class=\"prog-code\"><code>s = 0<br>k = 1<br>while k &lt;= 9:<br>    if k % 2 == 1:<br>        s = s + k<br>    k = k + 1<br>print(k, s)</code></pre><br><br><strong>a)</strong> Lag en sporingstabell som viser <code>k</code>, om <code>k % 2 == 1</code> er sann, og <code>s</code> for de fire første rundene.<br><br><strong>b)</strong> Hva skriver programmet ut?<br><br><strong>c)</strong> Forklar med ord hva programmet regner ut.<br><br><strong>d)</strong> Hvilke to linjer må endres for at programmet skal legge sammen partallene fra $2$ til $10$? Hva skrives da ut?",
      "<code>k % 2 == 1</code> er sann når <code>k</code> er et oddetall. Linja <code>k = k + 1</code> har mindre innrykk enn <code>s = s + k</code>, så den kjøres i hver runde.",
      [
        "<strong>a)</strong> Runde 1: $k=1$, sann, $s=1$. Runde 2: $k=2$, usann, $s=1$. Runde 3: $k=3$, sann, $s=4$. Runde 4: $k=4$, usann, $s=4$.<br><strong>Svar:</strong> tabellen over",
        "<strong>b)</strong> Oddetallene $1, 3, 5, 7, 9$ legges til, så $s=25$. Etter siste runde er $k=10$, og da er <code>k &lt;= 9</code> usann.<br><strong>Svar:</strong> <code>10 25</code>",
        "<strong>c)</strong> Programmet legger sammen alle oddetallene fra $1$ til $9$.<br><strong>Svar:</strong> summen av oddetallene fra $1$ til $9$",
        "<strong>d)</strong> Løkka må gå til $10$: <code>while k &lt;= 10:</code>. Testen må velge partall: <code>if k % 2 == 0:</code>. Da blir $s=2+4+6+8+10=30$, og <code>k</code> er $11$ til slutt.<br><br><em>Vanlig feil:</em> å legge <code>k = k + 1</code> inni <code>if</code>-blokken i tankene. Da ville <code>k</code> stoppet på $2$, og løkka aldri blitt ferdig.<br><br><strong>Svar:</strong> <code>while k &lt;= 10:</code> og <code>if k % 2 == 0:</code>. Programmet skriver ut <code>11 30</code>.",
      ],
    ),
    o(
      "2F-G5", 1,
      "<strong>Python.</strong> Programmet skal skrive ut <code>12</code>. Linjene er stokket:<br><br><pre class=\"prog-code\"><code>print(x)<br>x = 2*x<br>x = 5<br>x = x + 1</code></pre><br><br><strong>a)</strong> Skriv linjene i riktig rekkefølge.<br><br><strong>b)</strong> Hva skrives ut hvis de to linjene i midten av programmet ditt bytter plass?<br><br><strong>c)</strong> Hvorfor må <code>x = 5</code> stå først?",
      "Regn baklengs: $12=2\\cdot 6$ og $6=5+1$.",
      [
        "<strong>a)</strong> Først $x=5$, så $5+1=6$ og så $2\\cdot 6=12$:<pre class=\"prog-code\"><code>x = 5<br>x = x + 1<br>x = 2*x<br>print(x)</code></pre><br><strong>Svar:</strong> programmet over",
        "<strong>b)</strong> Da blir <code>x</code> først $2\\cdot 5=10$ og så $10+1=11$.<br><strong>Svar:</strong> <code>11</code>",
        "<strong>c)</strong> De andre linjene bruker <code>x</code>. Har <code>x</code> ikke fått en verdi ennå, gir Python feilmelding.<br><br><em>Vanlig feil:</em> å sette <code>print(x)</code> først fordi den står først i lista. Utskriften skal komme når svaret er regnet ut.<br><br><strong>Svar:</strong> <code>x</code> må ha en verdi før den brukes.",
      ],
    ),
    o(
      "2F-G6", 3,
      "<strong>Python.</strong> Programmet skal skrive ut alle tallene fra $1$ til $20$ som er delelige med $3$, og til slutt hvor mange slike tall det er. <code>n % 3</code> er resten når <code>n</code> deles på $3$. Linjene er stokket, og innrykkene er fjernet:<br><br><pre class=\"prog-code\"><code>n = n + 1<br>print(\"Antall:\", antall)<br>if n % 3 == 0:<br>antall = 0<br>print(n)<br>while n &lt;= 20:<br>n = 1<br>antall = antall + 1</code></pre><br><br><strong>a)</strong> Skriv programmet med linjene i riktig rekkefølge og med riktige innrykk.<br><br><strong>b)</strong> Hva skriver den siste linja i programmet ut?<br><br><strong>c)</strong> Hva skjer hvis <code>n = n + 1</code> får samme innrykk som <code>print(n)</code>?",
      "Startverdier står før løkka. Det som bare skal skje for tall som er delelige med $3$, står under <code>if</code> med ekstra innrykk. Telleren <code>n</code> skal økes i hver runde.",
      [
        "<strong>a)</strong> <pre class=\"prog-code\"><code>antall = 0<br>n = 1<br>while n &lt;= 20:<br>    if n % 3 == 0:<br>        print(n)<br>        antall = antall + 1<br>    n = n + 1<br>print(\"Antall:\", antall)</code></pre>Linjene <code>antall = 0</code> og <code>n = 1</code> kan bytte plass.<br><strong>Svar:</strong> programmet over",
        "<strong>b)</strong> Tallene $3, 6, 9, 12, 15, 18$ skrives ut, så <code>antall</code> blir $6$.<br><strong>Svar:</strong> <code>Antall: 6</code>",
        "<strong>c)</strong> Da økes <code>n</code> bare når <code>n</code> er delelig med $3$. Med $n=1$ er testen usann, <code>n</code> blir aldri endret, og løkka går for alltid.<br><br><em>Vanlig feil:</em> å gi <code>print(\"Antall:\", antall)</code> innrykk. Da skrives antallet ut i hver runde i stedet for én gang til slutt.<br><br><strong>Svar:</strong> Løkka stopper aldri.",
      ],
    ),
    o(
      "2F-G7", 4,
      "<strong>Python.</strong> Programmet skal skrive ut de fem første trekanttallene slik: <code>1 : 1</code>, <code>2 : 3</code>, <code>3 : 6</code> og så videre, én linje for hvert tall. <code>//</code> er heltallsdivisjon, så <code>12//2</code> gir <code>6</code>. Linjene er stokket, og innrykkene er fjernet:<br><br><pre class=\"prog-code\"><code>n = n + 1<br>T = n*(n + 1)//2<br>n = 1<br>print(n, \":\", T)<br>while n &lt;= 5:</code></pre><br><br><strong>a)</strong> Skriv programmet med linjene i riktig rekkefølge og med riktige innrykk.<br><br><strong>b)</strong> Hva står på den siste linja programmet skriver ut?<br><br><strong>c)</strong> Hvilken linje må endres for at programmet skal skrive ut femkanttallene $P_n=\\dfrac{n(3n-1)}{2}$ i stedet? Hva står da på den siste linja?",
      "Trekanttallet må regnes ut før det skrives ut, og <code>n</code> må økes etter utskriften. Ellers står feil nummer foran tallet.",
      [
        "<strong>a)</strong> <pre class=\"prog-code\"><code>n = 1<br>while n &lt;= 5:<br>    T = n*(n + 1)//2<br>    print(n, \":\", T)<br>    n = n + 1</code></pre><br><strong>Svar:</strong> programmet over",
        "<strong>b)</strong> Siste runde har $n=5$, og $T_5=\\dfrac{5\\cdot 6}{2}=15$.<br><strong>Svar:</strong> <code>5 : 15</code>",
        "<strong>c)</strong> Linja <code>T = n*(n + 1)//2</code> byttes med <code>T = n*(3*n - 1)//2</code>. For $n=5$ blir $\\dfrac{5\\cdot 14}{2}=35$.<br><br><em>Vanlig feil:</em> å sette <code>n = n + 1</code> før <code>print</code>. Da står nummeret ett for høyt, for eksempel <code>2 : 1</code>.<br><br><strong>Svar:</strong> <code>T = n*(3*n - 1)//2</code>, og siste linje blir <code>5 : 35</code>.",
      ],
    ),
  ],
  "3B": [
    o(
      "3B-G1", 1,
      "Svar eksakt, uttrykt med $\\pi$.<br><br><strong>a)</strong> En sirkel har radius $r=4$ cm. Finn omkretsen.<br><br><strong>b)</strong> Finn arealet av sirkelen i a).<br><br><strong>c)</strong> En annen sirkel har diameter $10$ cm. Finn arealet.",
      "Omkrets: $O=2\\pi r$. Areal: $A=\\pi r^2$. Radien er halvparten av diameteren.",
      [
        "<strong>a)</strong> $O=2\\pi\\cdot 4=8\\pi$<br><strong>Svar:</strong> $8\\pi$ cm",
        "<strong>b)</strong> $A=\\pi\\cdot 4^2=16\\pi$<br><strong>Svar:</strong> $16\\pi\\ \\text{cm}^2$",
        "<strong>c)</strong> Radien er $r=\\dfrac{10}{2}=5$ cm, så $A=\\pi\\cdot 5^2=25\\pi$.<br><br><em>Vanlig feil:</em> i c) å bruke $10$ som radius og få $100\\pi$. Formelen bruker radien, ikke diameteren.<br><br><strong>Svar:</strong> $25\\pi\\ \\text{cm}^2$",
      ],
    ),
    o(
      "3B-G2", 3,
      "<strong>a)</strong> En pizza har diameter $30$ cm. Hvor stor diameter må en pizza ha for å få dobbelt så stort areal? Gi svaret eksakt og avrundet til én desimal.<br><br><strong>b)</strong> Radien i en sirkel øker med $20\\ \\%$. Hvor mange prosent øker arealet?<br><br><strong>c)</strong> Arealet av en sirkel blir $9$ ganger så stort. Hvor mange ganger så stor blir omkretsen?",
      "Hvis radien ganges med $k$, ganges arealet med $k^2$ og omkretsen med $k$.",
      [
        "<strong>a)</strong> Arealet skal ganges med $2$, så diameteren må ganges med $k$ der $k^2=2$, altså $k=\\sqrt{2}$. Ny diameter: $30\\sqrt{2}\\approx 42{,}4$ cm. Kontroll: $\\pi\\cdot 15^2=225\\pi$ og $\\pi\\cdot(15\\sqrt{2})^2=450\\pi$.<br><strong>Svar:</strong> $30\\sqrt{2}\\approx 42{,}4$ cm",
        "<strong>b)</strong> Radien ganges med $1{,}2$, så arealet ganges med $1{,}2^2=1{,}44$. Det er en økning på $44\\ \\%$.<br><strong>Svar:</strong> $44\\ \\%$",
        "<strong>c)</strong> $k^2=9$ gir $k=3$. Omkretsen ganges med $k$.<br><br><em>Vanlig feil:</em> i a) å doble diameteren. Da blir arealet $2^2=4$ ganger så stort.<br><br><strong>Svar:</strong> $3$ ganger så stor",
      ],
    ),
    o(
      "3B-G3", 4,
      "En sirkel har omkrets $8\\pi$ cm.<br><br><strong>a)</strong> Finn radien og arealet.<br><br><strong>b)</strong> En ny sirkel har samme sentrum og $4$ ganger så stort areal. Finn radien og omkretsen til den nye sirkelen.<br><br><strong>c)</strong> Finn arealet av ringen mellom de to sirklene. Gi svaret eksakt og avrundet til én desimal.<br><br><strong>d)</strong> En tredje sirkel skal ha like stort areal som ringen. Finn radien eksakt og avrundet til én desimal.",
      "Bruk $2\\pi r=8\\pi$ for å finne $r$. Ringen er den store sirkelen minus den lille. I d) løser du $\\pi R^2=$ ringarealet.",
      [
        "<strong>a)</strong> $2\\pi r=8\\pi$ gir $r=4$. Da er $A=\\pi\\cdot 4^2=16\\pi$.<br><strong>Svar:</strong> $r=4$ cm og $A=16\\pi\\ \\text{cm}^2$",
        "<strong>b)</strong> Fire ganger så stort areal gir dobbel radius, siden $2^2=4$. Ny radius er $8$ cm, og omkretsen er $2\\pi\\cdot 8=16\\pi$.<br><strong>Svar:</strong> $8$ cm og $16\\pi$ cm",
        "<strong>c)</strong> $\\pi\\cdot 8^2-\\pi\\cdot 4^2=64\\pi-16\\pi=48\\pi\\approx 150{,}8$<br><strong>Svar:</strong> $48\\pi\\approx 150{,}8\\ \\text{cm}^2$",
        "<strong>d)</strong> $\\pi R^2=48\\pi$ gir $R^2=48$, så $R=\\sqrt{48}=\\sqrt{16\\cdot 3}=4\\sqrt{3}\\approx 6{,}9$.<br><br><em>Vanlig feil:</em> i b) å gange radien med $4$. Arealet følger kvadratet av radien, så radien skal bare dobles.<br><br><strong>Svar:</strong> $R=4\\sqrt{3}\\approx 6{,}9$ cm",
      ],
    ),
    o(
      "3B-G4", 1,
      "Regn ut. Ta med enhet i svaret.<br><br><strong>a)</strong> $s=v\\cdot t$. Finn $s$ når $v=4$ m/s og $t=15$ s.<br><br><strong>b)</strong> $A=\\dfrac{g\\cdot h}{2}$. Finn $A$ når $g=6$ cm og $h=5$ cm.<br><br><strong>c)</strong> $P=k\\cdot x$ med $k=36{,}50$ kr/kg. Finn $P$ når $x=4$ kg.<br><br><strong>d)</strong> $s=v\\cdot t$. Finn $t$ når $s=90$ m og $v=15$ m/s.",
      "Sett inn tallene i formelen. I d) deler du begge sider på $v$ først: $t=\\dfrac{s}{v}$.",
      [
        "<strong>a)</strong> $s=4\\cdot 15=60$<br><strong>Svar:</strong> $60$ m",
        "<strong>b)</strong> $A=\\dfrac{6\\cdot 5}{2}=15$<br><strong>Svar:</strong> $15\\ \\text{cm}^2$",
        "<strong>c)</strong> $P=36{,}50\\cdot 4=146$<br><strong>Svar:</strong> $146$ kr",
        "<strong>d)</strong> $t=\\dfrac{s}{v}=\\dfrac{90}{15}=6$<br><br><em>Vanlig feil:</em> i d) å gange $90\\cdot 15$. Når vi skal finne $t$, deler vi på $v$.<br><br><strong>Svar:</strong> $6$ s",
      ],
    ),
    o(
      "3B-G5", 4,
      "Bremselengden $b$ (i meter) for en bil er proporsjonal med kvadratet av farten $v$ (i km/h): $b=k\\cdot v^2$. Ved farten $50$ km/h er bremselengden $25$ m.<br><br><strong>a)</strong> Finn konstanten $k$.<br><br><strong>b)</strong> Finn bremselengden ved $80$ km/h.<br><br><strong>c)</strong> Ved hvilken fart er bremselengden $100$ m?<br><br><strong>d)</strong> Hvor mange ganger så lang blir bremselengden når farten dobles? Begrunn svaret uten å bruke tall for $v$.",
      "Sett inn $v=50$ og $b=25$ og løs for $k$. I d) bytter du $v$ med $2v$ i formelen.",
      [
        "<strong>a)</strong> $25=k\\cdot 50^2=2500k$ gir $k=\\dfrac{25}{2500}=0{,}01$.<br><strong>Svar:</strong> $k=0{,}01$",
        "<strong>b)</strong> $b=0{,}01\\cdot 80^2=0{,}01\\cdot 6400=64$<br><strong>Svar:</strong> $64$ m",
        "<strong>c)</strong> $0{,}01v^2=100$ gir $v^2=10\\,000$, så $v=100$ (farten er positiv).<br><strong>Svar:</strong> $100$ km/h",
        "<strong>d)</strong> Med farten $2v$ blir $b=k(2v)^2=4kv^2$. Det er $4$ ganger den opprinnelige bremselengden.<br><br><em>Vanlig feil:</em> å svare «dobbelt så lang». Farten er kvadrert, så faktoren $2$ blir $2^2=4$.<br><br><strong>Svar:</strong> $4$ ganger så lang",
      ],
    ),
  ],
  "3C": [
    o(
      "3C-G1", 2,
      "<strong>Python.</strong> Les programmet uten datamaskin.<br><br><pre class=\"prog-code\"><code>from math import sqrt<br>x = float(input(\"x = \"))<br>if x &gt;= 0:<br>    print(\"Kvadratroten er\", sqrt(x))<br>else:<br>    print(\"Ikke definert\")</code></pre><br><br><strong>a)</strong> Hva skrives ut når brukeren skriver inn $9$?<br><br><strong>b)</strong> Hva skrives ut når brukeren skriver inn $-4$?<br><br><strong>c)</strong> Hva skrives ut når brukeren skriver inn $0$?<br><br><strong>d)</strong> Hva skrives ut for $x=0$ hvis <code>&gt;=</code> byttes med <code>&gt;</code>? Er det riktig matematisk?",
      "Bare én av blokkene kjøres. <code>float</code> gjør tallet til et desimaltall, så <code>sqrt(9)</code> skrives som <code>3.0</code>.",
      [
        "<strong>a)</strong> $9\\ge 0$ er sant, og $\\sqrt{9}=3$.<br><strong>Svar:</strong> <code>Kvadratroten er 3.0</code>",
        "<strong>b)</strong> $-4\\ge 0$ er usant, så <code>else</code>-blokken kjøres.<br><strong>Svar:</strong> <code>Ikke definert</code>",
        "<strong>c)</strong> $0\\ge 0$ er sant, og $\\sqrt{0}=0$.<br><strong>Svar:</strong> <code>Kvadratroten er 0.0</code>",
        "<strong>d)</strong> Da er $0\\gt 0$ usant, og programmet skriver <code>Ikke definert</code>. Det er feil, fordi $\\sqrt{0}=0$ er definert.<br><br><em>Vanlig feil:</em> å tro at både <code>if</code>- og <code>else</code>-blokken kjøres. Python kjører bare den ene.<br><br><strong>Svar:</strong> <code>Ikke definert</code>, som er matematisk feil.",
      ],
    ),
    o(
      "3C-G2", 4,
      "<strong>Python.</strong> Programmet skal løse likningen $ax^2+c=0$.<br><br><pre class=\"prog-code\"><code>from math import sqrt<br>a = float(input(\"a = \"))<br>c = float(input(\"c = \"))<br>x = sqrt(-c/a)<br>print(\"x =\", x, \"og x =\", -x)</code></pre><br><br><strong>a)</strong> Hva skriver programmet ut når $a=2$ og $c=-18$?<br><br><strong>b)</strong> Forklar hvorfor programmet bruker <code>sqrt(-c/a)</code>.<br><br><strong>c)</strong> Programmet gir feilmelding når $a=2$ og $c=8$. Forklar hvorfor.<br><br><strong>d)</strong> Endre programmet med <code>if</code> og <code>else</code> slik at det skriver «Ingen løsning» når likningen ikke har løsning.",
      "Løs $ax^2+c=0$ for $x^2$ først. Kvadratroten av et negativt tall er ikke definert.",
      [
        "<strong>a)</strong> $-\\dfrac{c}{a}=\\dfrac{18}{2}=9$ og $\\sqrt{9}=3$.<br><strong>Svar:</strong> <code>x = 3.0 og x = -3.0</code>",
        "<strong>b)</strong> $ax^2+c=0$ gir $ax^2=-c$ og $x^2=-\\dfrac{c}{a}$. Da er $x=\\pm\\sqrt{-\\dfrac{c}{a}}$. Programmet skriver ut både $x$ og $-x$.<br><strong>Svar:</strong> fordi $x^2=-\\dfrac{c}{a}$",
        "<strong>c)</strong> $-\\dfrac{c}{a}=-\\dfrac{8}{2}=-4$. Kvadratroten av et negativt tall er ikke definert, og likningen $2x^2=-8$ har ingen løsning.<br><strong>Svar:</strong> <code>sqrt</code> av et negativt tall gir feilmelding.",
        "<strong>d)</strong> <pre class=\"prog-code\"><code>from math import sqrt<br>a = float(input(\"a = \"))<br>c = float(input(\"c = \"))<br>if -c/a &gt;= 0:<br>    x = sqrt(-c/a)<br>    print(\"x =\", x, \"og x =\", -x)<br>else:<br>    print(\"Ingen løsning\")</code></pre><br><br><em>Vanlig feil:</em> å teste <code>c &gt;= 0</code>. Det som må være positivt eller null, er $-\\dfrac{c}{a}$, og det avhenger også av fortegnet til $a$.<br><br><strong>Svar:</strong> programmet over",
      ],
    ),
    o(
      "3C-G3", 1,
      "Skriv arealet som ett uttrykk uten parenteser.<br><br><strong>a)</strong> Et rektangel har sidene $x$ og $x+3$.<br><br><strong>b)</strong> Et kvadrat har side $2x$.<br><br><strong>c)</strong> En figur består av et rektangel med sidene $5$ og $x$ og et kvadrat med side $x$.<br><br><strong>d)</strong> Finn arealet av figuren i c) når $x=4$.",
      "Areal av rektangel: lengde ganger bredde. Areal av sammensatt figur: legg sammen delene.",
      [
        "<strong>a)</strong> $x(x+3)=x^2+3x$<br><strong>Svar:</strong> $x^2+3x$",
        "<strong>b)</strong> $(2x)^2=2x\\cdot 2x=4x^2$<br><strong>Svar:</strong> $4x^2$",
        "<strong>c)</strong> $5\\cdot x+x\\cdot x=5x+x^2$<br><strong>Svar:</strong> $x^2+5x$",
        "<strong>d)</strong> $4^2+5\\cdot 4=16+20=36$<br><br><em>Vanlig feil:</em> i b) å skrive $(2x)^2=2x^2$. Både $2$ og $x$ skal kvadreres.<br><br><strong>Svar:</strong> $36$",
      ],
    ),
    o(
      "3C-G4", 4,
      "En rektangulær plen er $20$ m lang og $12$ m bred. Det skal lages to rette stier med samme bredde $x$ meter gjennom plenen, én på langs og én på tvers.<br><br><figure class=\"fm-figur\" id=\"fig-3C-G4\"><svg class=\"fm-svg\" viewBox=\"0 0 480 300\" role=\"img\" aria-labelledby=\"t-fig-3C-G4 d-fig-3C-G4\" style=\"max-width:100%;height:auto\"><title id=\"t-fig-3C-G4\">Plen med to stier</title><desc id=\"d-fig-3C-G4\">Et rektangel som er 20 meter langt og 12 meter bredt. En sti med bredde x går på langs gjennom plenen, og en sti med bredde x går på tvers. Stiene krysser hverandre.</desc><g font-family=\"KaTeX_Main, 'Latin Modern Math', 'STIX Two Math', 'Times New Roman', serif\" font-size=\"18\" fill=\"var(--fig-ink,#222)\"><rect x=\"60\" y=\"40\" width=\"360\" height=\"216\" fill=\"#2e9e5b\" fill-opacity=\"0.22\" stroke=\"var(--fig-ink,#222)\" stroke-width=\"2\"/><rect x=\"222\" y=\"40\" width=\"36\" height=\"216\" fill=\"var(--fig-guide,#888)\" fill-opacity=\"0.35\"/><rect x=\"60\" y=\"130\" width=\"360\" height=\"36\" fill=\"var(--fig-guide,#888)\" fill-opacity=\"0.35\"/><text x=\"240.0\" y=\"284\" text-anchor=\"middle\">20 m</text><text x=\"50\" y=\"154.0\" text-anchor=\"end\">12 m</text><text x=\"240\" y=\"30\" text-anchor=\"middle\"><tspan font-style=\"italic\">x</tspan></text><text x=\"430\" y=\"154\"><tspan font-style=\"italic\">x</tspan></text></g></svg><figcaption>Plenen er $20$ m lang og $12$ m bred. Begge stiene har bredde $x$.</figcaption></figure><br><br><strong>a)</strong> Vis at arealet av stiene er $A(x)=32x-x^2$.<br><br><strong>b)</strong> Stiene skal til sammen ha areal $60\\ \\text{m}^2$. Finn bredden $x$. Begrunn hvorfor du forkaster én løsning.<br><br><strong>c)</strong> Hvor mange prosent av plenen er igjen når stiene er laget?",
      "Legg sammen de to stiene, og trekk fra kvadratet der de krysser hverandre. Det er telt med to ganger.",
      [
        "<strong>a)</strong> Stien på langs har areal $20x$, og stien på tvers har areal $12x$. Kvadratet der de krysser, har areal $x^2$ og er telt med to ganger. Da er $A(x)=20x+12x-x^2=32x-x^2$.<br><strong>Svar:</strong> vist",
        "<strong>b)</strong> $32x-x^2=60$ gir $x^2-32x+60=0$. $x=\\dfrac{32\\pm\\sqrt{1024-240}}{2}=\\dfrac{32\\pm 28}{2}$, så $x=2$ eller $x=30$. Stien kan ikke være bredere enn plenen, som er $12$ m bred, så $x=30$ forkastes.<br><strong>Svar:</strong> $x=2$ m",
        "<strong>c)</strong> Plenen har areal $20\\cdot 12=240\\ \\text{m}^2$. Igjen er $240-60=180\\ \\text{m}^2$, og $\\dfrac{180}{240}=0{,}75$.<br><br><em>Vanlig feil:</em> i a) å svare $32x$. Da er kvadratet der stiene krysser hverandre, telt med to ganger.<br><br><strong>Svar:</strong> $75\\ \\%$",
      ],
    ),
  ],
  "3D": [
    o(
      "3D-G1", 1,
      "Regn ut diskriminanten $D=b^2-4ac$, og avgjør hvor mange løsninger likningen har. Du skal ikke løse likningen.<br><br><strong>a)</strong> $x^2-6x+8=0$<br><br><strong>b)</strong> $x^2+4x+4=0$<br><br><strong>c)</strong> $2x^2+3x+6=0$<br><br><strong>d)</strong> $x^2-5=0$",
      "$D\\gt 0$: to løsninger. $D=0$: én løsning. $D\\lt 0$: ingen løsning. Når et ledd mangler, er tallet foran det lik $0$.",
      [
        "<strong>a)</strong> $a=1$, $b=-6$, $c=8$: $D=36-32=4\\gt 0$.<br><strong>Svar:</strong> to løsninger",
        "<strong>b)</strong> $D=16-16=0$.<br><strong>Svar:</strong> én løsning",
        "<strong>c)</strong> $D=9-48=-39\\lt 0$.<br><strong>Svar:</strong> ingen løsning",
        "<strong>d)</strong> $a=1$, $b=0$, $c=-5$: $D=0-4\\cdot 1\\cdot(-5)=20\\gt 0$.<br><br><em>Vanlig feil:</em> å regne $(-6)^2=-36$. Kvadratet av et negativt tall er positivt, så $b^2$ er aldri negativ.<br><br><strong>Svar:</strong> to løsninger",
      ],
    ),
    o(
      "3D-G2", 3,
      "<strong>a)</strong> Bestem $k$ slik at likningen $2x^2+8x+k=0$ har nøyaktig én løsning. Finn løsningen.<br><br><strong>b)</strong> Bestem $k$ slik at likningen $kx^2+4x+1=0$ har nøyaktig én løsning. Husk å undersøke tilfellet $k=0$.",
      "Én løsning betyr $D=0$. Når tallet foran $x^2$ er $0$, er likningen ikke lenger en andregradslikning.",
      [
        "<strong>a)</strong> $D=8^2-4\\cdot 2\\cdot k=64-8k$. $D=0$ gir $k=8$. Da er $2x^2+8x+8=2(x+2)^2=0$, så $x=-2$.<br><strong>Svar:</strong> $k=8$ og $x=-2$",
        "<strong>b)</strong> Når $k\\ne 0$: $D=16-4k=0$ gir $k=4$. Da er $4x^2+4x+1=(2x+1)^2=0$, så $x=-\\dfrac{1}{2}$.<br>Når $k=0$: Likningen blir $4x+1=0$, som har nøyaktig én løsning, $x=-\\dfrac{1}{4}$.<br><br><em>Vanlig feil:</em> i b) å glemme $k=0$. Da er det ikke en andregradslikning, men likningen kan likevel ha én løsning.<br><br><strong>Svar:</strong> $k=4$ eller $k=0$",
      ],
    ),
    o(
      "3D-G3", 4,
      "Gitt likningen $x^2+kx+2k-3=0$.<br><br><strong>a)</strong> Vis at diskriminanten er $D=k^2-8k+12$.<br><br><strong>b)</strong> Bestem $k$ slik at likningen har nøyaktig én løsning. Finn løsningen for hver verdi av $k$.<br><br><strong>c)</strong> Har likningen løsning når $k=4$?",
      "Her er $a=1$, $b=k$ og $c=2k-3$. Likningen $D=0$ er en andregradslikning der $k$ er den ukjente.",
      [
        "<strong>a)</strong> $D=k^2-4\\cdot 1\\cdot(2k-3)=k^2-8k+12$.<br><strong>Svar:</strong> vist",
        "<strong>b)</strong> $k^2-8k+12=0$ gir $k=\\dfrac{8\\pm\\sqrt{64-48}}{2}=\\dfrac{8\\pm 4}{2}$, altså $k=2$ eller $k=6$.<br>Én løsning er $x=-\\dfrac{b}{2a}=-\\dfrac{k}{2}$. For $k=2$: $x^2+2x+1=(x+1)^2$, så $x=-1$. For $k=6$: $x^2+6x+9=(x+3)^2$, så $x=-3$.<br><strong>Svar:</strong> $k=2$ med $x=-1$, eller $k=6$ med $x=-3$",
        "<strong>c)</strong> $D=16-32+12=-4\\lt 0$.<br><br><em>Vanlig feil:</em> å skrive $-4\\cdot(2k-3)=-8k-12$. Minus ganger minus gir pluss, så det blir $+12$.<br><br><strong>Svar:</strong> Nei. $D=-4\\lt 0$, så likningen har ingen løsning.",
      ],
    ),
    o(
      "3D-G4", 1,
      "Forenkle.<br><br><strong>a)</strong> $\\sqrt{4\\cdot 7}$<br><br><strong>b)</strong> $\\sqrt{4(9-k)}$<br><br><strong>c)</strong> $\\dfrac{6+2\\sqrt{5}}{2}$<br><br><strong>d)</strong> $\\dfrac{-8\\pm 2\\sqrt{3-k}}{2}$",
      "$\\sqrt{4\\cdot A}=\\sqrt{4}\\cdot\\sqrt{A}=2\\sqrt{A}$. Når du deler en sum på $2$, deler du hvert ledd på $2$.",
      [
        "<strong>a)</strong> $\\sqrt{4}\\cdot\\sqrt{7}=2\\sqrt{7}$<br><strong>Svar:</strong> $2\\sqrt{7}$",
        "<strong>b)</strong> $\\sqrt{4}\\cdot\\sqrt{9-k}=2\\sqrt{9-k}$<br><strong>Svar:</strong> $2\\sqrt{9-k}$",
        "<strong>c)</strong> $\\dfrac{6}{2}+\\dfrac{2\\sqrt{5}}{2}=3+\\sqrt{5}$<br><strong>Svar:</strong> $3+\\sqrt{5}$",
        "<strong>d)</strong> $\\dfrac{-8}{2}\\pm\\dfrac{2\\sqrt{3-k}}{2}=-4\\pm\\sqrt{3-k}$<br><br><em>Vanlig feil:</em> i c) å dele bare det første leddet og få $3+2\\sqrt{5}$. Begge leddene i telleren skal deles på $2$.<br><br><strong>Svar:</strong> $-4\\pm\\sqrt{3-k}$",
      ],
    ),
    o(
      "3D-G5", 4,
      "Gitt likningen $x^2-6x+k=0$.<br><br><strong>a)</strong> Vis at $x=3\\pm\\sqrt{9-k}$.<br><br><strong>b)</strong> For hvilken verdi av $k$ har likningen nøyaktig én løsning? Hva er løsningen da?<br><br><strong>c)</strong> $x=1$ er en løsning. Finn $k$ og den andre løsningen.<br><br><strong>d)</strong> Vis at begge løsningene er positive når $k=8$.",
      "Bruk abc-formelen med $a=1$, $b=-6$ og $c=k$. Skriv $36-4k=4(9-k)$ og trekk $2$ ut av roten.",
      [
        "<strong>a)</strong> $x=\\dfrac{6\\pm\\sqrt{36-4k}}{2}=\\dfrac{6\\pm\\sqrt{4(9-k)}}{2}=\\dfrac{6\\pm 2\\sqrt{9-k}}{2}=3\\pm\\sqrt{9-k}$.<br><strong>Svar:</strong> vist",
        "<strong>b)</strong> Én løsning når $\\sqrt{9-k}=0$, altså $k=9$. Da er $x=3$.<br><strong>Svar:</strong> $k=9$ og $x=3$",
        "<strong>c)</strong> $1^2-6\\cdot 1+k=0$ gir $k=5$. Da er $x=3\\pm\\sqrt{4}=3\\pm 2$, altså $x=1$ eller $x=5$.<br><strong>Svar:</strong> $k=5$, og den andre løsningen er $x=5$",
        "<strong>d)</strong> $x=3\\pm\\sqrt{1}=3\\pm 1$, altså $x=2$ eller $x=4$. Begge er positive.<br><br><em>Vanlig feil:</em> i a) å dele bare $6$ på $2$ og få $3\\pm 2\\sqrt{9-k}$. Begge leddene i telleren skal deles på $2$.<br><br><strong>Svar:</strong> $x=2$ og $x=4$, begge positive",
      ],
    ),
    o(
      "3D-G6", 1,
      "Et rektangulært område har lengde $L$ og bredde $x$ (i meter). Skriv et uttrykk for hvor mange meter gjerde som trengs.<br><br><strong>a)</strong> Gjerde rundt hele området.<br><br><strong>b)</strong> Gjerde rundt hele området og ett skillegjerde parallelt med bredden.<br><br><strong>c)</strong> Området ligger inntil en vegg langs den ene lengden. Det trengs ikke gjerde langs veggen.<br><br><strong>d)</strong> Regn ut b) når $x=12$ og $L=30$.",
      "Tegn en skisse og tell gjerdestykkene: hvor mange har lengde $x$, og hvor mange har lengde $L$?",
      [
        "<strong>a)</strong> To stykker med lengde $x$ og to med lengde $L$.<br><strong>Svar:</strong> $2x+2L$",
        "<strong>b)</strong> Skillegjerdet har lengde $x$, så det er tre stykker med lengde $x$.<br><strong>Svar:</strong> $3x+2L$",
        "<strong>c)</strong> To stykker med lengde $x$ og bare ett med lengde $L$.<br><strong>Svar:</strong> $2x+L$",
        "<strong>d)</strong> $3\\cdot 12+2\\cdot 30=36+60=96$<br><br><em>Vanlig feil:</em> i b) å legge skillegjerdet til som en lengde $L$. Det er parallelt med bredden og har derfor lengde $x$.<br><br><strong>Svar:</strong> $96$ m",
      ],
    ),
    o(
      "3D-G7", 3,
      "En bonde har $300$ m gjerde. Han skal lage en rektangulær innhegning med lengde $L$ og bredde $x$, delt i fire like store rom med tre skillegjerder parallelle med bredden.<br><br><strong>a)</strong> Vis at $L=150-2{,}5x$.<br><br><strong>b)</strong> Innhegningen skal ha areal $2160\\ \\text{m}^2$. Finn de mulige målene.",
      "Det er fem gjerdestykker med lengde $x$ (to ender og tre skillegjerder) og to med lengde $L$.",
      [
        "<strong>a)</strong> $5x+2L=300$ gir $2L=300-5x$ og $L=150-2{,}5x$.<br><strong>Svar:</strong> vist",
        "<strong>b)</strong> $x(150-2{,}5x)=2160$ gir $2{,}5x^2-150x+2160=0$. Vi deler på $2{,}5$: $x^2-60x+864=0$. $x=\\dfrac{60\\pm\\sqrt{3600-3456}}{2}=\\dfrac{60\\pm 12}{2}$, så $x=36$ eller $x=24$.<br>$x=36$ gir $L=150-90=60$. $x=24$ gir $L=150-60=90$. Kontroll: $36\\cdot 60=2160$ og $24\\cdot 90=2160$. Begge målene bruker $300$ m gjerde.<br><br><em>Vanlig feil:</em> å telle bare fire stykker med lengde $x$. Tre skillegjerder pluss to ender gir fem.<br><br><strong>Svar:</strong> $36$ m $\\times$ $60$ m eller $24$ m $\\times$ $90$ m",
      ],
    ),
    o(
      "3D-G8", 4,
      "Et idrettslag har $480$ m gjerde. De skal lage en rektangulær innhegning med lengde $L$ og bredde $x$, delt i tre like store rom med to skillegjerder parallelle med bredden.<br><br><strong>a)</strong> Vis at $L=240-2x$, og at arealet er $A(x)=240x-2x^2$.<br><br><strong>b)</strong> Innhegningen skal ha areal $6400\\ \\text{m}^2$. Finn de mulige målene.<br><br><strong>c)</strong> Finn det største mulige arealet, og målene da. Løs uten digitale hjelpemidler.",
      "Det er fire gjerdestykker med lengde $x$ og to med lengde $L$. Største areal finner du midt mellom nullpunktene til $A(x)$, eller med $x=-\\dfrac{b}{2a}$.",
      [
        "<strong>a)</strong> $4x+2L=480$ gir $L=240-2x$. Da er $A(x)=x(240-2x)=240x-2x^2$.<br><strong>Svar:</strong> vist",
        "<strong>b)</strong> $240x-2x^2=6400$ gir $x^2-120x+3200=0$. $x=\\dfrac{120\\pm\\sqrt{14\\,400-12\\,800}}{2}=\\dfrac{120\\pm 40}{2}$, så $x=80$ eller $x=40$.<br>$x=80$ gir $L=80$. $x=40$ gir $L=160$.<br><strong>Svar:</strong> $80$ m $\\times$ $80$ m eller $40$ m $\\times$ $160$ m",
        "<strong>c)</strong> $A(x)=2x(120-x)$ har nullpunktene $0$ og $120$. Toppunktet ligger midt mellom, i $x=60$. Da er $A(60)=240\\cdot 60-2\\cdot 3600=7200$ og $L=240-120=120$.<br><br><em>Vanlig feil:</em> å tro at kvadratet alltid gir størst areal. Med skillegjerder bruker bredden mer gjerde enn lengden, så $x=80$ gir bare $6400\\ \\text{m}^2$.<br><br><strong>Svar:</strong> $7200\\ \\text{m}^2$ med bredde $60$ m og lengde $120$ m",
      ],
    ),
  ],
  "3E": [
    o(
      "3E-G1", 1,
      "<strong>a)</strong> Hvilke verdier kan $x$ ikke ha i uttrykket $\\dfrac{3}{x}+\\dfrac{5}{x-2}$?<br><br><strong>b)</strong> Løs likningen $\\dfrac{6}{x}=3$.<br><br><strong>c)</strong> Løs likningen $\\dfrac{x}{4}=\\dfrac{3}{2}$.<br><br><strong>d)</strong> Løs likningen $\\dfrac{3}{x}=\\dfrac{5}{x-2}$, og kontroller at løsningen er gyldig.",
      "Nevneren kan ikke være $0$. Gang begge sider med fellesnevneren for å bli kvitt brøkene.",
      [
        "<strong>a)</strong> $x=0$ og $x-2=0$ gir de forbudte verdiene.<br><strong>Svar:</strong> $x\\ne 0$ og $x\\ne 2$",
        "<strong>b)</strong> Vi ganger med $x$: $6=3x$, så $x=2$.<br><strong>Svar:</strong> $x=2$",
        "<strong>c)</strong> Vi ganger med $4$: $x=6$.<br><strong>Svar:</strong> $x=6$",
        "<strong>d)</strong> Vi ganger med $x(x-2)$: $3(x-2)=5x$, altså $3x-6=5x$ og $x=-3$. Verdien $-3$ er verken $0$ eller $2$, så den er gyldig. Kontroll: $\\dfrac{3}{-3}=-1$ og $\\dfrac{5}{-5}=-1$.<br><br><em>Vanlig feil:</em> å glemme å gange begge leddene i $x-2$ med $3$ og få $3x-2=5x$.<br><br><strong>Svar:</strong> $x=-3$",
      ],
    ),
    o(
      "3E-G2", 4,
      "<strong>a)</strong> Løs likningen $\\dfrac{x}{x-2}-\\dfrac{1}{x}=\\dfrac{4}{x^2-2x}$.<br><br><strong>b)</strong> Ola skal løse likningen $(x-3)(x-2)=2(x-3)$. Han deler begge sider på $x-3$ og får $x-2=2$, altså $x=4$. Forklar hva som er feil, og finn alle løsningene.",
      "Faktoriser $x^2-2x=x(x-2)$. Det er fellesnevneren. Sjekk til slutt at ingen løsning gjør en nevner lik $0$. I b) kan $x-3$ være $0$.",
      [
        "<strong>a)</strong> Forbudte verdier: $x\\ne 0$ og $x\\ne 2$. Vi ganger med $x(x-2)$: $x\\cdot x-(x-2)=4$, altså $x^2-x+2=4$ og $x^2-x-2=0$. Det gir $(x-2)(x+1)=0$, så $x=2$ eller $x=-1$. $x=2$ er forbudt og er en falsk løsning.<br><strong>Svar:</strong> $x=-1$",
        "<strong>b)</strong> Ola deler på $x-3$, men det er ikke lov når $x-3=0$. Da mister han løsningen $x=3$. Riktig: $(x-3)(x-2)-2(x-3)=0$ gir $(x-3)(x-2-2)=0$, altså $(x-3)(x-4)=0$. Kontroll med $x=3$: $0\\cdot 1=2\\cdot 0$.<br><br><em>Vanlig feil:</em> i a) å glemme parentesen: $-(x-2)=-x+2$, ikke $-x-2$.<br><br><strong>Svar:</strong> $x=3$ eller $x=4$",
      ],
    ),
  ],
  "3G": [
    o(
      "3G-G1", 1,
      "Gitt $P(x)=x^3-2x^2-x+2$.<br><br><strong>a)</strong> Regn ut $P(1)$.<br><br><strong>b)</strong> Regn ut $P(-2)$.<br><br><strong>c)</strong> Er $(x-1)$ en faktor i $P(x)$? Er $(x+2)$ en faktor? Begrunn svarene.",
      "Sett inn tallet for $x$ og regn ut potensene først. Faktorteoremet: $(x-a)$ er en faktor nøyaktig når $P(a)=0$. Legg merke til at $x+2=x-(-2)$.",
      [
        "<strong>a)</strong> $P(1)=1-2-1+2=0$<br><strong>Svar:</strong> $P(1)=0$",
        "<strong>b)</strong> $P(-2)=(-2)^3-2(-2)^2-(-2)+2=-8-8+2+2=-12$<br><strong>Svar:</strong> $P(-2)=-12$",
        "<strong>c)</strong> $P(1)=0$, så $(x-1)$ er en faktor. $x+2=x-(-2)$, og $P(-2)=-12\\ne 0$, så $(x+2)$ er ikke en faktor.<br><br><em>Vanlig feil:</em> å regne $-2(-2)^2=+8$. Potensen regnes først: $(-2)^2=4$, og $-2\\cdot 4=-8$.<br><br><strong>Svar:</strong> $(x-1)$ er en faktor, $(x+2)$ er ikke en faktor.",
      ],
    ),
    o(
      "3G-G2", 4,
      "Gitt $f(x)=x^3-x^2-10x-8$.<br><br><strong>a)</strong> Vis at $x=-1$ er et nullpunkt for $f$.<br><br><strong>b)</strong> Utfør polynomdivisjonen $f(x):(x+1)$, og faktoriser $f(x)$ fullstendig.<br><br><strong>c)</strong> Bestem $d$ slik at brøken $\\dfrac{x^3-x^2-10x+d}{x-4}$ kan forkortes. Forkort brøken.",
      "I c) kan brøken forkortes når $(x-4)$ er en faktor i telleren, altså når telleren er $0$ for $x=4$.",
      [
        "<strong>a)</strong> $f(-1)=-1-1+10-8=0$.<br><strong>Svar:</strong> vist",
        "<strong>b)</strong> $(x^3-x^2-10x-8):(x+1)=x^2-2x-8$. Kontroll: $(x+1)(x^2-2x-8)=x^3-2x^2-8x+x^2-2x-8=x^3-x^2-10x-8$.<br>$x^2-2x-8=(x-4)(x+2)$, fordi $-4\\cdot 2=-8$ og $-4+2=-2$.<br><strong>Svar:</strong> $f(x)=(x+1)(x-4)(x+2)$",
        "<strong>c)</strong> Telleren må være $0$ for $x=4$: $64-16-40+d=0$, så $d=-8$. Da er telleren $f(x)=(x+1)(x-4)(x+2)$, og $\\dfrac{(x+1)(x-4)(x+2)}{x-4}=(x+1)(x+2)=x^2+3x+2$ for $x\\ne 4$.<br><br><em>Vanlig feil:</em> å stryke $x$ i $\\dfrac{x^3-x^2-10x-8}{x-4}$ ledd for ledd. Bare faktorer kan forkortes, så telleren må faktoriseres først.<br><br><strong>Svar:</strong> $d=-8$, og brøken blir $x^2+3x+2$ når $x\\ne 4$.",
      ],
    ),
  ],
  "4A": [
    o(
      "4A-G1", 2,
      "En andregradsfunksjon har disse egenskapene:<br>• Grafen vender den hule siden opp.<br>• Grafen skjærer $y$-aksen i $(0,-6)$.<br>• Nullpunktene er $x=-2$ og $x=3$.<br><br>Hvilken av funksjonene passer? Begrunn svaret ved å undersøke alle tre.<br>$f(x)=x^2-x-6$, $\\quad g(x)=-x^2+x+6$, $\\quad h(x)=x^2+x-6$",
      "Fortegnet foran $x^2$ avgjør om grafen vender den hule siden opp. Konstantleddet er skjæringen med $y$-aksen. Sett inn $x=-2$ og $x=3$ for å sjekke nullpunktene.",
      [
        "<strong>Formen:</strong> $g$ har $-x^2$ og vender den hule siden ned. Den passer ikke.",
        "<strong>Skjæring med $y$-aksen:</strong> $f(0)=-6$ og $h(0)=-6$. Begge passer.",
        "<strong>Nullpunktene:</strong> $f(-2)=4+2-6=0$ og $f(3)=9-3-6=0$. Men $h(3)=9+3-6=6\\ne 0$. Faktorisert er $h(x)=(x+3)(x-2)$, med nullpunktene $-3$ og $2$.<br><br><em>Vanlig feil:</em> å stoppe når to av egenskapene passer. Her passer både $f$ og $h$ på form og skjæring med $y$-aksen, så nullpunktene må også sjekkes.<br><br><strong>Svar:</strong> $f(x)=x^2-x-6$",
      ],
    ),
    o(
      "4A-G2", 4,
      "Parabelen nedenfor er grafen til én av funksjonene $f$, $g$, $h$ og $p$.<br><br><figure class=\"fm-figur\" id=\"fig-4A-G2\"><svg class=\"fm-svg\" viewBox=\"0 0 480 300\" role=\"img\" aria-labelledby=\"t-fig-4A-G2 d-fig-4A-G2\" style=\"max-width:100%;height:auto\"><title id=\"t-fig-4A-G2\">Parabel i koordinatsystem</title><desc id=\"d-fig-4A-G2\">Parabel som vender den hule siden ned. Den skjærer x-aksen i minus 1 og 3 og y-aksen i 3. Toppunktet er 1 og 4.</desc><g font-family=\"KaTeX_Main, 'Latin Modern Math', 'STIX Two Math', 'Times New Roman', serif\" font-size=\"18\" fill=\"var(--fig-ink,#222)\"><line x1=\"40.0\" y1=\"24.0\" x2=\"40.0\" y2=\"264.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"86.0\" y1=\"24.0\" x2=\"86.0\" y2=\"264.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"132.0\" y1=\"24.0\" x2=\"132.0\" y2=\"264.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"178.0\" y1=\"24.0\" x2=\"178.0\" y2=\"264.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"224.0\" y1=\"24.0\" x2=\"224.0\" y2=\"264.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"270.0\" y1=\"24.0\" x2=\"270.0\" y2=\"264.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"316.0\" y1=\"24.0\" x2=\"316.0\" y2=\"264.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"362.0\" y1=\"24.0\" x2=\"362.0\" y2=\"264.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"408.0\" y1=\"24.0\" x2=\"408.0\" y2=\"264.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"264.0\" x2=\"408.0\" y2=\"264.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"234.0\" x2=\"408.0\" y2=\"234.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"204.0\" x2=\"408.0\" y2=\"204.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"174.0\" x2=\"408.0\" y2=\"174.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"144.0\" x2=\"408.0\" y2=\"144.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"114.0\" x2=\"408.0\" y2=\"114.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"84.0\" x2=\"408.0\" y2=\"84.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"54.0\" x2=\"408.0\" y2=\"54.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"24.0\" x2=\"408.0\" y2=\"24.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"174.0\" x2=\"416.0\" y2=\"174.0\" stroke=\"var(--fig-ink,#222)\" stroke-width=\"1.6\"/><line x1=\"178.0\" y1=\"264.0\" x2=\"178.0\" y2=\"16.0\" stroke=\"var(--fig-ink,#222)\" stroke-width=\"1.6\"/><polygon points=\"422.0,174.0 412.0,169.0 412.0,179.0\" fill=\"var(--fig-ink,#222)\"/><polygon points=\"178.0,10.0 173.0,20.0 183.0,20.0\" fill=\"var(--fig-ink,#222)\"/><text x=\"418.0\" y=\"196.0\"><tspan font-style=\"italic\">x</tspan></text><text x=\"188.0\" y=\"20.0\"><tspan font-style=\"italic\">y</tspan></text><text x=\"40.0\" y=\"194.0\" text-anchor=\"middle\" font-size=\"16\">−3</text><text x=\"86.0\" y=\"194.0\" text-anchor=\"middle\" font-size=\"16\">−2</text><text x=\"132.0\" y=\"194.0\" text-anchor=\"middle\" font-size=\"16\">−1</text><text x=\"224.0\" y=\"194.0\" text-anchor=\"middle\" font-size=\"16\">1</text><text x=\"270.0\" y=\"194.0\" text-anchor=\"middle\" font-size=\"16\">2</text><text x=\"316.0\" y=\"194.0\" text-anchor=\"middle\" font-size=\"16\">3</text><text x=\"362.0\" y=\"194.0\" text-anchor=\"middle\" font-size=\"16\">4</text><text x=\"408.0\" y=\"194.0\" text-anchor=\"middle\" font-size=\"16\">5</text><text x=\"171.0\" y=\"269.0\" text-anchor=\"end\" font-size=\"16\">−3</text><text x=\"171.0\" y=\"239.0\" text-anchor=\"end\" font-size=\"16\">−2</text><text x=\"171.0\" y=\"209.0\" text-anchor=\"end\" font-size=\"16\">−1</text><text x=\"171.0\" y=\"149.0\" text-anchor=\"end\" font-size=\"16\">1</text><text x=\"171.0\" y=\"119.0\" text-anchor=\"end\" font-size=\"16\">2</text><text x=\"171.0\" y=\"89.0\" text-anchor=\"end\" font-size=\"16\">3</text><text x=\"171.0\" y=\"59.0\" text-anchor=\"end\" font-size=\"16\">4</text><text x=\"171.0\" y=\"29.0\" text-anchor=\"end\" font-size=\"16\">5</text><polyline points=\"104.4,256.8 105.4,253.4 106.4,250.1 107.4,246.8 108.4,243.5 109.4,240.3 110.4,237.0 111.4,233.8 112.4,230.7 113.4,227.5 114.4,224.4 115.4,221.3 116.4,218.3 117.4,215.2 118.4,212.2 119.3,209.3 120.3,206.3 121.3,203.4 122.3,200.5 123.3,197.7 124.3,194.8 125.3,192.0 126.3,189.3 127.3,186.5 128.3,183.8 129.3,181.1 130.3,178.4 131.3,175.8 132.3,173.2 133.3,170.6 134.3,168.1 135.3,165.6 136.3,163.1 137.3,160.6 138.3,158.2 139.3,155.8 140.3,153.4 141.3,151.0 142.3,148.7 143.3,146.4 144.3,144.1 145.3,141.9 146.3,139.7 147.3,137.5 148.3,135.3 149.2,133.2 150.2,131.1 151.2,129.1 152.2,127.0 153.2,125.0 154.2,123.0 155.2,121.1 156.2,119.1 157.2,117.2 158.2,115.3 159.2,113.5 160.2,111.7 161.2,109.9 162.2,108.1 163.2,106.4 164.2,104.7 165.2,103.0 166.2,101.4 167.2,99.8 168.2,98.2 169.2,96.6 170.2,95.1 171.2,93.6 172.2,92.1 173.2,90.6 174.2,89.2 175.2,87.8 176.2,86.4 177.2,85.1 178.2,83.8 179.2,82.5 180.1,81.3 181.1,80.0 182.1,78.8 183.1,77.7 184.1,76.5 185.1,75.4 186.1,74.3 187.1,73.3 188.1,72.3 189.1,71.3 190.1,70.3 191.1,69.3 192.1,68.4 193.1,67.5 194.1,66.7 195.1,65.8 196.1,65.0 197.1,64.3 198.1,63.5 199.1,62.8 200.1,62.1 201.1,61.5 202.1,60.8 203.1,60.2 204.1,59.6 205.1,59.1 206.1,58.6 207.1,58.1 208.1,57.6 209.0,57.2 210.0,56.8 211.0,56.4 212.0,56.0 213.0,55.7 214.0,55.4 215.0,55.1 216.0,54.9 217.0,54.7 218.0,54.5 219.0,54.4 220.0,54.2 221.0,54.1 222.0,54.1 223.0,54.0 224.0,54.0 225.0,54.0 226.0,54.1 227.0,54.1 228.0,54.2 229.0,54.4 230.0,54.5 231.0,54.7 232.0,54.9 233.0,55.1 234.0,55.4 235.0,55.7 236.0,56.0 237.0,56.4 238.0,56.8 238.9,57.2 239.9,57.6 240.9,58.1 241.9,58.6 242.9,59.1 243.9,59.6 244.9,60.2 245.9,60.8 246.9,61.5 247.9,62.1 248.9,62.8 249.9,63.5 250.9,64.3 251.9,65.0 252.9,65.8 253.9,66.7 254.9,67.5 255.9,68.4 256.9,69.3 257.9,70.3 258.9,71.3 259.9,72.3 260.9,73.3 261.9,74.3 262.9,75.4 263.9,76.5 264.9,77.7 265.9,78.8 266.9,80.0 267.9,81.3 268.9,82.5 269.8,83.8 270.8,85.1 271.8,86.4 272.8,87.8 273.8,89.2 274.8,90.6 275.8,92.1 276.8,93.6 277.8,95.1 278.8,96.6 279.8,98.2 280.8,99.8 281.8,101.4 282.8,103.0 283.8,104.7 284.8,106.4 285.8,108.1 286.8,109.9 287.8,111.7 288.8,113.5 289.8,115.3 290.8,117.2 291.8,119.1 292.8,121.1 293.8,123.0 294.8,125.0 295.8,127.0 296.8,129.1 297.8,131.1 298.8,133.2 299.7,135.3 300.7,137.5 301.7,139.7 302.7,141.9 303.7,144.1 304.7,146.4 305.7,148.7 306.7,151.0 307.7,153.4 308.7,155.8 309.7,158.2 310.7,160.6 311.7,163.1 312.7,165.6 313.7,168.1 314.7,170.6 315.7,173.2 316.7,175.8 317.7,178.4 318.7,181.1 319.7,183.8 320.7,186.5 321.7,189.3 322.7,192.0 323.7,194.8 324.7,197.7 325.7,200.5 326.7,203.4 327.7,206.3 328.7,209.3 329.6,212.2 330.6,215.2 331.6,218.3 332.6,221.3 333.6,224.4 334.6,227.5 335.6,230.7 336.6,233.8 337.6,237.0 338.6,240.3 339.6,243.5 340.6,246.8 341.6,250.1 342.6,253.4 343.6,256.8\" fill=\"none\" stroke=\"var(--fig-blue,#0072B2)\" stroke-width=\"2.6\"/></g></svg><figcaption>Parabelen i oppgaven.</figcaption></figure><br><br>$f(x)=x^2-2x-3,\\quad g(x)=-x^2-2x+3,\\quad h(x)=-2x^2+4x+6,\\quad p(x)=-x^2+2x+3$<br><br><strong>a)</strong> Hvilken funksjon hører til parabelen? Begrunn svaret.<br><br><strong>b)</strong> Forklar for hver av de tre andre funksjonene hvorfor de ikke passer.<br><br><strong>c)</strong> Finn toppunktet ved regning, og kontroller mot figuren.",
      "Les av form, skjæring med $y$-aksen og nullpunkter i figuren. Sammenlign med fortegnet foran $x^2$, konstantleddet og verdiene i $x=-1$ og $x=3$.",
      [
        "<strong>Avlesning:</strong> Parabelen vender den hule siden ned, skjærer $y$-aksen i $3$ og har nullpunktene $-1$ og $3$. Toppunktet ser ut til å være $(1,4)$.",
        "<strong>a)</strong> $p$ vender den hule siden ned og har $p(0)=3$. $p(-1)=-1-2+3=0$ og $p(3)=-9+6+3=0$.<br><strong>Svar:</strong> $p(x)=-x^2+2x+3$",
        "<strong>b)</strong> $f$ vender den hule siden opp. $h(0)=6$, men parabelen skjærer $y$-aksen i $3$. $g$ har riktig form og $g(0)=3$, men $g(3)=-9-6+3=-12\\ne 0$. Grafen til $g$ er speilbildet av parabelen om $y$-aksen.<br><strong>Svar:</strong> se forklaringen over",
        "<strong>c)</strong> $x=-\\dfrac{b}{2a}=-\\dfrac{2}{2\\cdot(-1)}=1$ og $p(1)=-1+2+3=4$. Toppunktet $(1,4)$ stemmer med figuren.<br><br><em>Vanlig feil:</em> å velge $h$ fordi den har de samme nullpunktene. $h(x)=2p(x)$, så grafen er dobbelt så høy og skjærer $y$-aksen i $6$.<br><br><strong>Svar:</strong> toppunkt $(1,4)$",
      ],
    ),
  ],
  "4C": [
    o(
      "4C-G1", 1,
      "Gitt $f(x)=x^2-4$.<br><br><strong>a)</strong> Regn ut $f(0)$. Hvor skjærer grafen $y$-aksen?<br><br><strong>b)</strong> Finn nullpunktene.<br><br><strong>c)</strong> Vender grafen den hule siden opp eller ned? Begrunn svaret.<br><br><strong>d)</strong> Regn ut $f(3)$.",
      "Skjæring med $y$-aksen: sett inn $x=0$. Nullpunkter: løs $f(x)=0$. Se på fortegnet foran $x^2$.",
      [
        "<strong>a)</strong> $f(0)=0-4=-4$.<br><strong>Svar:</strong> $f(0)=-4$, grafen skjærer $y$-aksen i $(0,-4)$",
        "<strong>b)</strong> $x^2-4=0$ gir $x^2=4$, så $x=-2$ eller $x=2$.<br><strong>Svar:</strong> $x=-2$ og $x=2$",
        "<strong>c)</strong> Tallet foran $x^2$ er $1$, som er positivt.<br><strong>Svar:</strong> opp",
        "<strong>d)</strong> $f(3)=9-4=5$<br><br><em>Vanlig feil:</em> i b) å svare bare $x=2$. Også $(-2)^2=4$, så likningen har to løsninger.<br><br><strong>Svar:</strong> $f(3)=5$",
      ],
    ),
    o(
      "4C-G2", 4,
      "Gitt $f(x)=-x^2+2x+8$. Løs oppgaven uten digitale hjelpemidler.<br><br><strong>a)</strong> Finn skjæringspunktet med $y$-aksen.<br><br><strong>b)</strong> Finn nullpunktene.<br><br><strong>c)</strong> Finn toppunktet.<br><br><strong>d)</strong> Lag en skisse av grafen for $-3\\le x\\le 5$.<br><br><strong>e)</strong> Avgjør om punktene $(3,5)$ og $(-3,-8)$ ligger på grafen.",
      "Faktoriser $-x^2+2x+8=-(x^2-2x-8)$. Toppunktet ligger midt mellom nullpunktene. Et punkt ligger på grafen når $f(x)$ gir $y$-verdien.",
      [
        "<strong>a)</strong> $f(0)=8$.<br><strong>Svar:</strong> $(0,8)$",
        "<strong>b)</strong> $-(x^2-2x-8)=-(x-4)(x+2)=0$ gir $x=4$ eller $x=-2$.<br><strong>Svar:</strong> $x=-2$ og $x=4$",
        "<strong>c)</strong> Midt mellom $-2$ og $4$ er $x=1$. $f(1)=-1+2+8=9$.<br><strong>Svar:</strong> $(1,9)$",
        "<strong>d)</strong> Grafen vender den hule siden ned, fordi tallet foran $x^2$ er negativt. Vi tegner punktene fra a)–c) og noen flere, for eksempel $f(-3)=-7$ og $f(5)=-7$.<figure class=\"fm-figur\" id=\"fig-4C-G2\"><svg class=\"fm-svg\" viewBox=\"0 0 480 330\" role=\"img\" aria-labelledby=\"t-fig-4C-G2 d-fig-4C-G2\" style=\"max-width:100%;height:auto\"><title id=\"t-fig-4C-G2\">Skisse av parabel</title><desc id=\"d-fig-4C-G2\">Parabel som vender den hule siden ned, med toppunkt 1 og 9. Den skjærer y-aksen i 8 og x-aksen i minus 2 og 4. Punktet 3 og 5 er markert.</desc><g font-family=\"KaTeX_Main, 'Latin Modern Math', 'STIX Two Math', 'Times New Roman', serif\" font-size=\"18\" fill=\"var(--fig-ink,#222)\"><line x1=\"40.0\" y1=\"24.0\" x2=\"40.0\" y2=\"294.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"86.0\" y1=\"24.0\" x2=\"86.0\" y2=\"294.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"132.0\" y1=\"24.0\" x2=\"132.0\" y2=\"294.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"178.0\" y1=\"24.0\" x2=\"178.0\" y2=\"294.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"224.0\" y1=\"24.0\" x2=\"224.0\" y2=\"294.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"270.0\" y1=\"24.0\" x2=\"270.0\" y2=\"294.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"316.0\" y1=\"24.0\" x2=\"316.0\" y2=\"294.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"362.0\" y1=\"24.0\" x2=\"362.0\" y2=\"294.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"408.0\" y1=\"24.0\" x2=\"408.0\" y2=\"294.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"294.0\" x2=\"408.0\" y2=\"294.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"264.0\" x2=\"408.0\" y2=\"264.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"234.0\" x2=\"408.0\" y2=\"234.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"204.0\" x2=\"408.0\" y2=\"204.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"174.0\" x2=\"408.0\" y2=\"174.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"144.0\" x2=\"408.0\" y2=\"144.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"114.0\" x2=\"408.0\" y2=\"114.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"84.0\" x2=\"408.0\" y2=\"84.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"54.0\" x2=\"408.0\" y2=\"54.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"24.0\" x2=\"408.0\" y2=\"24.0\" stroke=\"var(--fig-grid,#e5e5e5)\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"174.0\" x2=\"416.0\" y2=\"174.0\" stroke=\"var(--fig-ink,#222)\" stroke-width=\"1.6\"/><line x1=\"178.0\" y1=\"294.0\" x2=\"178.0\" y2=\"16.0\" stroke=\"var(--fig-ink,#222)\" stroke-width=\"1.6\"/><polygon points=\"422.0,174.0 412.0,169.0 412.0,179.0\" fill=\"var(--fig-ink,#222)\"/><polygon points=\"178.0,10.0 173.0,20.0 183.0,20.0\" fill=\"var(--fig-ink,#222)\"/><text x=\"418.0\" y=\"196.0\"><tspan font-style=\"italic\">x</tspan></text><text x=\"188.0\" y=\"20.0\"><tspan font-style=\"italic\">y</tspan></text><text x=\"40.0\" y=\"194.0\" text-anchor=\"middle\" font-size=\"16\">−3</text><text x=\"86.0\" y=\"194.0\" text-anchor=\"middle\" font-size=\"16\">−2</text><text x=\"132.0\" y=\"194.0\" text-anchor=\"middle\" font-size=\"16\">−1</text><text x=\"224.0\" y=\"194.0\" text-anchor=\"middle\" font-size=\"16\">1</text><text x=\"270.0\" y=\"194.0\" text-anchor=\"middle\" font-size=\"16\">2</text><text x=\"316.0\" y=\"194.0\" text-anchor=\"middle\" font-size=\"16\">3</text><text x=\"362.0\" y=\"194.0\" text-anchor=\"middle\" font-size=\"16\">4</text><text x=\"408.0\" y=\"194.0\" text-anchor=\"middle\" font-size=\"16\">5</text><text x=\"171.0\" y=\"299.0\" text-anchor=\"end\" font-size=\"16\">−8</text><text x=\"171.0\" y=\"269.0\" text-anchor=\"end\" font-size=\"16\">−6</text><text x=\"171.0\" y=\"239.0\" text-anchor=\"end\" font-size=\"16\">−4</text><text x=\"171.0\" y=\"209.0\" text-anchor=\"end\" font-size=\"16\">−2</text><text x=\"171.0\" y=\"149.0\" text-anchor=\"end\" font-size=\"16\">2</text><text x=\"171.0\" y=\"119.0\" text-anchor=\"end\" font-size=\"16\">4</text><text x=\"171.0\" y=\"89.0\" text-anchor=\"end\" font-size=\"16\">6</text><text x=\"171.0\" y=\"59.0\" text-anchor=\"end\" font-size=\"16\">8</text><text x=\"171.0\" y=\"29.0\" text-anchor=\"end\" font-size=\"16\">10</text><polyline points=\"49.2,255.6 50.7,252.0 52.1,248.4 53.6,244.9 55.0,241.4 56.5,237.9 57.9,234.5 59.4,231.1 60.9,227.7 62.3,224.3 63.8,221.0 65.2,217.7 66.7,214.4 68.1,211.2 69.6,208.0 71.1,204.8 72.5,201.7 74.0,198.6 75.4,195.5 76.9,192.4 78.3,189.4 79.8,186.4 81.2,183.5 82.7,180.5 84.2,177.6 85.6,174.8 87.1,171.9 88.5,169.1 90.0,166.3 91.4,163.6 92.9,160.8 94.4,158.1 95.8,155.5 97.3,152.9 98.7,150.2 100.2,147.7 101.6,145.1 103.1,142.6 104.6,140.1 106.0,137.7 107.5,135.3 108.9,132.9 110.4,130.5 111.8,128.2 113.3,125.9 114.8,123.6 116.2,121.4 117.7,119.2 119.1,117.0 120.6,114.8 122.0,112.7 123.5,110.6 124.9,108.6 126.4,106.5 127.9,104.5 129.3,102.6 130.8,100.6 132.2,98.7 133.7,96.8 135.1,95.0 136.6,93.1 138.1,91.4 139.5,89.6 141.0,87.9 142.4,86.2 143.9,84.5 145.3,82.9 146.8,81.3 148.3,79.7 149.7,78.1 151.2,76.6 152.6,75.1 154.1,73.7 155.5,72.2 157.0,70.8 158.4,69.5 159.9,68.1 161.4,66.8 162.8,65.5 164.3,64.3 165.7,63.1 167.2,61.9 168.6,60.7 170.1,59.6 171.6,58.5 173.0,57.4 174.5,56.4 175.9,55.4 177.4,54.4 178.8,53.5 180.3,52.5 181.8,51.7 183.2,50.8 184.7,50.0 186.1,49.2 187.6,48.4 189.0,47.7 190.5,47.0 192.0,46.3 193.4,45.6 194.9,45.0 196.3,44.4 197.8,43.9 199.2,43.3 200.7,42.9 202.2,42.4 203.6,41.9 205.1,41.5 206.5,41.2 208.0,40.8 209.4,40.5 210.9,40.2 212.3,40.0 213.8,39.7 215.3,39.5 216.7,39.4 218.2,39.2 219.6,39.1 221.1,39.1 222.5,39.0 224.0,39.0 225.5,39.0 226.9,39.1 228.4,39.1 229.8,39.2 231.3,39.4 232.7,39.5 234.2,39.7 235.7,40.0 237.1,40.2 238.6,40.5 240.0,40.8 241.5,41.2 242.9,41.5 244.4,41.9 245.9,42.4 247.3,42.9 248.8,43.3 250.2,43.9 251.7,44.4 253.1,45.0 254.6,45.6 256.0,46.3 257.5,47.0 259.0,47.7 260.4,48.4 261.9,49.2 263.3,50.0 264.8,50.8 266.2,51.7 267.7,52.5 269.2,53.5 270.6,54.4 272.1,55.4 273.5,56.4 275.0,57.4 276.4,58.5 277.9,59.6 279.4,60.7 280.8,61.9 282.3,63.1 283.7,64.3 285.2,65.5 286.6,66.8 288.1,68.1 289.5,69.5 291.0,70.8 292.5,72.2 293.9,73.7 295.4,75.1 296.8,76.6 298.3,78.1 299.7,79.7 301.2,81.3 302.7,82.9 304.1,84.5 305.6,86.2 307.0,87.9 308.5,89.6 309.9,91.4 311.4,93.2 312.9,95.0 314.3,96.8 315.8,98.7 317.2,100.6 318.7,102.6 320.1,104.5 321.6,106.5 323.1,108.6 324.5,110.6 326.0,112.7 327.4,114.8 328.9,117.0 330.3,119.2 331.8,121.4 333.2,123.6 334.7,125.9 336.2,128.2 337.6,130.5 339.1,132.9 340.5,135.3 342.0,137.7 343.4,140.1 344.9,142.6 346.4,145.1 347.8,147.7 349.3,150.2 350.7,152.9 352.2,155.5 353.6,158.1 355.1,160.8 356.6,163.6 358.0,166.3 359.5,169.1 360.9,171.9 362.4,174.8 363.8,177.6 365.3,180.5 366.8,183.5 368.2,186.4 369.7,189.4 371.1,192.4 372.6,195.5 374.0,198.6 375.5,201.7 376.9,204.8 378.4,208.0 379.9,211.2 381.3,214.4 382.8,217.7 384.2,221.0 385.7,224.3 387.1,227.7 388.6,231.1 390.1,234.5 391.5,237.9 393.0,241.4 394.4,244.9 395.9,248.4 397.3,252.0 398.8,255.6\" fill=\"none\" stroke=\"var(--fig-blue,#0072B2)\" stroke-width=\"2.6\"/><circle cx=\"178.0\" cy=\"54.0\" r=\"5\" fill=\"#D55E00\"/><text x=\"114.0\" y=\"48.0\" font-size=\"16\">(0, 8)</text><circle cx=\"86.0\" cy=\"174.0\" r=\"5\" fill=\"#D55E00\"/><text x=\"16.0\" y=\"164.0\" font-size=\"16\">(−2, 0)</text><circle cx=\"362.0\" cy=\"174.0\" r=\"5\" fill=\"#D55E00\"/><text x=\"372.0\" y=\"164.0\" font-size=\"16\">(4, 0)</text><circle cx=\"224.0\" cy=\"39.0\" r=\"5\" fill=\"#D55E00\"/><text x=\"234.0\" y=\"31.0\" font-size=\"16\">(1, 9)</text><circle cx=\"316.0\" cy=\"99.0\" r=\"5\" fill=\"#D55E00\"/><text x=\"326.0\" y=\"99.0\" font-size=\"16\">(3, 5)</text></g></svg><figcaption>Skisse av $f(x)=-x^2+2x+8$ med de fem punktene.</figcaption></figure><br><strong>Svar:</strong> skissen over",
        "<strong>e)</strong> $f(3)=-9+6+8=5$, så $(3,5)$ ligger på grafen. $f(-3)=-9-6+8=-7\\ne -8$, så $(-3,-8)$ ligger ikke på grafen.<br><br><em>Vanlig feil:</em> å regne $-x^2$ som $(-x)^2$. For $x=-3$ er $-x^2=-9$, ikke $9$.<br><br><strong>Svar:</strong> $(3,5)$ ligger på grafen, $(-3,-8)$ gjør det ikke.",
      ],
    ),
    o(
      "4C-G3", 1,
      "Finn $x$-verdien til toppunktet eller bunnpunktet med $x=-\\dfrac{b}{2a}$. Regn så ut $y$-verdien, og avgjør om det er et toppunkt eller et bunnpunkt.<br><br><strong>a)</strong> $f(x)=x^2-6x+5$<br><br><strong>b)</strong> $g(x)=-x^2+4x$<br><br><strong>c)</strong> $h(x)=2x^2+8x+1$",
      "Positivt tall foran $x^2$ gir bunnpunkt, negativt gir toppunkt. Når et ledd mangler, er tallet foran det lik $0$.",
      [
        "<strong>a)</strong> $x=-\\dfrac{-6}{2\\cdot 1}=3$ og $f(3)=9-18+5=-4$. Tallet foran $x^2$ er positivt.<br><strong>Svar:</strong> bunnpunkt $(3,-4)$",
        "<strong>b)</strong> $x=-\\dfrac{4}{2\\cdot(-1)}=2$ og $g(2)=-4+8=4$. Tallet foran $x^2$ er negativt.<br><strong>Svar:</strong> toppunkt $(2,4)$",
        "<strong>c)</strong> $x=-\\dfrac{8}{2\\cdot 2}=-2$ og $h(-2)=8-16+1=-7$.<br><br><em>Vanlig feil:</em> i a) å miste minustegnet og få $x=-3$. Her er $b=-6$, så $-\\dfrac{b}{2a}=-\\dfrac{-6}{2}=3$.<br><br><strong>Svar:</strong> bunnpunkt $(-2,-7)$",
      ],
    ),
    o(
      "4C-G4", 3,
      "En bonde har $120$ m gjerde. Han skal lage en rektangulær innhegning langs en elv, og langs elva trengs ikke gjerde. Innhegningen deles i to med et skillegjerde vinkelrett på elva. La $x$ være lengden av hvert av de tre gjerdestykkene som står vinkelrett på elva.<br><br><strong>a)</strong> Vis at arealet er $A(x)=120x-3x^2$.<br><br><strong>b)</strong> Finn det største arealet, og målene på innhegningen da.",
      "Tre stykker med lengde $x$ og ett stykke parallelt med elva bruker til sammen $120$ m.",
      [
        "<strong>a)</strong> Stykket parallelt med elva har lengde $L=120-3x$. Da er $A(x)=x(120-3x)=120x-3x^2$.<br><strong>Svar:</strong> vist",
        "<strong>b)</strong> $x=-\\dfrac{120}{2\\cdot(-3)}=20$. $A(20)=2400-1200=1200$ og $L=120-60=60$.<br><br><em>Vanlig feil:</em> å telle bare to stykker med lengde $x$. Skillegjerdet står også vinkelrett på elva.<br><br><strong>Svar:</strong> $1200\\ \\text{m}^2$ når innhegningen er $20$ m $\\times$ $60$ m",
      ],
    ),
    o(
      "4C-G5", 4,
      "Et rektangel har omkrets $36$ m. La $x$ være lengden av den ene siden.<br><br><strong>a)</strong> Vis at arealet er $A(x)=18x-x^2$.<br><br><strong>b)</strong> Finn arealet når $x=5$.<br><br><strong>c)</strong> For hvilke verdier av $x$ er arealet $72\\ \\text{m}^2$?<br><br><strong>d)</strong> Finn det største mulige arealet uten digitale hjelpemidler. Hva slags rektangel er det?",
      "To sider med lengde $x$ og to med lengde $y$ gir $2x+2y=36$, så $y=18-x$.",
      [
        "<strong>a)</strong> $2x+2y=36$ gir $y=18-x$. Da er $A(x)=x(18-x)=18x-x^2$.<br><strong>Svar:</strong> vist",
        "<strong>b)</strong> $A(5)=90-25=65$<br><strong>Svar:</strong> $65\\ \\text{m}^2$",
        "<strong>c)</strong> $18x-x^2=72$ gir $x^2-18x+72=0$, altså $(x-6)(x-12)=0$. Da er $x=6$ eller $x=12$. Det er det samme rektangelet, $6$ m $\\times$ $12$ m.<br><strong>Svar:</strong> $x=6$ eller $x=12$",
        "<strong>d)</strong> $x=-\\dfrac{18}{2\\cdot(-1)}=9$ og $A(9)=162-81=81$. Da er begge sidene $9$ m.<br><br><em>Vanlig feil:</em> å skrive den andre siden som $36-x$. Omkretsen består av to par sider, så summen av én lengde og én bredde er $18$.<br><br><strong>Svar:</strong> $81\\ \\text{m}^2$, et kvadrat med side $9$ m",
      ],
    ),
  ],
};

/** Fast nivå for eksisterende oppgaver i settene. Nøkkel: «delkapittel:oppgave-id» («prog» for /programmering). */
export const SETT_NIVA: Record<string, 1 | 2 | 3 | 4> = {
  "1B:1B-K3": 1,
  "1B:1B-K4": 2,
  "1B:1B-S1": 2,
  "1B:1B-K5": 3,
  "2B:2.20": 1,
  "2B:2.22": 2,
  "2B:2B-S1": 2,
  "2F:2.54": 1,
  "2F:2.56": 2,
  "2F:2F-S2": 3,
  "2F:2.59": 2,
  "2F:2.60": 3,
  "2F:2.61": 3,
  "2F:2F-S1": 2,
  "3B:3.41": 2,
  "3B:3B-S1": 2,
  "3B:3.26": 2,
  "3B:3.43": 3,
  "3B:3.42": 3,
  "prog:P.06": 1,
  "prog:P.07": 2,
  "3C:3C-S1": 3,
  "3C:3.29": 2,
  "3C:3C-S2": 2,
  "3C:3.46": 3,
  "3D:3.31": 2,
  "3D:3.48": 2,
  "3D:3.30": 2,
  "3D:3.47": 2,
  "3D:3D-S1": 3,
  "3D:3.10": 2,
  "3D:3D-S2": 2,
  "3E:3.32": 2,
  "3E:3.50": 2,
  "3E:3.51": 3,
  "3G:3.37": 2,
  "3G:3.22": 2,
  "3G:3.64": 3,
  "3G:3.66": 3,
  "4A:4.3": 1,
  "4C:4C.9": 3,
  "4C:4C.10": 3,
  "4C:4.19": 2,
  "4C:4C.11": 3,
  "6C:6.18": 2,
  "6C:6C.2": 2,
};

/** Gir oppgaven nivået fra SETT_NIVA hvis den er med i et sett. */
export function medSettNiva(sub: string, op: Oppgave): Oppgave {
  const n = SETT_NIVA[`${sub}:${op.id}`];
  return n ? { ...op, niva: n } : op;
}
