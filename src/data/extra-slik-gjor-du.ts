import type { Oppgave } from "./types";

function o(id: string, niva: 1 | 2 | 3, tekst: string, hint: string, steg: string[]): Oppgave {
  return { id, tittel: `Oppgave ${id}`, tekst, bilde: null, hint, fasit: null, fasitSteg: steg, starter: "", niva };
}

/**
 * Øvingsoppgaver til «Slik gjør du»-boksene (fase 2, desember 2026). Hver oppgave er lenket fra
 * «Øv på dette» i en boks der det manglet en passende oppgave på nivå 1–3.
 * Matematikk og Python-utskrift er kontrollert i matteguiden-1t/analyse-jul-2026/slik-gjor-du/v2/sympy_sjekk_alle.py.
 */
export const SLIK_EKSTRA: Record<string, Oppgave[]> = {
  "1B": [
    o(
      "1B-S1", 2,
      "Løs oppgaven uten kalkulator. Her er seks tall:<br><br>$\\dfrac{\\pi^2}{9},\\quad \\sqrt{10},\\quad 2^{-3},\\quad -\\dfrac{\\pi}{3},\\quad (-1)^7,\\quad 3{,}1$<br><br><strong>a)</strong> Forklar hvorfor $\\dfrac{\\pi^2}{9}\\gt 1$.<br><br><strong>b)</strong> Avgjør hvilket tall som er størst av $\\pi$ og $\\sqrt{10}$.<br><br><strong>c)</strong> Sorter de seks tallene fra minst til størst.",
      "Bruk at $3\\lt\\pi\\lt 3{,}15$. Skriv $2^{-3}$ som brøk. Et negativt tall opphøyd i et oddetall er negativt.",
      [
        "<strong>a)</strong> Siden $\\pi\\gt 3$, er $\\pi^2\\gt 9$. Da er $\\dfrac{\\pi^2}{9}\\gt\\dfrac{9}{9}=1$.<br><strong>Svar:</strong> fordi $\\pi^2\\gt 9$",
        "<strong>b)</strong> Siden $\\pi\\lt 3{,}15$, er $\\pi^2\\lt 3{,}15^2=9{,}9225$. Det er mindre enn $10$, så $\\pi\\lt\\sqrt{10}$.<br><strong>Svar:</strong> $\\sqrt{10}$ er størst.",
        "<strong>c)</strong> $2^{-3}=\\dfrac{1}{8}$ og $(-1)^7=-1$. Siden $\\dfrac{\\pi}{3}\\gt 1$, er $-\\dfrac{\\pi}{3}\\lt -1$. Fra a) er $\\dfrac{\\pi^2}{9}$ litt større enn $1$ (omtrent $1{,}1$). Til slutt er $3{,}1^2=9{,}61\\lt 10$, så $3{,}1\\lt\\sqrt{10}$.<br><br><em>Vanlig feil:</em> å tro at $-\\dfrac{\\pi}{3}$ er større enn $-1$. Tallet $\\dfrac{\\pi}{3}$ er større enn $1$, så $-\\dfrac{\\pi}{3}$ ligger lenger til venstre på tallinja.<br><br><strong>Svar:</strong> $-\\dfrac{\\pi}{3}\\lt(-1)^7\\lt 2^{-3}\\lt\\dfrac{\\pi^2}{9}\\lt 3{,}1\\lt\\sqrt{10}$",
      ],
    ),
  ],
  "2B": [
    o(
      "2B-S1", 2,
      "Bestem tallene $m$ og $n$ slik at likningen blir en identitet, altså gjelder for alle verdier av bokstavene.<br><br><strong>a)</strong> $(x+5)^2-(x+3)^2=mx+n$<br><br><strong>b)</strong> $(x+3)(x-3)-(x-2)(x+2)=mx+n$<br><br><strong>c)</strong> $(2a+b)^2-(2a-b)^2=m\\cdot ab+n$",
      "Regn ut venstre side med kvadratsetningene, og sett parentes rundt det som står etter minustegnet. Sammenlign så tallet foran $x$ (eller $ab$) og konstantleddet på begge sider.",
      [
        "<strong>a)</strong> $(x+5)^2-(x+3)^2=x^2+10x+25-(x^2+6x+9)=4x+16$. Tallet foran $x$ gir $m=4$, og konstantleddet gir $n=16$.<br><strong>Svar:</strong> $m=4$ og $n=16$",
        "<strong>b)</strong> $(x+3)(x-3)-(x-2)(x+2)=x^2-9-(x^2-4)=-5$. Det er ikke noe $x$-ledd igjen, så $m=0$, og $n=-5$.<br><strong>Svar:</strong> $m=0$ og $n=-5$",
        "<strong>c)</strong> $(2a+b)^2-(2a-b)^2=4a^2+4ab+b^2-(4a^2-4ab+b^2)=8ab$. Altså er $m=8$ og $n=0$. Kontroll med $a=b=1$: $9-1=8$ og $8\\cdot 1+0=8$.<br><br><em>Vanlig feil:</em> å glemme parentesen, slik at bare det første leddet i det andre kvadratet skifter fortegn.<br><br><strong>Svar:</strong> $m=8$ og $n=0$",
      ],
    ),
  ],
  "2F": [
    o(
      "2F-S1", 2,
      "<strong>Python.</strong> Linjene i hvert program er stokket. Skriv programmet med linjene i riktig rekkefølge og med riktige innrykk.<br><br><strong>a)</strong> Programmet skal skrive ut $3, 6, 9, \\ldots, 30$, ett tall på hver linje.<br><br><pre class=\"prog-code\"><code>    print(t)<br>t = 0<br>while t &lt; 30:<br>    t = t + 3</code></pre><br><strong>b)</strong> Programmet skal finne hvor mange ganger vi må doble tallet $1$ for å få et tall større enn $1000$. Til slutt skal det skrive ut antall doblinger og tallet.<br><br><pre class=\"prog-code\"><code>print(antall, tall)<br>    tall = 2*tall<br>antall = 0<br>while tall &lt;= 1000:<br>tall = 1<br>    antall = antall + 1</code></pre><br><strong>c)</strong> Hva skriver programmet i b) ut?<br><br><strong>d)</strong> Hva skjer hvis linja <code>tall = 1</code> får innrykk og flyttes til å bli første linje i løkka?",
      "Startverdier står før løkka. Linjene som skal gjentas, har innrykk under <code>while</code>. Skal alle verdiene skrives ut, står <code>print</code> i løkka. Skal bare sluttsvaret skrives ut, står den etter løkka.",
      [
        "<strong>a)</strong> Startverdien <code>t = 0</code> står først. Første tall som skal skrives ut, er $3$, så <code>t</code> må økes før utskriften.<pre class=\"prog-code\"><code>t = 0<br>while t &lt; 30:<br>    t = t + 3<br>    print(t)</code></pre>Når <code>t</code> er $27$, er betingelsen sann, og $30$ skrives ut. Så er <code>t &lt; 30</code> usann.<br><strong>Svar:</strong> programmet over",
        "<strong>b)</strong> Startverdiene <code>tall = 1</code> og <code>antall = 0</code> står først. Doblingen og telleren står i løkka, og bare sluttsvaret skrives ut, så <code>print</code> står etter løkka.<pre class=\"prog-code\"><code>tall = 1<br>antall = 0<br>while tall &lt;= 1000:<br>    tall = 2*tall<br>    antall = antall + 1<br>print(antall, tall)</code></pre>De to linjene i løkka kan bytte plass uten at svaret endres.<br><strong>Svar:</strong> programmet over",
        "<strong>c)</strong> <code>tall</code> blir $2, 4, 8, \\ldots, 512, 1024$. Etter $10$ doblinger er <code>tall</code> $1024$, og da er <code>tall &lt;= 1000</code> usann.<br><strong>Svar:</strong> <code>10 1024</code>",
        "<strong>d)</strong> Da settes <code>tall</code> tilbake til $1$ i starten av hver runde og blir aldri større enn $2$. Betingelsen er alltid sann, og løkka går for alltid.<br><br><em>Vanlig feil:</em> å sette en startverdi inni løkka. Startverdier skal stå før <code>while</code>.<br><br><strong>Svar:</strong> Løkka stopper aldri.",
      ],
    ),
    o(
      "2F-S2", 3,
      "Figur $n$ består av to like trekanttall $T_n$ satt sammen til et rektangel med $n$ rader og $n+1$ prikker i hver rad, og i tillegg en søyle med $n$ prikker. Trekanttallene er $T_n=\\dfrac{n(n+1)}{2}$.<br><br><strong>a)</strong> Finn antall prikker $S_1$, $S_2$, $S_3$ og $S_4$.<br><br><strong>b)</strong> Vis at $S_n=n(n+2)$.<br><br><strong>c)</strong> Vis at $S_n+1=(n+1)^2$.<br><br><strong>d)</strong> Vis at $S_{n+3}-S_n=6n+15$.<br><br><strong>e)</strong> Hvilken figur har $168$ prikker?",
      "$S_n=2T_n+n$. Når indeksen er $n+3$, bytter du hver $n$ med $(n+3)$.",
      [
        "<strong>a)</strong> $S_n=2T_n+n$: $S_1=2\\cdot 1+1=3$, $S_2=2\\cdot 3+2=8$, $S_3=2\\cdot 6+3=15$ og $S_4=2\\cdot 10+4=24$.<br><strong>Svar:</strong> $3$, $8$, $15$ og $24$",
        "<strong>b)</strong> $S_n=2\\cdot\\dfrac{n(n+1)}{2}+n=n(n+1)+n=n^2+2n=n(n+2)$.<br><strong>Svar:</strong> $S_n=n(n+2)$",
        "<strong>c)</strong> $S_n+1=n^2+2n+1=(n+1)^2$ etter første kvadratsetning.<br><strong>Svar:</strong> $S_n+1=(n+1)^2$",
        "<strong>d)</strong> $S_{n+3}=(n+3)(n+5)=n^2+8n+15$. Da er $S_{n+3}-S_n=n^2+8n+15-(n^2+2n)=6n+15$. Kontroll med $n=1$: $S_4-S_1=24-3=21$ og $6+15=21$.<br><strong>Svar:</strong> $S_{n+3}-S_n=6n+15$",
        "<strong>e)</strong> $n(n+2)=168$ gir $n^2+2n-168=0$, og $n=\\dfrac{-2\\pm\\sqrt{4+672}}{2}=\\dfrac{-2\\pm 26}{2}$. Det gir $n=12$ eller $n=-14$. Figurnummeret er positivt.<br><br><em>Vanlig feil:</em> i d) å skrive $S_{n+3}=n(n+2)+3$. Hver $n$ skal byttes med $(n+3)$, så $S_{n+3}=(n+3)(n+5)$.<br><br><strong>Svar:</strong> figur $12$",
      ],
    ),
  ],
  "3B": [
    o(
      "3B-S1", 2,
      "Gi eksakte svar.<br><br><strong>a)</strong> En sirkel har omkrets $10\\pi$ cm. Finn radien og arealet.<br><br><strong>b)</strong> Radien i sirkelen fra a) halveres. Hva blir arealet nå?<br><br><strong>c)</strong> En sirkel har areal $12\\pi\\ \\text{cm}^2$. En annen sirkel har tre ganger så stort areal. Finn radien i begge sirklene. Hvor mange ganger større er den største radien?<br><br><strong>d)</strong> En sirkel har areal $16\\pi\\ \\text{cm}^2$. En annen sirkel har dobbelt så stor omkrets. Finn arealet av den andre sirkelen.",
      "Omkrets $O=2\\pi r$ og areal $A=\\pi r^2$. Blir radien $k$ ganger så stor, blir arealet $k^2$ ganger så stort.",
      [
        "<strong>a)</strong> $2\\pi r=10\\pi$ gir $r=5$. $A=\\pi\\cdot 5^2=25\\pi$.<br><strong>Svar:</strong> $r=5$ cm og $A=25\\pi\\ \\text{cm}^2$",
        "<strong>b)</strong> $r=2{,}5$ gir $A=\\pi\\cdot 2{,}5^2=6{,}25\\pi$. Det er $\\dfrac{1}{4}$ av $25\\pi$.<br><strong>Svar:</strong> $\\dfrac{25\\pi}{4}=6{,}25\\pi\\ \\text{cm}^2$",
        "<strong>c)</strong> $\\pi r^2=12\\pi$ gir $r=\\sqrt{12}=2\\sqrt{3}$. Den andre har areal $36\\pi$, så $R=\\sqrt{36}=6$. Forholdet er $\\dfrac{6}{2\\sqrt{3}}=\\dfrac{3}{\\sqrt{3}}=\\sqrt{3}$.<br><strong>Svar:</strong> $2\\sqrt{3}$ cm og $6$ cm. Radien er $\\sqrt{3}$ ganger så stor.",
        "<strong>d)</strong> $\\pi r^2=16\\pi$ gir $r=4$. Dobbel omkrets betyr dobbel radius, $r=8$, og $A=\\pi\\cdot 8^2=64\\pi$.<br><br><em>Vanlig feil:</em> å tro at dobbel omkrets gir dobbelt areal. Arealet blir $2^2=4$ ganger så stort.<br><br><strong>Svar:</strong> $64\\pi\\ \\text{cm}^2$",
      ],
    ),
  ],
  "3C": [
    o(
      "3C-S1", 3,
      "<strong>Python.</strong> Programmet skal løse andregradslikningen $ax^2+bx+c=0$.<br><br><pre class=\"prog-code\"><code>from math import sqrt<br>a = float(input(\"a = \"))<br>b = float(input(\"b = \"))<br>c = float(input(\"c = \"))<br>D = b**2 - 4*a*c<br>x1 = (-b + sqrt(D))/(2*a)<br>x2 = (-b - sqrt(D))/(2*a)<br>print(\"x =\", x1, \"og x =\", x2)</code></pre><br><strong>a)</strong> Hva skriver programmet ut når $a=1$, $b=-2$ og $c=-3$?<br><br><strong>b)</strong> Programmet gir feilmelding når $a=1$, $b=2$ og $c=5$. Forklar hvorfor.<br><br><strong>c)</strong> Endre programmet med <code>if</code> og <code>else</code> slik at det skriver «Ingen løsning» når likningen ikke har løsning.<br><br><strong>d)</strong> Utvid programmet med <code>elif</code> slik at det skriver ut bare én verdi når likningen har nøyaktig én løsning. Hva skriver programmet da ut når $a=1$, $b=-4$ og $c=4$?",
      "Regn ut $D=b^2-4ac$ for hånd. <code>sqrt</code> av et negativt tall gir feilmelding. $D\\gt 0$ gir to løsninger, $D=0$ én og $D\\lt 0$ ingen.",
      [
        "<strong>a)</strong> $D=(-2)^2-4\\cdot 1\\cdot(-3)=4+12=16$. Da er $x_1=\\dfrac{2+4}{2}=3$ og $x_2=\\dfrac{2-4}{2}=-1$.<br><strong>Svar:</strong> <code>x = 3.0 og x = -1.0</code>",
        "<strong>b)</strong> $D=2^2-4\\cdot 1\\cdot 5=-16$. Kvadratroten av et negativt tall finnes ikke, så <code>sqrt(D)</code> gir feilmelding. Likningen har ingen løsning.<br><strong>Svar:</strong> $D\\lt 0$, og <code>sqrt</code> av et negativt tall gir feil.",
        "<strong>c)</strong> Regningen med <code>sqrt</code> legges under <code>if D &gt;= 0:</code>:<pre class=\"prog-code\"><code>D = b**2 - 4*a*c<br>if D &gt;= 0:<br>    x1 = (-b + sqrt(D))/(2*a)<br>    x2 = (-b - sqrt(D))/(2*a)<br>    print(\"x =\", x1, \"og x =\", x2)<br>else:<br>    print(\"Ingen løsning\")</code></pre><strong>Svar:</strong> programmet over",
        "<strong>d)</strong> Med $D=0$ er $x=-\\dfrac{b}{2a}$.<pre class=\"prog-code\"><code>if D &gt; 0:<br>    x1 = (-b + sqrt(D))/(2*a)<br>    x2 = (-b - sqrt(D))/(2*a)<br>    print(\"x =\", x1, \"og x =\", x2)<br>elif D == 0:<br>    print(\"x =\", -b/(2*a))<br>else:<br>    print(\"Ingen løsning\")</code></pre>Med $a=1$, $b=-4$ og $c=4$ er $D=16-16=0$ og $x=\\dfrac{4}{2}=2$.<br><br><em>Vanlig feil:</em> å skrive <code>elif D = 0:</code>. Et vilkår må bruke <code>==</code>.<br><br><strong>Svar:</strong> <code>x = 2.0</code>",
      ],
    ),
    o(
      "3C-S2", 2,
      "Et bilde med ramme er $30$ cm bredt og $20$ cm høyt. Rammen er like bred, $x$ cm, på alle fire sider.<br><br><strong>a)</strong> Vis at arealet av rammen er $A(x)=100x-4x^2$.<br><br><strong>b)</strong> Rammen har areal $184\\ \\text{cm}^2$. Finn $x$. Forklar hvorfor én av løsningene ikke kan brukes.<br><br><strong>c)</strong> Kan rammen ha arealet $700\\ \\text{cm}^2$? Begrunn svaret.",
      "Arealet av rammen er hele arealet minus bildet inni. Bildet inni er $(30-2x)$ cm bredt og $(20-2x)$ cm høyt.",
      [
        "<strong>a)</strong> Hele arealet er $30\\cdot 20=600$. Bildet inni har areal $(30-2x)(20-2x)=600-100x+4x^2$. Rammen: $600-(600-100x+4x^2)=100x-4x^2$.<br><strong>Svar:</strong> $A(x)=100x-4x^2$",
        "<strong>b)</strong> $100x-4x^2=184$ gir $4x^2-100x+184=0$, altså $x^2-25x+46=0$. $x=\\dfrac{25\\pm\\sqrt{625-184}}{2}=\\dfrac{25\\pm 21}{2}$, så $x=23$ eller $x=2$. Med $x=23$ blir høyden inni $20-46\\lt 0$, så den forkastes.<br><strong>Svar:</strong> $x=2$ cm",
        "<strong>c)</strong> $100x-4x^2=700$ gir $x^2-25x+175=0$. $D=625-700=-75\\lt 0$, så likningen har ingen løsning. Hele bildet med ramme er dessuten bare $600\\ \\text{cm}^2$.<br><br><em>Vanlig feil:</em> å skrive bildet inni som $(30-x)(20-x)$. Rammen tar $x$ på <em>begge</em> sider.<br><br><strong>Svar:</strong> Nei.",
      ],
    ),
  ],
  "3D": [
    o(
      "3D-S1", 3,
      "<strong>a)</strong> Vis at likningen $x^2-2x+k=0$ har løsningene $x=1\\pm\\sqrt{1-k}$.<br><br><strong>b)</strong> For hvilke verdier av $k$ har likningen i a) to løsninger, én løsning og ingen løsning?<br><br><strong>c)</strong> Vis at likningen $2x^2+4x-2k=0$ har løsningene $x=-1\\pm\\sqrt{1+k}$.<br><br><strong>d)</strong> Bestem $k$ slik at $x=1$ er en løsning av likningen i c). Finn den andre løsningen.",
      "Del på en felles faktor først hvis det går. Ta kvadrattallet $4$ ut av rota: $\\sqrt{4(\\ldots)}=2\\sqrt{\\ldots}$.",
      [
        "<strong>a)</strong> $a=1$, $b=-2$ og $c=k$: $x=\\dfrac{2\\pm\\sqrt{4-4k}}{2}=\\dfrac{2\\pm 2\\sqrt{1-k}}{2}=1\\pm\\sqrt{1-k}$.<br><strong>Svar:</strong> vist",
        "<strong>b)</strong> Tallet under rota, $1-k$, avgjør. To løsninger når $1-k\\gt 0$, altså $k\\lt 1$. Én løsning ($x=1$) når $k=1$. Ingen løsning når $k\\gt 1$.<br><strong>Svar:</strong> to når $k\\lt 1$, én når $k=1$, ingen når $k\\gt 1$",
        "<strong>c)</strong> Vi deler på $2$: $x^2+2x-k=0$, så $a=1$, $b=2$ og $c=-k$. Da er $x=\\dfrac{-2\\pm\\sqrt{4+4k}}{2}=\\dfrac{-2\\pm 2\\sqrt{1+k}}{2}=-1\\pm\\sqrt{1+k}$.<br><strong>Svar:</strong> vist",
        "<strong>d)</strong> $x=1$ gir $2+4-2k=0$, så $k=3$. Da er $x=-1\\pm\\sqrt{4}=-1\\pm 2$, altså $1$ og $-3$.<br><br><em>Vanlig feil:</em> å skrive $\\sqrt{4+4k}=2+2\\sqrt{k}$. Kvadratroten kan ikke tas ledd for ledd.<br><br><strong>Svar:</strong> $k=3$, og den andre løsningen er $x=-3$.",
      ],
    ),
    o(
      "3D-S2", 2,
      "En bonde har $360$ m gjerde. Hun lager en rektangulær innhegning langs en låvevegg, slik at veggen er den ene langsiden og ikke trenger gjerde. Innhegningen deles i tre like store deler med to skillegjerder som står vinkelrett på veggen. Bredden (avstanden ut fra veggen) er $x$ meter, og langsiden er $L$ meter.<br><br><strong>a)</strong> Vis at $L=360-4x$.<br><br><strong>b)</strong> Vis at arealet er $A(x)=360x-4x^2$.<br><br><strong>c)</strong> Arealet skal være $8000\\ \\text{m}^2$. Hvilke mål kan innhegningen ha?<br><br><strong>d)</strong> Hva er det største arealet bonden kan få, og hvilke mål har innhegningen da?",
      "Tell gjerdestykkene: fire stykker har lengde $x$ (to ender og to skillegjerder), og ett har lengde $L$.",
      [
        "<strong>a)</strong> $4x+L=360$ gir $L=360-4x$.<br><strong>Svar:</strong> vist",
        "<strong>b)</strong> $A(x)=x\\cdot L=x(360-4x)=360x-4x^2$.<br><strong>Svar:</strong> vist",
        "<strong>c)</strong> $360x-4x^2=8000$ gir $x^2-90x+2000=0$. $x=\\dfrac{90\\pm\\sqrt{8100-8000}}{2}=\\dfrac{90\\pm 10}{2}$, så $x=50$ eller $x=40$. $x=50$ gir $L=160$, og $x=40$ gir $L=200$.<br><strong>Svar:</strong> $50$ m × $160$ m eller $40$ m × $200$ m",
        "<strong>d)</strong> $a=-4\\lt 0$, så grafen har toppunkt. $x=-\\dfrac{360}{2\\cdot(-4)}=45$ og $A(45)=360\\cdot 45-4\\cdot 45^2=16\\,200-8100=8100$. Da er $L=360-180=180$.<br><br><em>Vanlig feil:</em> å bruke $4x+2L=360$. Veggen er den ene langsiden, så det er bare ett gjerdestykke med lengde $L$.<br><br><strong>Svar:</strong> $8100\\ \\text{m}^2$, med mål $45$ m × $180$ m",
      ],
    ),
  ],
};
