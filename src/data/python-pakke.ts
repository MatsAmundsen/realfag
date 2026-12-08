import type { Oppgave } from "./types";

function o(id: string, niva: 1 | 2 | 3 | 4, tekst: string, hint: string, steg: string[]): Oppgave {
  return { id, tittel: `Oppgave ${id}`, tekst, bilde: null, hint, fasit: null, fasitSteg: steg, starter: "", niva, utenforPosisjon: true };
}

export type PyGruppe = { id: string; tittel: string; beskrivelse: string; oppgaver: Oppgave[] };

/**
 * «Python til prøven» (fase 4, desember 2026): kommandoark, metode for å lese kode for hånd og
 * 32 oppgaver i åtte grupper, hver gruppe fra nivå 1 til nivå 4 (prøvenivå). Vises på /programmering.
 * Generert av matteguiden-1t/analyse-jul-2026/python-pakke/gen_ts.py. All kode er kjørt og utskriften
 * sjekket i python-pakke/sjekk_pakke.py.
 */
export const PY_KOMMANDOARK = "<div class=\"py-ark\"><h3 id=\"py-kommandoark\">Kommandoark</h3><div class=\"brok-table-wrap\"><table class=\"brok-table\"><thead><tr><th>Hva</th><th>Kode</th><th>Husk</th></tr></thead><tbody><tr><td>Utskrift</td><td><code>print(\"Svar:\", x)</code></td><td>skriver tekst og verdier, med mellomrom mellom</td></tr><tr><td>Innlesing</td><td><code>x = float(input(\"x = \"))</code></td><td>input gir tekst; int() og float() gjør det om til tall</td></tr><tr><td>Regning</td><td><code>+  -  *  /  **</code></td><td>/ gir desimaltall, &#42;&#42; er potens: 2&#42;&#42;3 = 8</td></tr><tr><td>Heltallsdivisjon og rest</td><td><code>//  %</code></td><td>7 // 2 = 3 og 7 % 2 = 1</td></tr><tr><td>Sammenligning</td><td><code>==  !=  &lt;  &lt;=  &gt;  &gt;=</code></td><td>== er «lik», != er «ikke lik»</td></tr><tr><td>Valg</td><td><code>if …:  elif …:  else:</code></td><td>bare den første sanne grenen kjøres</td></tr><tr><td>Telleløkke</td><td><code>for k in range(a, b, steg):</code></td><td>k = a, a + steg, … og stopper før b</td></tr><tr><td>Vilkårsløkke</td><td><code>while betingelse:</code></td><td>gjentas så lenge betingelsen er sann</td></tr><tr><td>Kvadratrot og π</td><td><code>from math import sqrt, pi</code></td><td>sqrt(16) = 4.0; sqrt av negativt tall gir feil</td></tr><tr><td>Avrunding</td><td><code>round(x, 2)</code></td><td>runder av til 2 desimaler</td></tr><tr><td>Funksjon</td><td><code>def f(x):  return …</code></td><td>return gir verdien tilbake</td></tr></tbody></table></div><h3 id=\"py-sporingsmetode\">Slik leser du et program for hånd</h3><ol class=\"py-metode\"><li><strong>Les hele programmet.</strong> Finn startverdier, løkker og tester. Merk deg hvilke linjer som har innrykk.</li><li><strong>Lag en tabell.</strong> Én kolonne for hver variabel, og en kolonne for betingelsen hvis det er en while-løkke.</li><li><strong>Gå linje for linje.</strong> Skriv ny verdi hver gang en variabel endres. Bruk alltid den nyeste verdien.</li><li><strong>Test før hver runde.</strong> Sjekk betingelsen før løkka kjøres. Er den usann, hopper du til første linje uten innrykk.</li><li><strong>Skriv utskriften nøyaktig.</strong> Komma i print gir mellomrom, / gir desimaltall (6 / 2 gir 3.0), og tekst i anførselstegn skrives som den står.</li></ol><h3 id=\"py-feilmeldinger\">Vanlige feilmeldinger</h3><div class=\"brok-table-wrap\"><table class=\"brok-table\"><thead><tr><th>Feilmelding</th><th>Vanlig årsak</th></tr></thead><tbody><tr><td><code>SyntaxError</code></td><td>manglende kolon, komma eller parentes, eller = der det skal være ==</td></tr><tr><td><code>IndentationError</code></td><td>feil innrykk under if, else, for, while eller def</td></tr><tr><td><code>NameError</code></td><td>variabelen er brukt før den har fått verdi, eller pi/sqrt er ikke importert</td></tr><tr><td><code>TypeError</code></td><td>regning med tekst, for eksempel input uten float()</td></tr><tr><td><code>ValueError: math domain error</code></td><td>sqrt av et negativt tall</td></tr><tr><td><code>ZeroDivisionError</code></td><td>deling på null</td></tr></tbody></table></div></div>";

export const PY_GRUPPER: PyGruppe[] = [
  {
    id: "py-rekkefolge",
    tittel: "Kodelinjer i riktig rekkefølge",
    beskrivelse: "Linjene er stokket, og ofte er innrykkene fjernet. Spør deg selv: Hva må finnes før det kan brukes? Hva skal gjentas (innrykk under løkka)? Hva skal skje bare én gang til slutt?",
    oppgaver: [
      o(
        "PY-R1", 1,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Programmet skal regne ut og skrive ut arealet av et rektangel med lengde $6$ og bredde $4$. Linjene er stokket:<br><br><pre class=\"prog-code\"><code>print(\"Areal:\", A)<br>b = 4<br>A = l*b<br>l = 6</code></pre><br><br><strong>a)</strong> Skriv linjene i riktig rekkefølge.<br><br><strong>b)</strong> Hva skriver programmet ut?",
        "En variabel må ha fått en verdi før den kan brukes i en utregning. Utskriften kommer til slutt.",
        [
          "<strong>a)</strong> Lengden og bredden må ha verdier før arealet regnes ut:<pre class=\"prog-code\"><code>l = 6<br>b = 4<br>A = l*b<br>print(\"Areal:\", A)</code></pre>De to første linjene kan bytte plass.<br><strong>Svar:</strong> programmet over",
          "<strong>b)</strong> $A=6\\cdot 4=24$.<br><br><em>Vanlig feil:</em> å sette <code>A = l*b</code> først. Da finnes ikke <code>l</code> og <code>b</code> ennå, og Python gir <code>NameError</code>.<br><br><strong>Svar:</strong> <code>Areal: 24</code>",
        ],
      ),
      o(
        "PY-R2", 2,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Programmet skal regne ut summen $1^2+2^2+3^2+4^2+5^2$. Linjene er stokket, og innrykkene er fjernet:<br><br><pre class=\"prog-code\"><code>print(s)<br>s = s + k**2<br>s = 0<br>for k in range(1, 6):</code></pre><br><br><strong>a)</strong> Skriv programmet med riktig rekkefølge og riktige innrykk.<br><br><strong>b)</strong> Hva skriver programmet ut?<br><br><strong>c)</strong> Hva skrives ut hvis <code>print(s)</code> får samme innrykk som <code>s = s + k**2</code>?",
        "<code>range(1, 6)</code> gir tallene $1, 2, 3, 4, 5$. Det som skal gjentas, har innrykk under <code>for</code>-linja.",
        [
          "<strong>a)</strong> <pre class=\"prog-code\"><code>s = 0<br>for k in range(1, 6):<br>    s = s + k**2<br>print(s)</code></pre><br><strong>Svar:</strong> programmet over",
          "<strong>b)</strong> $1+4+9+16+25=55$.<br><strong>Svar:</strong> <code>55</code>",
          "<strong>c)</strong> Da skrives summen ut i hver runde: $1$, $5$, $14$, $30$ og $55$.<br><br><em>Vanlig feil:</em> å sette <code>s = 0</code> inni løkka. Da nullstilles summen i hver runde, og programmet skriver ut $25$.<br><br><strong>Svar:</strong> $1$, $5$, $14$, $30$ og $55$ på hver sin linje",
        ],
      ),
      o(
        "PY-R3", 3,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Programmet skal lese inn et tall og skrive om det er positivt, negativt eller null. Linjene er stokket, og innrykkene er fjernet:<br><br><pre class=\"prog-code\"><code>else:<br>print(\"Negativt\")<br>x = float(input(\"x = \"))<br>if x &gt; 0:<br>print(\"Null\")<br>elif x &lt; 0:<br>print(\"Positivt\")</code></pre><br><br><strong>a)</strong> Skriv programmet med riktig rekkefølge og riktige innrykk.<br><br><strong>b)</strong> Hva skriver programmet ut når brukeren skriver $-2$? Og når brukeren skriver $0$?",
        "Hver <code>print</code> hører til testen rett over seg. <code>else</code> tar alle tilfellene som er igjen, så den kommer sist.",
        [
          "<strong>a)</strong> <pre class=\"prog-code\"><code>x = float(input(\"x = \"))<br>if x &gt; 0:<br>    print(\"Positivt\")<br>elif x &lt; 0:<br>    print(\"Negativt\")<br>else:<br>    print(\"Null\")</code></pre><br><strong>Svar:</strong> programmet over",
          "<strong>b)</strong> For $-2$ er $x\\gt 0$ usann og $x\\lt 0$ sann. For $0$ er begge testene usanne, så <code>else</code> kjøres.<br><br><em>Vanlig feil:</em> å sette <code>else:</code> før <code>elif</code>. <code>else</code> må alltid stå sist i en slik kjede, ellers gir Python <code>SyntaxError</code>.<br><br><strong>Svar:</strong> <code>Negativt</code> og <code>Null</code>",
        ],
      ),
      o(
        "PY-R4", 4,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Programmet skal finne det første trekanttallet som er større enn $100$, og skrive ut nummeret og tallet. Trekanttallene er $1, 3, 6, 10, \\ldots$, og $T_n=T_{n-1}+n$. Linjene er stokket, og innrykkene er fjernet. <strong>Én av linjene skal ikke være med.</strong><br><br><pre class=\"prog-code\"><code>T = T + n<br>print(n, T)<br>n = 0<br>T = n*n<br>while T &lt;= 100:<br>T = 0<br>n = n + 1</code></pre><br><br><strong>a)</strong> Hvilken linje skal ikke være med? Skriv programmet med riktig rekkefølge og riktige innrykk.<br><br><strong>b)</strong> Hva skriver programmet ut? Bruk at $T_n=\\dfrac{n(n+1)}{2}$ for å kontrollere.<br><br><strong>c)</strong> Hva skrives ut hvis <code>T = T + n</code> og <code>n = n + 1</code> bytter plass?",
        "Først øker vi nummeret $n$, så legger vi $n$ til $T$. Løkka går så lenge $T\\le 100$.",
        [
          "<strong>a)</strong> <code>T = n*n</code> gir kvadrattall, ikke trekanttall, så den skal ikke være med.<pre class=\"prog-code\"><code>n = 0<br>T = 0<br>while T &lt;= 100:<br>    n = n + 1<br>    T = T + n<br>print(n, T)</code></pre><br><strong>Svar:</strong> <code>T = n*n</code> skal ikke være med",
          "<strong>b)</strong> $T_{13}=\\dfrac{13\\cdot 14}{2}=91\\le 100$, så løkka fortsetter. $T_{14}=\\dfrac{14\\cdot 15}{2}=105\\gt 100$, så løkka stopper med $n=14$.<br><strong>Svar:</strong> <code>14 105</code>",
          "<strong>c)</strong> Da legges den gamle verdien av $n$ til, så $T$ blir $0, 0, 1, 3, 6, \\ldots$ Når $T=105$, er $n$ allerede økt til $15$.<br><br><em>Vanlig feil:</em> å skrive <code>while T &lt; 100:</code>. Her gir det samme svar, men hvis et trekanttall hadde vært nøyaktig $100$, ville løkka stoppet for tidlig.<br><br><strong>Svar:</strong> <code>15 105</code>",
        ],
      ),
    ],
  },
  {
    id: "py-fyll-inn",
    tittel: "Fyll inn if, elif og else",
    beskrivelse: "Bestem først hvilke tilfeller programmet skal skille mellom. Skriv betingelsen med sammenligning (==, !=, <, <=, >, >=), og husk kolon og innrykk.",
    oppgaver: [
      o(
        "PY-F1", 1,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Programmet skal skrive «Bestått» når poengsummen er $40$ eller mer, og ellers «Ikke bestått».<br><br><pre class=\"prog-code\"><code>poeng = int(input(\"Poeng: \"))<br>if ________:<br>    print(\"Bestått\")<br>else:<br>    print(\"Ikke bestått\")</code></pre><br><br><strong>a)</strong> Hva skal stå på den stiplede linja?<br><br><strong>b)</strong> Hva skrives ut når poengsummen er $40$? Og når den er $39$?",
        "«$40$ eller mer» betyr større enn eller lik $40$.",
        [
          "<strong>a)</strong> Betingelsen er <code>poeng &gt;= 40</code>, så linja blir <code>if poeng &gt;= 40:</code>.<br><strong>Svar:</strong> <code>poeng &gt;= 40</code>",
          "<strong>b)</strong> $40\\ge 40$ er sant, og $39\\ge 40$ er usant.<br><br><em>Vanlig feil:</em> å skrive <code>poeng &gt; 40</code>. Da får eleven med nøyaktig $40$ poeng «Ikke bestått».<br><br><strong>Svar:</strong> <code>Bestått</code> og <code>Ikke bestått</code>",
        ],
      ),
      o(
        "PY-F2", 2,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Programmet skal skrive ut avstanden fra tallet $x$ til $0$ på tallinja, altså $x$ uten fortegn. Fyll inn de to stiplede linjene.<br><br><pre class=\"prog-code\"><code>x = float(input(\"x = \"))<br>if ________:<br>    ________<br>print(\"Avstanden til 0 er\", x)</code></pre><br><br><strong>a)</strong> Skriv de to linjene.<br><br><strong>b)</strong> Hva skrives ut når brukeren skriver $-3{,}5$? Og når brukeren skriver $2$?",
        "Bare negative tall må endres. Et negativt tall blir positivt når vi skifter fortegn: $-(-3{,}5)=3{,}5$.",
        [
          "<strong>a)</strong> <pre class=\"prog-code\"><code>if x &lt; 0:<br>    x = -x</code></pre><br><strong>Svar:</strong> <code>if x &lt; 0:</code> og <code>x = -x</code>",
          "<strong>b)</strong> $-3{,}5\\lt 0$, så $x$ blir $3{,}5$. For $x=2$ er testen usann, og $x$ er uendret. <code>float</code> gjør tallet til et desimaltall, så $2$ skrives som <code>2.0</code>.<br><br><em>Vanlig feil:</em> å skrive <code>x == -x</code>. Det er en sammenligning, ikke en tilordning, så <code>x</code> blir ikke endret.<br><br><strong>Svar:</strong> <code>Avstanden til 0 er 3.5</code> og <code>Avstanden til 0 er 2.0</code>",
        ],
      ),
      o(
        "PY-F3", 3,
        "<em>Løs uten datamaskin, slik som på prøven.</em> En svømmehall har disse prisene: under $16$ år betaler $60$ kr, fra $16$ til og med $66$ år betaler $120$ kr, og fra $67$ år betaler $80$ kr.<br><br><pre class=\"prog-code\"><code>alder = int(input(\"Alder: \"))<br>if alder &lt; 16:<br>    pris = 60<br>________:<br>    pris = 120<br>________:<br>    pris = 80<br>print(\"Pris:\", pris, \"kr\")</code></pre><br><br><strong>a)</strong> Fyll inn de to stiplede linjene.<br><br><strong>b)</strong> Hva skrives ut for alderen $16$? Og for $67$?<br><br><strong>c)</strong> Hvorfor ville det vært feil å starte med <code>if alder &lt;= 66:</code>?",
        "Python sjekker testene ovenfra og kjører bare den første som er sann. Når vi kommer til <code>elif</code>, vet vi allerede at alderen er minst $16$.",
        [
          "<strong>a)</strong> <pre class=\"prog-code\"><code>elif alder &lt;= 66:<br>else:</code></pre><br><strong>Svar:</strong> <code>elif alder &lt;= 66:</code> og <code>else:</code>",
          "<strong>b)</strong> $16\\lt 16$ er usant, og $16\\le 66$ er sant, så prisen blir $120$. For $67$ er begge testene usanne, så <code>else</code> gir $80$.<br><strong>Svar:</strong> <code>Pris: 120 kr</code> og <code>Pris: 80 kr</code>",
          "<strong>c)</strong> Da ville også barn under $16$ få $120$ kr, fordi $10\\le 66$ er sant og den første sanne testen vinner.<br><br><em>Vanlig feil:</em> å skrive <code>elif 16 &lt;= alder &lt;= 66:</code> og tro at det er nødvendig. Det virker, men delen <code>16 &lt;=</code> er allerede sikret av den første testen.<br><br><strong>Svar:</strong> barn ville fått feil pris",
        ],
      ),
      o(
        "PY-F4", 4,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Programmet skal løse likningen $ax+b=0$. Når $a\\ne 0$, er $x=-\\dfrac{b}{a}$. Når $a=0$, står det $b=0$, som enten gjelder for alle $x$ eller aldri.<br><br><pre class=\"prog-code\"><code>a = float(input(\"a = \"))<br>b = float(input(\"b = \"))<br>if ________:<br>    x = -b/a<br>    print(\"x =\", x)<br>________:<br>    print(\"Alle x er løsninger\")<br>else:<br>    print(\"Ingen løsning\")</code></pre><br><br><strong>a)</strong> Fyll inn de to stiplede linjene.<br><br><strong>b)</strong> Hva skrives ut for $a=2$ og $b=-6$, for $a=0$ og $b=0$, og for $a=0$ og $b=5$?<br><br><strong>c)</strong> Hva ville skjedd med $a=0$ og $b=5$ hvis programmet bare hadde linjene <code>x = -b/a</code> og <code>print(\"x =\", x)</code>?",
        "Vi kan bare dele på $a$ når $a\\ne 0$. I Python skrives «ikke lik» som <code>!=</code>.",
        [
          "<strong>a)</strong> <pre class=\"prog-code\"><code>if a != 0:<br>elif b == 0:</code></pre><br><strong>Svar:</strong> <code>if a != 0:</code> og <code>elif b == 0:</code>",
          "<strong>b)</strong> $x=-\\dfrac{-6}{2}=3$. Når $a=0$ og $b=0$, står det $0=0$, som er sant for alle $x$. Når $a=0$ og $b=5$, står det $5=0$, som aldri er sant.<br><strong>Svar:</strong> <code>x = 3.0</code>, <code>Alle x er løsninger</code> og <code>Ingen løsning</code>",
          "<strong>c)</strong> Da ville Python prøve å dele på $0$ og stoppe med <code>ZeroDivisionError</code>.<br><br><em>Vanlig feil:</em> å skrive <code>elif b = 0:</code> med ett likhetstegn. I en test skal det stå <code>==</code>.<br><br><strong>Svar:</strong> <code>ZeroDivisionError</code>: deling på null",
        ],
      ),
    ],
  },
  {
    id: "py-sporing",
    tittel: "Sporingstabell for løkker",
    beskrivelse: "Lag én kolonne for hver variabel og én rad for hver runde. Test betingelsen før hver runde, og skriv ned de nye verdiene etter hver linje som endrer dem.",
    oppgaver: [
      o(
        "PY-S1", 1,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Les programmet.<br><br><pre class=\"prog-code\"><code>s = 0<br>for i in range(1, 5):<br>    s = s + i<br>print(s)</code></pre><br><br><strong>a)</strong> Fyll ut tabellen med verdien til <code>s</code> etter hver runde.<div class=\"brok-table-wrap\"><table class=\"brok-table\"><thead><tr><th>Runde</th><th><code>i</code></th><th><code>s</code></th></tr></thead><tbody><tr><td>start</td><td>–</td><td>$0$</td></tr><tr><td>$1$</td><td>$1$</td><td></td></tr><tr><td>$2$</td><td>$2$</td><td></td></tr><tr><td>$3$</td><td></td><td></td></tr><tr><td>$4$</td><td></td><td></td></tr></tbody></table></div><br><br><strong>b)</strong> Hva skriver programmet ut?",
        "<code>range(1, 5)</code> gir $1, 2, 3, 4$. Det siste tallet, $5$, er ikke med.",
        [
          "<strong>a)</strong> <div class=\"brok-table-wrap\"><table class=\"brok-table\"><thead><tr><th>Runde</th><th><code>i</code></th><th><code>s</code></th></tr></thead><tbody><tr><td>start</td><td>–</td><td>$0$</td></tr><tr><td>$1$</td><td>$1$</td><td>$1$</td></tr><tr><td>$2$</td><td>$2$</td><td>$3$</td></tr><tr><td>$3$</td><td>$3$</td><td>$6$</td></tr><tr><td>$4$</td><td>$4$</td><td>$10$</td></tr></tbody></table></div><br><strong>Svar:</strong> tabellen over",
          "<strong>b)</strong> Utskriften kommer etter løkka, så bare sluttverdien skrives ut.<br><br><em>Vanlig feil:</em> å ta med $5$ i løkka. <code>range(1, 5)</code> stopper før $5$.<br><br><strong>Svar:</strong> <code>10</code>",
        ],
      ),
      o(
        "PY-S2", 2,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Les programmet.<br><br><pre class=\"prog-code\"><code>x = 3<br>n = 0<br>while x &lt; 50:<br>    x = 2*x<br>    n = n + 1<br>print(n, x)</code></pre><br><br><strong>a)</strong> Lag en sporingstabell med kolonnene <code>x &lt; 50</code>, <code>x</code> og <code>n</code>.<br><br><strong>b)</strong> Hva skriver programmet ut?<br><br><strong>c)</strong> Hva betyr tallet n i utskriften?",
        "Testen $x\\lt 50$ sjekkes før hver runde. Når testen er usann, hopper Python til linja etter løkka.",
        [
          "<strong>a)</strong> <div class=\"brok-table-wrap\"><table class=\"brok-table\"><thead><tr><th><code>x &lt; 50</code></th><th><code>x</code></th><th><code>n</code></th></tr></thead><tbody><tr><td>start</td><td>$3$</td><td>$0$</td></tr><tr><td>$3\\lt 50$, ja</td><td>$6$</td><td>$1$</td></tr><tr><td>$6\\lt 50$, ja</td><td>$12$</td><td>$2$</td></tr><tr><td>$12\\lt 50$, ja</td><td>$24$</td><td>$3$</td></tr><tr><td>$24\\lt 50$, ja</td><td>$48$</td><td>$4$</td></tr><tr><td>$48\\lt 50$, ja</td><td>$96$</td><td>$5$</td></tr><tr><td>$96\\lt 50$, nei</td><td>stopp</td><td></td></tr></tbody></table></div><br><strong>Svar:</strong> tabellen over",
          "<strong>b)</strong> Løkka stopper når $x=96$ og $n=5$.<br><strong>Svar:</strong> <code>5 96</code>",
          "<strong>c)</strong> $n$ teller hvor mange ganger tallet er doblet. Etter $5$ doblinger er tallet for første gang minst $50$.<br><br><em>Vanlig feil:</em> å stoppe ved $48$. Testen $48\\lt 50$ er sann, så løkka går én runde til.<br><br><strong>Svar:</strong> antall doblinger",
        ],
      ),
      o(
        "PY-S3", 3,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Les programmet.<br><br><pre class=\"prog-code\"><code>a = 1<br>b = 1<br>for k in range(5):<br>    c = a + b<br>    a = b<br>    b = c<br>    print(b)</code></pre><br><br><strong>a)</strong> Lag en sporingstabell med <code>a</code>, <code>b</code> og <code>c</code> for hver runde.<br><br><strong>b)</strong> Hva skriver programmet ut?<br><br><strong>c)</strong> Hva skrives ut hvis linjene <code>a = b</code> og <code>b = c</code> bytter plass?",
        "<code>range(5)</code> gir fem runder: $0, 1, 2, 3, 4$. Bruk alltid den nyeste verdien til en variabel.",
        [
          "<strong>a)</strong> <div class=\"brok-table-wrap\"><table class=\"brok-table\"><thead><tr><th>Runde</th><th><code>c</code></th><th><code>a</code></th><th><code>b</code></th></tr></thead><tbody><tr><td>start</td><td>–</td><td>$1$</td><td>$1$</td></tr><tr><td>$1$</td><td>$2$</td><td>$1$</td><td>$2$</td></tr><tr><td>$2$</td><td>$3$</td><td>$2$</td><td>$3$</td></tr><tr><td>$3$</td><td>$5$</td><td>$3$</td><td>$5$</td></tr><tr><td>$4$</td><td>$8$</td><td>$5$</td><td>$8$</td></tr><tr><td>$5$</td><td>$13$</td><td>$8$</td><td>$13$</td></tr></tbody></table></div><br><strong>Svar:</strong> tabellen over",
          "<strong>b)</strong> Hvert tall er summen av de to forrige.<br><strong>Svar:</strong> <code>2</code>, <code>3</code>, <code>5</code>, <code>8</code> og <code>13</code>",
          "<strong>c)</strong> Da blir <code>b</code> lik <code>c</code> først, og så blir <code>a</code> lik den nye <code>b</code>. Da er <code>a</code> og <code>b</code> like, og tallet dobles i hver runde.<br><br><em>Vanlig feil:</em> å bruke den gamle verdien av <code>a</code> når <code>a = b</code> allerede er kjørt. Tabellen hjelper deg å holde orden på hvilken verdi som gjelder.<br><br><strong>Svar:</strong> <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code> og <code>32</code>",
        ],
      ),
      o(
        "PY-S4", 4,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Les programmet. <code>n % 2</code> er resten når <code>n</code> deles på $2$, og <code>//</code> er heltallsdivisjon.<br><br><pre class=\"prog-code\"><code>n = 6<br>steg = 0<br>while n != 1:<br>    if n % 2 == 0:<br>        n = n // 2<br>    else:<br>        n = 3*n + 1<br>    steg = steg + 1<br>print(steg)</code></pre><br><br><strong>a)</strong> Lag en sporingstabell som viser <code>n</code> og <code>steg</code>.<br><br><strong>b)</strong> Hva skriver programmet ut?<br><br><strong>c)</strong> Programmet kjøres med startverdiene $n=1, 2, 3, 4, 5$ i stedet for $6$. Hvilken startverdi gir flest steg?",
        "Partall deles på $2$, oddetall ganges med $3$ og får $1$ lagt til. Linja <code>steg = steg + 1</code> har mindre innrykk enn <code>if</code> og <code>else</code>, så den kjøres i hver runde.",
        [
          "<strong>a)</strong> <div class=\"brok-table-wrap\"><table class=\"brok-table\"><thead><tr><th><code>n</code></th><th><code>steg</code></th></tr></thead><tbody><tr><td>$6$</td><td>$0$</td></tr><tr><td>$3$</td><td>$1$</td></tr><tr><td>$10$</td><td>$2$</td></tr><tr><td>$5$</td><td>$3$</td></tr><tr><td>$16$</td><td>$4$</td></tr><tr><td>$8$</td><td>$5$</td></tr><tr><td>$4$</td><td>$6$</td></tr><tr><td>$2$</td><td>$7$</td></tr><tr><td>$1$</td><td>$8$</td></tr></tbody></table></div><br><strong>Svar:</strong> tabellen over",
          "<strong>b)</strong> Når $n=1$, er <code>n != 1</code> usann, og løkka stopper etter $8$ steg.<br><strong>Svar:</strong> <code>8</code>",
          "<strong>c)</strong> $n=1$: $0$ steg. $n=2$: $2\\to 1$, $1$ steg. $n=3$: $3\\to 10\\to 5\\to 16\\to 8\\to 4\\to 2\\to 1$, $7$ steg. $n=4$: $2$ steg. $n=5$: $5\\to 16\\to 8\\to 4\\to 2\\to 1$, $5$ steg.<br><br><em>Vanlig feil:</em> å glemme å telle steget når <code>else</code>-delen kjøres. <code>steg = steg + 1</code> står utenfor <code>if</code>/<code>else</code> og kjøres alltid.<br><br><strong>Svar:</strong> $n=3$ gir flest steg, $7$",
        ],
      ),
    ],
  },
  {
    id: "py-utskrift",
    tittel: "Hva skriver programmet ut?",
    beskrivelse: "Regn ut uttrykkene slik Python gjør: ** før * og /, og / gir alltid desimaltall. Tekst i anførselstegn skrives ut som den står, mens et variabelnavn uten anførselstegn gir verdien.",
    oppgaver: [
      o(
        "PY-U1", 1,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Hva skriver programmet ut? Skriv én linje for hver print.<br><br><pre class=\"prog-code\"><code>a = 7<br>b = 2<br>print(a + b)<br>print(a * b)<br>print(a ** b)<br>print(a / b)</code></pre>",
        "<code>**</code> er potens, så <code>a ** b</code> betyr $7^2$. Deling med <code>/</code> gir alltid et desimaltall.",
        [
          "$7+2=9$, $7\\cdot 2=14$ og $7^2=49$.",
          "$7:2=3{,}5$, som Python skriver med punktum.<br><br><em>Vanlig feil:</em> å tro at <code>a ** b</code> betyr $7\\cdot 2$. To stjerner betyr potens.<br><br><strong>Svar:</strong> <code>9</code>, <code>14</code>, <code>49</code> og <code>3.5</code>",
        ],
      ),
      o(
        "PY-U2", 2,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Hva skriver programmet ut?<br><br><pre class=\"prog-code\"><code>navn = \"Ola\"<br>alder = 16<br>print(navn, \"er\", alder, \"år\")<br>print(\"Om 5 år:\", alder + 5)<br>print(\"alder\")</code></pre>",
        "Kommaene i <code>print</code> gir mellomrom i utskriften. Ord i anførselstegn er tekst, ikke variabler.",
        [
          "Første linje setter sammen verdiene med mellomrom: <code>Ola er 16 år</code>.",
          "$16+5=21$, så andre linje blir <code>Om 5 år: 21</code>.",
          "Siste linje har anførselstegn, så ordet skrives ut, ikke verdien.<br><br><em>Vanlig feil:</em> å tro at <code>print(\"alder\")</code> skriver ut $16$. Anførselstegnene gjør det til tekst.<br><br><strong>Svar:</strong> <code>Ola er 16 år</code>, <code>Om 5 år: 21</code> og <code>alder</code>",
        ],
      ),
      o(
        "PY-U3", 3,
        "<em>Løs uten datamaskin, slik som på prøven.</em> <code>range(start, stopp, steg)</code> starter på <code>start</code>, går med <code>steg</code> om gangen og stopper <em>før</em> <code>stopp</code>.<br><br><strong>a)</strong> Hva skriver programmet ut?<pre class=\"prog-code\"><code>for k in range(10, 0, -3):<br>    print(k)</code></pre><br><br><strong>b)</strong> Hva skriver programmet ut?<pre class=\"prog-code\"><code>t = 0<br>for k in range(1, 20, 4):<br>    t = t + k<br>print(t)</code></pre>",
        "Skriv opp tallene fra <code>range</code> først. Med negativt steg teller vi nedover.",
        [
          "<strong>a)</strong> Tallene er $10, 7, 4, 1$. Neste ville vært $-2$, men det er forbi $0$.<br><strong>Svar:</strong> <code>10</code>, <code>7</code>, <code>4</code> og <code>1</code>",
          "<strong>b)</strong> Tallene er $1, 5, 9, 13, 17$. Neste ville vært $21$, som er forbi $20$. Summen er $1+5+9+13+17=45$.<br><br><em>Vanlig feil:</em> å ta med stoppverdien. <code>range</code> stopper alltid før <code>stopp</code>.<br><br><strong>Svar:</strong> <code>45</code>",
        ],
      ),
      o(
        "PY-U4", 4,
        "<em>Løs uten datamaskin, slik som på prøven.</em> <code>n % 3 == 0</code> betyr at <code>n</code> er delelig med $3$, og <code>n % 2 != 0</code> betyr at <code>n</code> er et oddetall.<br><br><pre class=\"prog-code\"><code>for n in range(1, 31):<br>    if n % 3 == 0 and n % 2 != 0:<br>        print(n)</code></pre><br><br><strong>a)</strong> Hva skriver programmet ut?<br><br><strong>b)</strong> <code>and</code> byttes med <code>or</code>. Hvor mange tall skrives ut da? Begrunn uten å skrive opp alle.",
        "Med <code>and</code> må begge betingelsene være sanne. Med <code>or</code> holder det at én av dem er sann.",
        [
          "<strong>a)</strong> Tallene som er delelige med $3$, er $3, 6, 9, \\ldots, 30$. Av dem er oddetallene $3, 9, 15, 21, 27$.<br><strong>Svar:</strong> <code>3</code>, <code>9</code>, <code>15</code>, <code>21</code> og <code>27</code>",
          "<strong>b)</strong> Nå skrives alle oddetall ut, og i tillegg partallene som er delelige med $3$. Det er $15$ oddetall fra $1$ til $30$. Partallene som er delelige med $3$, er $6, 12, 18, 24, 30$, altså $5$. Til sammen $15+5=20$.<br><br><em>Vanlig feil:</em> å telle tall som er både oddetall og delelige med $3$ to ganger. Med <code>or</code> skrives hvert tall ut bare én gang.<br><br><strong>Svar:</strong> $20$ tall",
        ],
      ),
    ],
  },
  {
    id: "py-feil",
    tittel: "Finn og rett feilen",
    beskrivelse: "Syntaksfeil (manglende kolon, komma, parentes eller feil innrykk) stopper programmet før det starter. Logiske feil gir et program som kjører, men gir feil svar. Da hjelper en sporingstabell.",
    oppgaver: [
      o(
        "PY-E1", 1,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Programmet gir feilmelding.<br><br><pre class=\"prog-code\"><code>svar = 3*4<br>print(\"Svaret er\" svar)</code></pre><br><br><strong>a)</strong> Hva er feil?<br><br><strong>b)</strong> Skriv linja riktig, og finn utskriften.",
        "Når <code>print</code> skal skrive ut flere ting, skilles de med komma.",
        [
          "<strong>a)</strong> Det mangler komma mellom teksten og variabelen, så Python gir <code>SyntaxError</code>.<br><strong>Svar:</strong> manglende komma",
          "<strong>b)</strong> <code>print(\"Svaret er\", svar)</code>. Da er $3\\cdot 4=12$ med mellomrom foran.<br><br><em>Vanlig feil:</em> å sette <code>svar</code> inni anførselstegnene. Da skrives ordet «svar» ut i stedet for tallet.<br><br><strong>Svar:</strong> <code>Svaret er 12</code>",
        ],
      ),
      o(
        "PY-E2", 2,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Programmet skal skrive om et tall er partall eller oddetall, men det har tre feil.<br><br><pre class=\"prog-code\"><code>x = int(input(\"x = \"))<br>if x % 2 = 0<br>    print(\"Partall\")<br>else:<br>    print(\"Oddetall\"</code></pre><br><br><strong>a)</strong> Finn de tre feilene, og skriv programmet riktig.<br><br><strong>b)</strong> Hva skriver det rettede programmet ut når brukeren skriver $7$?",
        "Se etter: likhetstegn i en test, kolon etter if, og parenteser som er åpnet men ikke lukket.",
        [
          "<strong>a)</strong> 1) I en test skal det stå <code>==</code>, ikke <code>=</code>. 2) Det mangler kolon etter if-linja. 3) Siste linje mangler sluttparentes.<pre class=\"prog-code\"><code>x = int(input(\"x = \"))<br>if x % 2 == 0:<br>    print(\"Partall\")<br>else:<br>    print(\"Oddetall\")</code></pre><br><strong>Svar:</strong> programmet over",
          "<strong>b)</strong> $7$ delt på $2$ gir resten $1$, så testen er usann.<br><br><em>Vanlig feil:</em> å rette bare den første feilen. Python melder én syntaksfeil om gangen, så sjekk hele programmet.<br><br><strong>Svar:</strong> <code>Oddetall</code>",
        ],
      ),
      o(
        "PY-E3", 3,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Programmet skal regne ut $1+2+3+\\cdots+10=55$. Det kjører uten feilmelding, men gir feil svar.<br><br><pre class=\"prog-code\"><code>for k in range(1, 10):<br>    s = 0<br>    s = s + k<br>print(s)</code></pre><br><br><strong>a)</strong> Hva skriver programmet ut?<br><br><strong>b)</strong> Forklar de to feilene, og skriv programmet riktig.",
        "Lag en sporingstabell for de to siste rundene. Hvilket tall er det siste i <code>range(1, 10)</code>?",
        [
          "<strong>a)</strong> <code>s</code> settes til $0$ i hver runde, så etter siste runde er $s=0+9=9$.<br><strong>Svar:</strong> <code>9</code>",
          "<strong>b)</strong> 1) <code>s = 0</code> må stå før løkka, ellers nullstilles summen hver gang. 2) <code>range(1, 10)</code> stopper på $9$, så det må stå <code>range(1, 11)</code>.<pre class=\"prog-code\"><code>s = 0<br>for k in range(1, 11):<br>    s = s + k<br>print(s)</code></pre><br><br><em>Vanlig feil:</em> å rette bare startverdien. Da blir svaret $45$, fordi $10$ fortsatt mangler.<br><br><strong>Svar:</strong> programmet over, som skriver ut <code>55</code>",
        ],
      ),
      o(
        "PY-E4", 4,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Programmet skal regne ut arealet av en sirkel med radius som brukeren skriver inn. Det gir feilmelding.<br><br><pre class=\"prog-code\"><code>r = input(\"Radius: \")<br>A = pi * r**2<br>print(\"Arealet er\", round(A, 2))</code></pre><br><br><strong>a)</strong> Python leser uttrykket <code>pi * r**2</code> fra venstre. Hvilken feilmelding kommer først, og hvorfor?<br><br><strong>b)</strong> Hvilken feilmelding kommer når den første feilen er rettet?<br><br><strong>c)</strong> Skriv programmet riktig, og finn utskriften når brukeren skriver $2$. Bruk $\\pi\\approx 3{,}14159$.",
        "<code>pi</code> finnes bare etter <code>from math import pi</code>. <code>input</code> gir alltid tekst, og med tekst kan Python ikke regne.",
        [
          "<strong>a)</strong> <code>pi</code> er ikke definert, så Python stopper med <code>NameError</code> før den kommer til <code>r</code>.<br><strong>Svar:</strong> <code>NameError</code>",
          "<strong>b)</strong> <code>r</code> er teksten <code>\"2\"</code>, og tekst kan ikke opphøyes i andre. Python gir <code>TypeError</code>.<br><strong>Svar:</strong> <code>TypeError</code>",
          "<strong>c)</strong> <pre class=\"prog-code\"><code>from math import pi<br>r = float(input(\"Radius: \"))<br>A = pi * r**2<br>print(\"Arealet er\", round(A, 2))</code></pre>$A=\\pi\\cdot 2^2=4\\pi\\approx 12{,}566$, som avrundes til to desimaler.<br><br><em>Vanlig feil:</em> å skrive <code>int(input(...))</code> når radien kan være et desimaltall. Da krasjer programmet for for eksempel $2{,}5$.<br><br><strong>Svar:</strong> <code>Arealet er 12.57</code>",
        ],
      ),
    ],
  },
  {
    id: "py-kvadratrot",
    tittel: "Kvadratrot og abc-formelen",
    beskrivelse: "sqrt finnes etter from math import sqrt og gir alltid desimaltall. Kvadratroten av et negativt tall gir ValueError: math domain error. Derfor må et program teste diskriminanten før det tar roten.",
    oppgaver: [
      o(
        "PY-K1", 1,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Hva skriver programmet ut?<br><br><pre class=\"prog-code\"><code>from math import sqrt<br>print(sqrt(49))<br>print(sqrt(2.25))<br>print(sqrt(0))</code></pre><br><br><strong>b)</strong> Hva skjer hvis vi legger til linja <code>print(sqrt(-4))</code>? Forklar.",
        "$\\sqrt{2{,}25}=1{,}5$, fordi $1{,}5^2=2{,}25$. Python skriver svaret som desimaltall med punktum.",
        [
          "$\\sqrt{49}=7$, $\\sqrt{2{,}25}=1{,}5$ og $\\sqrt{0}=0$. <code>sqrt</code> gir desimaltall.<br><strong>Svar:</strong> <code>7.0</code>, <code>1.5</code> og <code>0.0</code>",
          "<strong>b)</strong> Ingen reelle tall har kvadrat lik $-4$, så $\\sqrt{-4}$ er ikke definert. Python stopper med feilmelding.<br><br><em>Vanlig feil:</em> å svare $-2$. $(-2)^2=4$, ikke $-4$.<br><br><strong>Svar:</strong> <code>ValueError: math domain error</code>",
        ],
      ),
      o(
        "PY-K2", 2,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Programmet regner ut hypotenusen i en rettvinklet trekant.<br><br><pre class=\"prog-code\"><code>from math import sqrt<br>a = 6<br>b = 8<br>c = sqrt(a**2 + b**2)<br>print(\"Hypotenusen er\", c)</code></pre><br><br><strong>a)</strong> Hva skriver programmet ut?<br><br><strong>b)</strong> Hva ville blitt skrevet ut med <code>c = sqrt(a**2) + sqrt(b**2)</code>? Hvorfor er det feil?<br><br><strong>c)</strong> Endre programmet slik at det finner den andre kateten når hypotenusen er $13$ og den ene kateten er $5$. Hva skrives ut?",
        "Pytagoras: $c=\\sqrt{a^2+b^2}$. For en katet: $b=\\sqrt{c^2-a^2}$.",
        [
          "<strong>a)</strong> $\\sqrt{36+64}=\\sqrt{100}=10$.<br><strong>Svar:</strong> <code>Hypotenusen er 10.0</code>",
          "<strong>b)</strong> $\\sqrt{36}+\\sqrt{64}=6+8=14$. Roten av en sum er ikke summen av røttene.<br><strong>Svar:</strong> <code>Hypotenusen er 14.0</code>",
          "<strong>c)</strong> <pre class=\"prog-code\"><code>from math import sqrt<br>c = 13<br>a = 5<br>b = sqrt(c**2 - a**2)<br>print(\"Kateten er\", b)</code></pre>$\\sqrt{169-25}=\\sqrt{144}=12$.<br><br><em>Vanlig feil:</em> å skrive <code>sqrt(a**2 - c**2)</code>. Da blir tallet under roten negativt, og Python gir feilmelding.<br><br><strong>Svar:</strong> <code>Kateten er 12.0</code>",
        ],
      ),
      o(
        "PY-K3", 3,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Programmet skal løse $ax^2+bx+c=0$ med abc-formelen.<br><br><pre class=\"prog-code\"><code>from math import sqrt<br>a = 1<br>b = -5<br>c = 6<br>D = b**2 - 4*a*c<br>x1 = (-b + sqrt(D))/(2*a)<br>x2 = (-b - sqrt(D))/(2*a)<br>print(\"x =\", x1, \"og x =\", x2)</code></pre><br><br><strong>a)</strong> Hva skriver programmet ut?<br><br><strong>b)</strong> Hva skjer hvis vi bytter til $a=1$, $b=2$ og $c=5$? Forklar ved hjelp av $D$.<br><br><strong>c)</strong> Ola har skrevet <code>x1 = -b + sqrt(D)/2*a</code>. Hva får han for $x_1$ med tallene i programmet, og hva er feil?",
        "$D=b^2-4ac$. Python regner potens først, så ganging og deling fra venstre, og til slutt pluss og minus.",
        [
          "<strong>a)</strong> $D=25-24=1$, så $x_1=\\dfrac{5+1}{2}=3$ og $x_2=\\dfrac{5-1}{2}=2$.<br><strong>Svar:</strong> <code>x = 3.0 og x = 2.0</code>",
          "<strong>b)</strong> $D=4-20=-16\\lt 0$. Likningen har ingen løsning, og <code>sqrt(D)</code> av et negativt tall gir <code>ValueError</code>.<br><strong>Svar:</strong> feilmelding fordi $D\\lt 0$",
          "<strong>c)</strong> Python regner $5+\\dfrac{\\sqrt{1}}{2}\\cdot 1=5+0{,}5=5{,}5$. Hele telleren må ha parentes, og nevneren $2a$ må også ha parentes.<br><br><em>Vanlig feil:</em> å glemme parentesen rundt <code>2*a</code>. <code>/2*a</code> betyr «del på 2 og gang med a».<br><br><strong>Svar:</strong> $x_1=5{,}5$, fordi parentesene mangler",
        ],
      ),
      o(
        "PY-K4", 4,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Programmet undersøker likningen $x^2+kx+9=0$ for heltallene $k$ fra $-10$ til $10$.<br><br><pre class=\"prog-code\"><code>antall = 0<br>for k in range(-10, 11):<br>    D = k**2 - 4*1*9<br>    if D == 0:<br>        print(\"Én løsning for k =\", k)<br>    elif D &gt; 0:<br>        antall = antall + 1<br>print(\"To løsninger for\", antall, \"verdier av k\")</code></pre><br><br><strong>a)</strong> For hvilke $k$ er $D=0$? Regn for hånd.<br><br><strong>b)</strong> For hvilke heltall $k$ i intervallet er $D\\gt 0$?<br><br><strong>c)</strong> Hva skriver programmet ut?",
        "$D=k^2-36$. Løs $k^2=36$, og finn ut når $k^2$ er større enn $36$.",
        [
          "<strong>a)</strong> $k^2-36=0$ gir $k^2=36$, så $k=-6$ eller $k=6$.<br><strong>Svar:</strong> $k=-6$ og $k=6$",
          "<strong>b)</strong> $k^2\\gt 36$ når $k\\le -7$ eller $k\\ge 7$. I intervallet er det $-10, -9, -8, -7$ og $7, 8, 9, 10$, altså $8$ verdier.<br><strong>Svar:</strong> $8$ verdier",
          "<strong>c)</strong> Løkka går gjennom $k$ i stigende rekkefølge, så $-6$ skrives ut før $6$. Antallet skrives ut én gang til slutt.<br><br><em>Vanlig feil:</em> å tro at <code>range(-10, 11)</code> stopper på $11$. Den stopper på $10$, så $10$ er med og $11$ ikke.<br><br><strong>Svar:</strong> <code>Én løsning for k = -6</code>, <code>Én løsning for k = 6</code> og <code>To løsninger for 8 verdier av k</code>",
        ],
      ),
    ],
  },
  {
    id: "py-lokker",
    tittel: "Løkker: summer, figurtall og rente",
    beskrivelse: "En sum bygges opp med s = s + …, og et beløp med fast prosentvis vekst ganges med vekstfaktoren i hver runde. Bruk en for-løkke når du vet antall runder, og en while-løkke når du skal fortsette til noe er oppnådd.",
    oppgaver: [
      o(
        "PY-L1", 1,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Les programmet.<br><br><pre class=\"prog-code\"><code>for n in range(1, 6):<br>    print(n*(n + 1)//2)</code></pre><br><br><strong>a)</strong> Hva skriver programmet ut?<br><br><strong>b)</strong> Hva kalles disse tallene?",
        "Sett inn $n=1, 2, 3, 4, 5$ i $\\dfrac{n(n+1)}{2}$. <code>//</code> er heltallsdivisjon, så svaret blir et heltall.",
        [
          "<strong>a)</strong> $\\dfrac{1\\cdot 2}{2}=1$, $\\dfrac{2\\cdot 3}{2}=3$, $\\dfrac{3\\cdot 4}{2}=6$, $\\dfrac{4\\cdot 5}{2}=10$ og $\\dfrac{5\\cdot 6}{2}=15$.<br><strong>Svar:</strong> <code>1</code>, <code>3</code>, <code>6</code>, <code>10</code> og <code>15</code>",
          "<strong>b)</strong> Det er formelen for trekanttall.<br><br><em>Vanlig feil:</em> å regne $n\\cdot n+1$. Parentesen gjør at vi ganger $n$ med $(n+1)$.<br><br><strong>Svar:</strong> trekanttall",
        ],
      ),
      o(
        "PY-L2", 2,
        "<em>Vanlig kalkulator er tillatt.</em> Du setter $2000$ kr i banken med $5\\ \\%$ rente per år.<br><br><pre class=\"prog-code\"><code>belop = 2000<br>for aar in range(3):<br>    belop = belop * 1.05<br>print(round(belop, 2))</code></pre><br><br><strong>a)</strong> Hva betyr tallet $1{,}05$?<br><br><strong>b)</strong> Hva skriver programmet ut?<br><br><strong>c)</strong> Hvilke to tall må endres for å regne ut beløpet etter $10$ år med $4\\ \\%$ rente?",
        "Fast prosentvis vekst: ny verdi = gammel verdi $\\cdot$ vekstfaktor. <code>range(3)</code> gir tre runder.",
        [
          "<strong>a)</strong> Vekstfaktoren for $5\\ \\%$ økning: $1+\\dfrac{5}{100}=1{,}05$.<br><strong>Svar:</strong> vekstfaktoren",
          "<strong>b)</strong> $2000\\cdot 1{,}05^3=2315{,}25$.<br><strong>Svar:</strong> <code>2315.25</code>",
          "<strong>c)</strong> <code>range(3)</code> blir <code>range(10)</code>, og <code>1.05</code> blir <code>1.04</code>.<br><br><em>Vanlig feil:</em> å skrive <code>belop * 0.05</code>. Da får du bare renten, ikke det nye beløpet.<br><br><strong>Svar:</strong> <code>range(10)</code> og <code>1.04</code>",
        ],
      ),
      o(
        "PY-L3", 3,
        "<em>Vanlig kalkulator er tillatt.</em> Programmet finner hvor mange år det tar før $5000$ kr blir doblet med $6\\ \\%$ rente per år.<br><br><pre class=\"prog-code\"><code>belop = 5000<br>aar = 0<br>while belop &lt; 10000:<br>    belop = belop * 1.06<br>    aar = aar + 1<br>print(aar, round(belop))</code></pre><br><br><strong>a)</strong> Forklar hvorfor programmet bruker <code>while</code> og ikke <code>for</code>.<br><br><strong>b)</strong> Bruk kalkulatoren til å regne ut $1{,}06^{11}$ og $1{,}06^{12}$. Hva skriver programmet ut?",
        "Etter $n$ år er beløpet $5000\\cdot 1{,}06^n$. Beløpet er doblet når $1{,}06^n\\ge 2$.",
        [
          "<strong>a)</strong> Vi vet ikke på forhånd hvor mange år det tar. <code>while</code> fortsetter så lenge beløpet er under $10\\,000$ kr.<br><strong>Svar:</strong> antall runder er ukjent",
          "<strong>b)</strong> $1{,}06^{11}\\approx 1{,}898\\lt 2$ og $1{,}06^{12}\\approx 2{,}012\\ge 2$. Etter $12$ år er beløpet $5000\\cdot 1{,}06^{12}\\approx 10\\,061$ kr.<br><br><em>Vanlig feil:</em> å svare $11$. Etter $11$ år er beløpet ca. $9491$ kr, som fortsatt er under $10\\,000$.<br><br><strong>Svar:</strong> <code>12 10061</code>",
        ],
      ),
      o(
        "PY-L4", 4,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Programmet finner det første tallet $n$ slik at $1^2+2^2+\\cdots+n^2$ er større enn $1000$.<br><br><pre class=\"prog-code\"><code>s = 0<br>n = 0<br>while s &lt;= 1000:<br>    n = n + 1<br>    s = s + n**2<br>print(n, s)</code></pre><br><br><strong>a)</strong> Det oppgis at $1^2+2^2+\\cdots+n^2=\\dfrac{n(n+1)(2n+1)}{6}$. Regn ut summen for $n=13$ og $n=14$.<br><br><strong>b)</strong> Hva skriver programmet ut?<br><br><strong>c)</strong> Hvorfor er <code>n</code> etter løkka det <em>første</em> tallet som gir en sum over $1000$?",
        "Sett inn i formelen. Løkka stopper første gang testen $s\\le 1000$ er usann.",
        [
          "<strong>a)</strong> $\\dfrac{13\\cdot 14\\cdot 27}{6}=819$ og $\\dfrac{14\\cdot 15\\cdot 29}{6}=1015$.<br><strong>Svar:</strong> $819$ og $1015$",
          "<strong>b)</strong> Etter $13$ runder er $s=819\\le 1000$, så løkka fortsetter. Etter $14$ runder er $s=1015$, og løkka stopper.<br><strong>Svar:</strong> <code>14 1015</code>",
          "<strong>c)</strong> Testen sjekkes etter hver runde. Første gang summen er over $1000$, stopper løkka, og <code>n</code> endres ikke mer.<br><br><em>Vanlig feil:</em> å tro at løkka stopper etter runden der summen er nøyaktig $1000$. Testen er <code>s &lt;= 1000</code>, så den går videre også når $s=1000$.<br><br><strong>Svar:</strong> løkka stopper første gang summen er over $1000$",
        ],
      ),
    ],
  },
  {
    id: "py-funksjoner",
    tittel: "Funksjoner med def",
    beskrivelse: "def lager en funksjon. Verdien etter return er det funksjonen gir tilbake. Når funksjonen brukes, settes tallet i parentesen inn for variabelen.",
    oppgaver: [
      o(
        "PY-D1", 1,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Hva skriver programmet ut?<br><br><pre class=\"prog-code\"><code>def f(x):<br>    return 2*x + 3<br>print(f(4))<br>print(f(-1))</code></pre>",
        "$f(4)$ betyr at $x=4$ settes inn i $2x+3$.",
        [
          "$f(4)=2\\cdot 4+3=11$.",
          "$f(-1)=2\\cdot(-1)+3=1$.<br><br><em>Vanlig feil:</em> å regne $2\\cdot(-1)+3=-5$. $-2+3=1$.<br><br><strong>Svar:</strong> <code>11</code> og <code>1</code>",
        ],
      ),
      o(
        "PY-D2", 2,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Les programmet.<br><br><pre class=\"prog-code\"><code>def T(n):<br>    return n*(n + 1)//2<br>for n in range(1, 5):<br>    print(T(n) + T(n + 1))</code></pre><br><br><strong>a)</strong> Hva skriver programmet ut?<br><br><strong>b)</strong> Hva slags tall er dette? Vis at det gjelder for alle $n$.",
        "$T(n)$ er trekanttall nummer $n$. Skriv opp $T(1)$ til $T(5)$ først.",
        [
          "<strong>a)</strong> $T(1), \\ldots, T(5)$ er $1, 3, 6, 10, 15$. Summene er $1+3=4$, $3+6=9$, $6+10=16$ og $10+15=25$.<br><strong>Svar:</strong> <code>4</code>, <code>9</code>, <code>16</code> og <code>25</code>",
          "<strong>b)</strong> $T_n+T_{n+1}=\\dfrac{n(n+1)}{2}+\\dfrac{(n+1)(n+2)}{2}=\\dfrac{(n+1)(n+n+2)}{2}=\\dfrac{(n+1)\\cdot 2(n+1)}{2}=(n+1)^2$.<br><br><em>Vanlig feil:</em> å skrive <code>T(n) + 1</code> i stedet for <code>T(n + 1)</code>. Det første legger $1$ til svaret, det andre bruker neste trekanttall.<br><br><strong>Svar:</strong> kvadrattall, $(n+1)^2$",
        ],
      ),
      o(
        "PY-D3", 3,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Les programmet.<br><br><pre class=\"prog-code\"><code>def antall_losninger(a, b, c):<br>    D = b**2 - 4*a*c<br>    if D &gt; 0:<br>        return 2<br>    elif D == 0:<br>        return 1<br>    else:<br>        return 0<br>print(antall_losninger(1, -4, 4))<br>print(antall_losninger(2, 3, 5))<br>print(antall_losninger(1, 0, -9))</code></pre><br><br><strong>a)</strong> Hva skriver programmet ut?<br><br><strong>b)</strong> Skriv en linje som bruker funksjonen til å sjekke likningen $3x^2-6x+3=0$. Hva skrives ut?",
        "Regn ut D for hver likning. Når funksjonen kommer til return, avsluttes den med den verdien.",
        [
          "<strong>a)</strong> $D=16-16=0$ gir $1$. $D=9-40=-31$ gir $0$. $D=0+36=36$ gir $2$.<br><strong>Svar:</strong> <code>1</code>, <code>0</code> og <code>2</code>",
          "<strong>b)</strong> <code>print(antall_losninger(3, -6, 3))</code>. $D=36-36=0$.<br><br><em>Vanlig feil:</em> å sette argumentene i feil rekkefølge, for eksempel <code>antall_losninger(3, 3, -6)</code>. Rekkefølgen må være $a$, $b$, $c$.<br><br><strong>Svar:</strong> <code>1</code>",
        ],
      ),
      o(
        "PY-D4", 4,
        "<em>Løs uten datamaskin, slik som på prøven.</em> Programmet skal lage en verditabell for $f(x)=x^2-4x+3$.<br><br><pre class=\"prog-code\"><code>def f(x):<br>    return ________<br>for x in range(0, 6):<br>    print(x, f(x))</code></pre><br><br><strong>a)</strong> Hva skal stå på den stiplede linja?<br><br><strong>b)</strong> Hva skriver programmet ut?<br><br><strong>c)</strong> Bruk tabellen til å finne nullpunktene og bunnpunktet. Kontroller bunnpunktet med $x=-\\dfrac{b}{2a}$.<br><br><strong>d)</strong> Endre de to siste linjene slik at programmet bare skriver ut de $x$-verdiene der $f(x)=0$.",
        "I Python skrives $x^2$ som <code>x**2</code>, og gangetegnet kan ikke sløyfes: $4x$ skrives <code>4*x</code>.",
        [
          "<strong>a)</strong> <code>return x**2 - 4*x + 3</code><br><strong>Svar:</strong> <code>x**2 - 4*x + 3</code>",
          "<strong>b)</strong> <div class=\"brok-table-wrap\"><table class=\"brok-table\"><thead><tr><th><code>x</code></th><th><code>f(x)</code></th></tr></thead><tbody><tr><td>$0$</td><td>$3$</td></tr><tr><td>$1$</td><td>$0$</td></tr><tr><td>$2$</td><td>$-1$</td></tr><tr><td>$3$</td><td>$0$</td></tr><tr><td>$4$</td><td>$3$</td></tr><tr><td>$5$</td><td>$8$</td></tr></tbody></table></div><br><strong>Svar:</strong> én linje per $x$, for eksempel <code>2 -1</code>",
          "<strong>c)</strong> $f(1)=0$ og $f(3)=0$, så nullpunktene er $x=1$ og $x=3$. Tabellen er symmetrisk om $x=2$, og $f(2)=-1$ er minst. Kontroll: $x=-\\dfrac{-4}{2\\cdot 1}=2$.<br><strong>Svar:</strong> nullpunkter $1$ og $3$, bunnpunkt $(2,-1)$",
          "<strong>d)</strong> <pre class=\"prog-code\"><code>for x in range(0, 6):<br>    if f(x) == 0:<br>        print(x)</code></pre><br><br><em>Vanlig feil:</em> å skrive <code>return x^2 - 4x + 3</code>. I Python er <code>^</code> ikke potens, og <code>4x</code> gir <code>SyntaxError</code>.<br><br><strong>Svar:</strong> programmet over, som skriver ut <code>1</code> og <code>3</code>",
        ],
      ),
    ],
  },
];
