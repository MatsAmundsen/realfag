import type { Oppgave } from "./types";

function o(id: string, tekst: string, hint: string, steg: string[]): Oppgave {
  return { id, tittel: `Oppgave ${id}`, tekst, bilde: null, hint, fasit: null, fasitSteg: steg, starter: "" };
}

/**
 * Ekstraøvinger i kapittel 5–7: tre oppgaver per delkapittel (grunnleggende, middels, krevende), alle løsbare
 * for hånd eller med vanlig kalkulator. Matematikk og Python-utskrift er kontrollert i
 * matteguiden-1t/v2/sympy/sjekk_ekstra_kap5_7.py.
 */
export const EKSTRA_KAP5_7: Record<string, Oppgave[]> = {
  "5A": [
    o(
      "5A.11",
      "<em>Del 1 · uten hjelpemidler · Grunnleggende.</em> Løs likningssettet med addisjonsmetoden.<br>$$\\begin{cases}4x+3y=5\\\\ 2x-3y=7\\end{cases}$$<br><strong>a)</strong> Legg sammen likningene og finn $x$. Finn deretter $y$.<br><br><strong>b)</strong> Kontroller svaret i <em>begge</em> likningene.",
      "Tallene foran $y$ er $3$ og $-3$. Da forsvinner $y$ når du legger sammen venstresidene og høyresidene hver for seg.",
      [
        "<strong>a)</strong> $(4x+3y)+(2x-3y)=5+7\\;\\Rightarrow\\;6x=12\\;\\Rightarrow\\;x=2$<br>Sett inn i den første likningen: $4\\cdot 2+3y=5\\;\\Rightarrow\\;3y=5-8=-3\\;\\Rightarrow\\;y=-1$<br><em>Vanlig feil:</em> å flytte $8$ over uten å skifte fortegn, slik at man får $3y=13$.",
        "<strong>b)</strong> Første: $4\\cdot 2+3\\cdot(-1)=8-3=5$. Andre: $2\\cdot 2-3\\cdot(-1)=4+3=7$. Begge stemmer.<br><em>Vanlig feil:</em> å kontrollere bare i den likningen du satte inn i. Den stemmer alltid, så kontrollen sier ingenting.<br><strong>Svar:</strong> $x=2$ og $y=-1$",
      ],
    ),
    o(
      "5A.12",
      "<em>Del 1 · uten hjelpemidler · Middels.</em> Jonas skal løse settet<br>$$\\begin{cases}3x-2y=4\\\\ y=2x-3\\end{cases}$$<br>Han skriver $3x-2\\cdot 2x-3=4$ og får $x=-7$.<br><br><strong>a)</strong> Løs settet riktig med innsettingsmetoden.<br><br><strong>b)</strong> Forklar hvilken feil Jonas gjør.<br><br><strong>c)</strong> Vis ved innsetting at svaret til Jonas ikke kan være riktig.",
      "Når du setter inn et uttrykk med flere ledd for $y$, må uttrykket stå i parentes.",
      [
        "<strong>a)</strong> $3x-2(2x-3)=4\\;\\Rightarrow\\;3x-4x+6=4\\;\\Rightarrow\\;-x=-2\\;\\Rightarrow\\;x=2$<br>$y=2\\cdot 2-3=1$",
        "<strong>b)</strong> Jonas har glemt parentesen. Tallet $-2$ skal ganges med hele uttrykket $2x-3$, så $-2\\cdot(-3)=+6$. Uten parentes får han $-3$ i stedet for $+6$.<br><em>Vanlig feil:</em> å skrive $-2(2x-3)=-4x-6$. Minus ganger minus gir pluss, så det riktige er $-4x+6$.",
        "<strong>c)</strong> Med $x=-7$ gir den andre likningen $y=2\\cdot(-7)-3=-17$. I den første får vi $3\\cdot(-7)-2\\cdot(-17)=-21+34=13\\neq 4$.<br><strong>Svar:</strong> $x=2$ og $y=1$. Paret til Jonas passer ikke i den første likningen.",
      ],
    ),
    o(
      "5A.13",
      "<em>Del 1 · uten hjelpemidler · Krevende.</em> Vi har settet<br>$$\\begin{cases}kx+2y=6\\\\ 3x+(k+1)y=9\\end{cases}$$<br>der $k$ er et reelt tall.<br><br><strong>a)</strong> Vis at $a\\cdot e-b\\cdot d$ for dette settet er $k^2+k-6=(k+3)(k-2)$.<br><br><strong>b)</strong> For hvilke verdier av $k$ har settet nøyaktig én løsning?<br><br><strong>c)</strong> Undersøk $k=2$ og $k=-3$. Hvor mange løsninger har settet da? Beskriv linjene.",
      "Settet $ax+by=c$, $dx+ey=f$ har nøyaktig én løsning når $a\\cdot e-b\\cdot d\\neq 0$. Sett inn $k=2$ og $k=-3$ og sammenlign likningene.",
      [
        "<strong>a)</strong> Her er $a=k$, $b=2$, $d=3$ og $e=k+1$. Da er $a\\cdot e-b\\cdot d=k(k+1)-2\\cdot 3=k^2+k-6$. Tallene $3$ og $-2$ har produkt $-6$ og sum $1$, så $k^2+k-6=(k+3)(k-2)$.",
        "<strong>b)</strong> Nøyaktig én løsning når $(k+3)(k-2)\\neq 0$, altså når $k\\neq -3$ og $k\\neq 2$.",
        "<strong>c)</strong> $k=2$: $2x+2y=6$ og $3x+3y=9$. Begge kan skrives $x+y=3$. Det er samme linje, så alle par $(x,\\,3-x)$ er løsninger.<br>$k=-3$: $-3x+2y=6$ og $3x-2y=9$. Legger vi sammen, får vi $0=15$, som er umulig. Linjene er parallelle og møtes aldri.<br><em>Vanlig feil:</em> å tro at $a\\cdot e-b\\cdot d=0$ alltid betyr <em>ingen</em> løsning. Det kan også bety uendelig mange.<br><strong>Svar:</strong> Én løsning for $k\\neq 2$ og $k\\neq -3$. Uendelig mange for $k=2$, ingen for $k=-3$.",
      ],
    ),
  ],
  "5B": [
    o(
      "5B.8",
      "<em>Del 1 · uten hjelpemidler · Grunnleggende.</em> Et rektangel har omkrets $46$ cm. Lengden er $5$ cm mer enn dobbelt så lang som bredden.<br><br><strong>a)</strong> La $l$ være lengden og $b$ bredden i cm. Sett opp et likningssett.<br><br><strong>b)</strong> Finn lengden og bredden.<br><br><strong>c)</strong> Kontroller svaret mot teksten.",
      "Omkretsen er summen av alle fire sidene: $2l+2b$.",
      [
        "<strong>a)</strong> $2l+2b=46$ og $l=2b+5$<br><em>Vanlig feil:</em> å skrive $l+b=46$. Omkretsen har hver side med to ganger.",
        "<strong>b)</strong> Del den første likningen med $2$: $l+b=23$. Sett inn $l=2b+5$: $2b+5+b=23\\;\\Rightarrow\\;3b=18\\;\\Rightarrow\\;b=6$. Da er $l=2\\cdot 6+5=17$.",
        "<strong>c)</strong> $2\\cdot 17+2\\cdot 6=34+12=46$ og $2\\cdot 6+5=17$. Begge opplysningene stemmer.<br><strong>Svar:</strong> Lengden er $17$ cm og bredden $6$ cm.",
      ],
    ),
    o(
      "5B.9",
      "<em>Del 2 · med vanlig kalkulator · Middels.</em> Kari har til sammen $50\\,000$ kr på to kontoer. Den ene gir $3\\,\\%$ rente per år, den andre $4{,}5\\,\\%$. Etter ett år har hun fått $1890$ kr i rente til sammen.<br><br><strong>a)</strong> La $x$ og $y$ være beløpene i kroner på kontoene. Sett opp et likningssett.<br><br><strong>b)</strong> Hvor mye står på hver konto?<br><br><strong>c)</strong> Finn svaret på en annen måte: Tenk deg at alt sto på kontoen med $4{,}5\\,\\%$ rente. Hvor mye rente ville hun fått, og hva forteller forskjellen?",
      "Renten på $x$ kroner med $3\\,\\%$ er $0{,}03x$ kroner.",
      [
        "<strong>a)</strong> $x+y=50\\,000$ og $0{,}03x+0{,}045y=1890$<br><em>Vanlig feil:</em> å skrive $3x+4{,}5y=1890$. Prosent må skrives som desimaltall.",
        "<strong>b)</strong> $y=50\\,000-x$ gir $0{,}03x+0{,}045(50\\,000-x)=1890$<br>$0{,}03x+2250-0{,}045x=1890\\;\\Rightarrow\\;-0{,}015x=-360\\;\\Rightarrow\\;x=24\\,000$<br>$y=50\\,000-24\\,000=26\\,000$<br>Kontroll: $0{,}03\\cdot 24\\,000+0{,}045\\cdot 26\\,000=720+1170=1890$",
        "<strong>c)</strong> Med alt på $4{,}5\\,\\%$ blir renten $0{,}045\\cdot 50\\,000=2250$ kr. Det er $360$ kr for mye. Hver krone som står på $3\\,\\%$ i stedet, gir $0{,}015$ kr mindre. Beløpet på $3\\,\\%$ er derfor $\\dfrac{360}{0{,}015}=24\\,000$ kr, som i b).<br><strong>Svar:</strong> $24\\,000$ kr på kontoen med $3\\,\\%$ og $26\\,000$ kr på kontoen med $4{,}5\\,\\%$.",
      ],
    ),
    o(
      "5B.10",
      "<em>Del 1 · uten hjelpemidler · Krevende.</em> Et treningssenter tar en fast månedspris pluss en pris per time i salen. Tre medlemmer betalte $650$ kr for $5$ timer, $860$ kr for $8$ timer og $1140$ kr for $12$ timer.<br><br><strong>a)</strong> La prisen være $P=ax+b$, der $x$ er antall timer. Bruk de to første opplysningene til å finne $a$ og $b$. Tolk tallene.<br><br><strong>b)</strong> Passer den tredje opplysningen med modellen? Hva betyr det for settet med tre likninger og to ukjente?<br><br><strong>c)</strong> Senteret innfører et fastpriskort til $1200$ kr per måned uansett antall timer. Hvor mange hele timer må du trene i måneden for at kortet skal lønne seg?",
      "Trekk likningene $5a+b=650$ og $8a+b=860$ fra hverandre. I c) skal $ax+b$ være større enn $1200$.",
      [
        "<strong>a)</strong> $8a+b=860$ og $5a+b=650$. Differansen gir $3a=210$, så $a=70$. Da er $b=650-5\\cdot 70=300$.<br>Timen koster $70$ kr, og den faste månedsprisen er $300$ kr.",
        "<strong>b)</strong> $70\\cdot 12+300=840+300=1140$. Den tredje opplysningen passer. Settet er overbestemt, men ikke i strid med seg selv: Alle tre punktene ligger på samme linje.",
        "<strong>c)</strong> Kortet lønner seg når $70x+300\\gt 1200$, altså $70x\\gt 900$ og $x\\gt\\dfrac{90}{7}\\approx 12{,}9$. Første hele antall timer er $13$. Kontroll: $70\\cdot 12+300=1140\\lt 1200$ og $70\\cdot 13+300=1210\\gt 1200$.<br><em>Vanlig feil:</em> å runde $12{,}9$ ned til $12$. Med $12$ timer er vanlig pris fortsatt billigst.<br><strong>Svar:</strong> $P=70x+300$. Kortet lønner seg fra $13$ timer i måneden.",
      ],
    ),
  ],
  "5C": [
    o(
      "5C.8",
      "<em>Del 1 · uten hjelpemidler · Grunnleggende.</em> Løs likningssettet.<br>$$\\begin{cases}x+y+z=10\\\\ y=2x\\\\ z=x+2\\end{cases}$$<br><strong>a)</strong> Sett uttrykkene for $y$ og $z$ inn i den første likningen, og finn $x$.<br><br><strong>b)</strong> Finn $y$ og $z$, og kontroller i alle tre likningene.",
      "Når to av de ukjente er skrevet med $x$, blir den første likningen en likning med bare $x$.",
      [
        "<strong>a)</strong> $x+2x+(x+2)=10\\;\\Rightarrow\\;4x+2=10\\;\\Rightarrow\\;x=2$",
        "<strong>b)</strong> $y=2\\cdot 2=4$ og $z=2+2=4$. Kontroll: $2+4+4=10$, $4=2\\cdot 2$ og $4=2+2$.<br><em>Vanlig feil:</em> å glemme parentesen rundt $x+2$ når $z$ settes inn. Her går det bra, men med minus foran gir det fortegnsfeil.<br><strong>Svar:</strong> $x=2$, $y=4$ og $z=4$",
      ],
    ),
    o(
      "5C.9",
      "<em>Del 1 · uten hjelpemidler · Middels.</em> En kino solgte $120$ billetter én kveld. Voksenbilletten kostet $150$ kr, barnebilletten $80$ kr og honnørbilletten $100$ kr. Inntekten var $14\\,200$ kr, og det ble solgt dobbelt så mange barnebilletter som honnørbilletter.<br><br><strong>a)</strong> La $v$, $b$ og $h$ være antall billetter av hver type. Sett opp et likningssett.<br><br><strong>b)</strong> Hvor mange billetter av hver type ble solgt?<br><br><strong>c)</strong> Forklar hvorfor vi trenger alle tre opplysningene for å finne svaret.",
      "Bruk $b=2h$ til å fjerne $b$. Da får du to likninger med $v$ og $h$.",
      [
        "<strong>a)</strong> $v+b+h=120$, &nbsp; $150v+80b+100h=14\\,200$ &nbsp; og &nbsp; $b=2h$",
        "<strong>b)</strong> Med $b=2h$: $v+3h=120$ og $150v+160h+100h=14\\,200$, altså $150v+260h=14\\,200$.<br>$v=120-3h$ gir $150(120-3h)+260h=14\\,200\\;\\Rightarrow\\;18\\,000-190h=14\\,200\\;\\Rightarrow\\;h=20$.<br>Da er $b=40$ og $v=120-60=60$.<br>Kontroll: $60+40+20=120$ og $9000+3200+2000=14\\,200$.<br><em>Vanlig feil:</em> å skrive $80h$ i stedet for $80\\cdot 2h=160h$ når $b$ byttes ut.",
        "<strong>c)</strong> Vi har tre ukjente. Med bare to opplysninger ville vi fått en likning med to ukjente igjen etter elimineringen, og den har uendelig mange løsninger. Hver uavhengig opplysning gir én likning, og vi trenger tre.<br><strong>Svar:</strong> $60$ voksenbilletter, $40$ barnebilletter og $20$ honnørbilletter.",
      ],
    ),
    o(
      "5C.10",
      "<em>Del 1 · uten hjelpemidler · Krevende.</em> Vi har settet<br>$$\\begin{cases}x+y+z=3\\\\ x+2y+3z=6\\\\ 2x+3y+az=b\\end{cases}$$<br>der $a$ og $b$ er reelle tall.<br><br><strong>a)</strong> Eliminer $x$ to ganger, og vis at settet gir $(a-4)z=b-9$.<br><br><strong>b)</strong> Forklar hvorfor settet har nøyaktig én løsning når $a\\neq 4$.<br><br><strong>c)</strong> Hva skjer når $a=4$? Skill mellom $b=9$ og $b\\neq 9$.<br><br><strong>d)</strong> Løs settet når $a=5$ og $b=10$.",
      "Trekk den første likningen fra den andre, og to ganger den første fra den tredje. Da får du to likninger med $y$ og $z$.",
      [
        "<strong>a)</strong> (2) $-$ (1): $y+2z=3$. &nbsp; (3) $-2\\cdot$(1): $y+(a-2)z=b-6$.<br>Trekker vi den første av disse fra den andre, får vi $(a-4)z=b-9$.",
        "<strong>b)</strong> Når $a\\neq 4$, kan vi dele på $a-4$. Da er $z=\\dfrac{b-9}{a-4}$ entydig, og $y=3-2z$ og $x=3-y-z$ blir også entydige.",
        "<strong>c)</strong> Med $a=4$ står det $0\\cdot z=b-9$.<br>Er $b=9$, står det $0=0$, og $z$ kan velges fritt: $z=t$, $y=3-2t$ og $x=3-(3-2t)-t=t$. Settet har uendelig mange løsninger.<br>Er $b\\neq 9$, står det $0=b-9\\neq 0$, som er umulig. Settet har ingen løsning.<br><em>Vanlig feil:</em> å dele på $a-4$ uten å sjekke om $a-4$ kan være $0$.",
        "<strong>d)</strong> $z=\\dfrac{10-9}{5-4}=1$, $y=3-2=1$ og $x=3-1-1=1$. Kontroll: $1+1+1=3$, $1+2+3=6$ og $2+3+5=10$.<br><strong>Svar:</strong> Én løsning når $a\\neq 4$. Når $a=4$: uendelig mange hvis $b=9$, ingen hvis $b\\neq 9$. For $a=5$, $b=10$ er løsningen $(1,1,1)$.",
      ],
    ),
  ],
  "5D": [
    o(
      "5D.8",
      "<em>Del 1 · uten hjelpemidler · Grunnleggende.</em> En andregradsfunksjon $f$ har nullpunktene $x=-1$ og $x=3$, og $f(1)=-8$.<br><br><strong>a)</strong> Forklar hvorfor $f(x)=a(x+1)(x-3)$, og finn $a$.<br><br><strong>b)</strong> Skriv $f(x)$ på formen $ax^2+bx+c$.<br><br><strong>c)</strong> Finn bunnpunktet uten å derivere.",
      "Et nullpunkt i $x=3$ gir faktoren $(x-3)$. Symmetrilinja ligger midt mellom nullpunktene.",
      [
        "<strong>a)</strong> Nullpunktene gir faktorene $(x+1)$ og $(x-3)$, og $a$ bestemmer hvor bratt parabelen er. $f(1)=a\\cdot 2\\cdot(-2)=-4a=-8$, så $a=2$.<br><em>Vanlig feil:</em> å sette $a=1$ uten å bruke punktet. Da går grafen gjennom nullpunktene, men ikke gjennom $(1,-8)$.",
        "<strong>b)</strong> $f(x)=2(x+1)(x-3)=2(x^2-2x-3)=2x^2-4x-6$",
        "<strong>c)</strong> Symmetrilinja er $x=\\dfrac{-1+3}{2}=1$. Siden $a=2\\gt 0$, er dette et bunnpunkt, og $f(1)=-8$.<br><strong>Svar:</strong> $f(x)=2x^2-4x-6$ med bunnpunkt $(1,-8)$.",
      ],
    ),
    o(
      "5D.9",
      "<em>Del 2 · med vanlig kalkulator · Middels.</em> En ball kastes. Høyden er $2{,}0$ m ved $t=0$, $5{,}75$ m ved $t=0{,}5$ og $7{,}0$ m ved $t=1$, der $t$ er tiden i sekunder.<br><br><strong>a)</strong> Finn modellen $h(t)=at^2+bt+c$.<br><br><strong>b)</strong> Finn den største høyden.<br><br><strong>c)</strong> Når treffer ballen bakken? Angi et gyldighetsområde for modellen.",
      "Punktet med $t=0$ gir $c$ direkte. Husk at $0{,}5^2=0{,}25$.",
      [
        "<strong>a)</strong> $c=2$. &nbsp; $0{,}25a+0{,}5b+2=5{,}75$ og $a+b+2=7$, altså $0{,}25a+0{,}5b=3{,}75$ og $a+b=5$.<br>Gang den første med $4$: $a+2b=15$. Trekk fra $a+b=5$: $b=10$ og $a=-5$.<br><em>Vanlig feil:</em> å skrive $0{,}5a$ i stedet for $0{,}25a$ når $t=0{,}5$ settes inn i $at^2$.",
        "<strong>b)</strong> $t=-\\dfrac{b}{2a}=-\\dfrac{10}{2\\cdot(-5)}=1$ og $h(1)=7$. Den største høyden er $7{,}0$ m.",
        "<strong>c)</strong> $-5t^2+10t+2=0\\;\\Leftrightarrow\\;t^2-2t-0{,}4=0\\;\\Rightarrow\\;t=\\dfrac{2\\pm\\sqrt{4+1{,}6}}{2}=1\\pm\\sqrt{1{,}4}$.<br>Kalkulator: $\\sqrt{1{,}4}\\approx 1{,}183$, så $t\\approx 2{,}18$ s. Den negative løsningen gir ingen mening.<br><strong>Svar:</strong> $h(t)=-5t^2+10t+2$. Største høyde $7{,}0$ m. Ballen treffer bakken etter ca. $2{,}18$ s, så modellen gjelder for $0\\le t\\le 2{,}18$.",
      ],
    ),
    o(
      "5D.10",
      "<em>Del 1 · uten hjelpemidler · Krevende.</em> En tredjegradsfunksjon $p$ har et dobbelt nullpunkt i $x=2$ og et nullpunkt i $x=-1$. Vi vet at $p(0)=8$.<br><br><strong>a)</strong> Forklar hvorfor $p(x)=a(x-2)^2(x+1)$, og finn $a$.<br><br><strong>b)</strong> Skriv $p(x)$ uten parenteser.<br><br><strong>c)</strong> Løs ulikheten $p(x)\\gt 0$.<br><br><strong>d)</strong> Forklar hvorfor grafen ikke krysser $x$-aksen i $x=2$.",
      "Et dobbelt nullpunkt gir faktoren $(x-2)$ to ganger. Kvadratet $(x-2)^2$ er aldri negativt.",
      [
        "<strong>a)</strong> Et dobbelt nullpunkt i $2$ gir faktoren $(x-2)^2$, og nullpunktet i $-1$ gir $(x+1)$. Til sammen er det tre faktorer, slik en tredjegradsfunksjon kan ha. $p(0)=a\\cdot 4\\cdot 1=4a=8$, så $a=2$.",
        "<strong>b)</strong> $p(x)=2(x^2-4x+4)(x+1)=2(x^3-3x^2+4)=2x^3-6x^2+8$",
        "<strong>c)</strong> $(x-2)^2\\gt 0$ for alle $x\\neq 2$. Da har $p(x)$ samme fortegn som $2(x+1)$ når $x\\neq 2$, og $p(x)\\gt 0$ når $x\\gt -1$ og $x\\neq 2$.<br><em>Vanlig feil:</em> å ta med $x=2$. Der er $p(2)=0$, og $0\\gt 0$ er ikke sant.<br><strong>Svar:</strong> $x\\in\\langle -1,2\\rangle\\cup\\langle 2,\\infty\\rangle$",
        "<strong>d)</strong> Faktoren $(x-2)^2$ skifter ikke fortegn i $x=2$, og $x+1$ er positiv der. Funksjonen er positiv på begge sider av $x=2$, så grafen bare berører $x$-aksen og snur.",
      ],
    ),
  ],
  "5E": [
    o(
      "5E.11",
      "<em>Del 1 · uten hjelpemidler · Grunnleggende.</em> Løs likningssettet.<br>$$\\begin{cases}y=x^2-2x\\\\ y=x+4\\end{cases}$$<br><strong>a)</strong> Sett høyresidene like, og løs andregradslikningen.<br><br><strong>b)</strong> Finn $y$ til hver $x$, og skriv løsningene som par.",
      "Få $0$ på høyre side og faktoriser.",
      [
        "<strong>a)</strong> $x^2-2x=x+4\\;\\Rightarrow\\;x^2-3x-4=0\\;\\Rightarrow\\;(x-4)(x+1)=0$, så $x=4$ eller $x=-1$.",
        "<strong>b)</strong> $x=4$: $y=4+4=8$. &nbsp; $x=-1$: $y=-1+4=3$. Kontroll i den første: $16-8=8$ og $1+2=3$.<br><em>Vanlig feil:</em> å stoppe etter $x$-verdiene. En løsning av settet er et par $(x,y)$.<br><strong>Svar:</strong> $(4,8)$ og $(-1,3)$",
      ],
    ),
    o(
      "5E.12",
      "<em>Del 1 · uten hjelpemidler · Middels.</em> Summen av to tall er $9$, og summen av kvadratene deres er $53$.<br><br><strong>a)</strong> Sett opp et likningssett, og finn tallene ved innsetting.<br><br><strong>b)</strong> Ole sier: «$x+y=9$, så $x^2+y^2=81$.» Hva er galt?<br><br><strong>c)</strong> Bruk $(x+y)^2=x^2+2xy+y^2$ til å finne produktet $xy$ uten å løse settet.",
      "Skriv $y=9-x$ og sett inn i $x^2+y^2=53$.",
      [
        "<strong>a)</strong> $x+y=9$ og $x^2+y^2=53$. Med $y=9-x$: $x^2+(9-x)^2=53\\;\\Rightarrow\\;2x^2-18x+81=53\\;\\Rightarrow\\;x^2-9x+14=0$.<br>$(x-2)(x-7)=0$ gir $x=2$, $y=7$ eller $x=7$, $y=2$.",
        "<strong>b)</strong> Ole kvadrerer hvert ledd for seg. Men $(x+y)^2=x^2+2xy+y^2$, ikke $x^2+y^2$. Med tallene $2$ og $7$ er $x^2+y^2=53$, mens $(x+y)^2=81$.<br><em>Vanlig feil:</em> å tro at $(x+y)^2=x^2+y^2$. Dobbeltproduktet $2xy$ mangler.",
        "<strong>c)</strong> $81=53+2xy$, så $2xy=28$ og $xy=14$. Det stemmer med $2\\cdot 7=14$.<br><strong>Svar:</strong> Tallene er $2$ og $7$, og produktet er $14$.",
      ],
    ),
    o(
      "5E.13",
      "<em>Del 1 · uten hjelpemidler · Krevende.</em> Løs likningssettet.<br>$$\\begin{cases}x^2+y^2=25\\\\ xy=12\\end{cases}$$<br><strong>a)</strong> Forklar hvorfor $x\\neq 0$, og vis at innsetting av $y=\\dfrac{12}{x}$ gir $x^4-25x^2+144=0$.<br><br><strong>b)</strong> Sett $u=x^2$ og løs likningen. Finn alle $x$.<br><br><strong>c)</strong> Skriv alle løsningene som par, og forklar hvorfor det blir fire.",
      "Gang likningen $x^2+\\dfrac{144}{x^2}=25$ med $x^2$. Hver positiv $u$ gir to verdier av $x$.",
      [
        "<strong>a)</strong> Er $x=0$, blir $xy=0\\neq 12$. Altså er $x\\neq 0$, og vi kan skrive $y=\\dfrac{12}{x}$. Innsatt: $x^2+\\dfrac{144}{x^2}=25$. Gang med $x^2$: $x^4+144=25x^2$, altså $x^4-25x^2+144=0$.",
        "<strong>b)</strong> $u^2-25u+144=0\\;\\Rightarrow\\;(u-9)(u-16)=0$, så $u=9$ eller $u=16$. Da er $x^2=9$ eller $x^2=16$, og $x=\\pm 3$ eller $x=\\pm 4$.<br><em>Vanlig feil:</em> å glemme de negative løsningene av $x^2=9$ og $x^2=16$.",
        "<strong>c)</strong> $y=\\dfrac{12}{x}$ gir parene $(3,4)$, $(-3,-4)$, $(4,3)$ og $(-4,-3)$. Kontroll: $9+16=25$ og $3\\cdot 4=12$. Sirkelen $x^2+y^2=25$ og grafen til $y=\\dfrac{12}{x}$ skjærer hverandre i fire punkter, to i første og to i tredje kvadrant.<br><strong>Svar:</strong> $(3,4)$, $(4,3)$, $(-3,-4)$ og $(-4,-3)$",
      ],
    ),
  ],
  "5F": [
    o(
      "5F.11",
      "<em>Del 1 · uten hjelpemidler · Grunnleggende.</em> Løs ulikheten $5-3x\\le 2(x+5)$.<br><br><strong>a)</strong> Løs ulikheten og skriv svaret som intervall.<br><br><strong>b)</strong> Kontroller med ett testtall i løsningsmengden og ett utenfor.",
      "Gang ut parentesen og samle $x$-leddene på én side. Deler du på et negativt tall, snur ulikhetstegnet.",
      [
        "<strong>a)</strong> $5-3x\\le 2x+10\\;\\Rightarrow\\;-5x\\le 5\\;\\Rightarrow\\;x\\ge -1$<br><em>Vanlig feil:</em> å glemme å snu tegnet når du deler på $-5$. Da får du $x\\le -1$.",
        "<strong>b)</strong> $x=0$: $5\\le 10$ er sant. &nbsp; $x=-2$: $11\\le 6$ er usant. Det stemmer med svaret.<br><strong>Svar:</strong> $x\\in[-1,\\infty\\rangle$",
      ],
    ),
    o(
      "5F.12",
      "<em>Del 1 · uten hjelpemidler · Middels.</em> Ina har fått karakterene $3$, $4$ og $5$ på tre prøver. Den fjerde prøven teller dobbelt. Hun vil ha et snitt på minst $4{,}5$.<br><br><strong>a)</strong> Kall karakteren på den fjerde prøven $x$. Forklar hvorfor snittet blir $\\dfrac{12+2x}{5}$.<br><br><strong>b)</strong> Løs ulikheten $\\dfrac{12+2x}{5}\\ge 4{,}5$. Hvilken karakter må Ina minst få?<br><br><strong>c)</strong> Hvilket snitt får hun da?",
      "En prøve som teller dobbelt, er som to prøver med samme karakter.",
      [
        "<strong>a)</strong> Den fjerde prøven teller som to prøver med karakteren $x$. Summen blir $3+4+5+2x=12+2x$, og vi deler på $3+2=5$.<br><em>Vanlig feil:</em> å dele på $4$. Da teller den fjerde prøven bare én gang.",
        "<strong>b)</strong> $12+2x\\ge 22{,}5\\;\\Rightarrow\\;2x\\ge 10{,}5\\;\\Rightarrow\\;x\\ge 5{,}25$. Karakterene er hele tall, så hun må få $6$.",
        "<strong>c)</strong> $\\dfrac{12+12}{5}=4{,}8$<br><strong>Svar:</strong> Hun må få $6$, og da blir snittet $4{,}8$.",
      ],
    ),
    o(
      "5F.13",
      "<em>Del 1 · uten hjelpemidler · Krevende.</em> <strong>a)</strong> Finn alle $x$ som oppfyller <em>både</em> $2x-1\\gt 3$ og $5-x\\ge x-7$. Skriv svaret som intervall.<br><br><strong>b)</strong> Finn tallet $a$ slik at den doble ulikheten $-1\\le\\dfrac{3-x}{2}\\lt a$ har løsningsmengden $\\langle -1,5]$.<br><br><strong>c)</strong> Forklar hvorfor $5$ er med i løsningsmengden i b), mens $-1$ ikke er det.",
      "Løs hver del for seg. I b) må du snu ulikhetstegnene når du ganger med $-1$.",
      [
        "<strong>a)</strong> $2x-1\\gt 3\\;\\Rightarrow\\;x\\gt 2$. &nbsp; $5-x\\ge x-7\\;\\Rightarrow\\;12\\ge 2x\\;\\Rightarrow\\;x\\le 6$. Begge må gjelde: $2\\lt x\\le 6$.<br><strong>Svar:</strong> $x\\in\\langle 2,6]$",
        "<strong>b)</strong> Venstre del: $-1\\le\\dfrac{3-x}{2}\\;\\Rightarrow\\;-2\\le 3-x\\;\\Rightarrow\\;x\\le 5$.<br>Høyre del: $\\dfrac{3-x}{2}\\lt a\\;\\Rightarrow\\;3-x\\lt 2a\\;\\Rightarrow\\;x\\gt 3-2a$.<br>Løsningsmengden er $\\langle 3-2a,\\,5]$. Den skal være $\\langle -1,5]$, så $3-2a=-1$ og $a=2$.<br><em>Vanlig feil:</em> å la ulikhetstegnet stå når du ganger $-x\\lt 2a-3$ med $-1$.",
        "<strong>c)</strong> Grensen $5$ kommer fra delen med $\\le$, så likhet er tillatt. Grensen $-1$ kommer fra delen med $\\lt$, så likhet er ikke tillatt. Kontroll: $x=5$ gir $\\dfrac{3-5}{2}=-1$, som oppfyller $-1\\le -1$. $x=-1$ gir $2$, og $2\\lt 2$ er usant.<br><strong>Svar:</strong> a) $\\langle 2,6]$ &nbsp; b) $a=2$",
      ],
    ),
  ],
  "5G": [
    o(
      "5G.12",
      "<em>Del 1 · uten hjelpemidler · Grunnleggende.</em> Løs ulikheten $x^2-2x-8\\lt 0$.<br><br><strong>a)</strong> Faktoriser venstresiden.<br><br><strong>b)</strong> Lag fortegnslinje og skriv løsningen som intervall.",
      "Finn to tall med produkt $-8$ og sum $-2$.",
      [
        "<strong>a)</strong> $x^2-2x-8=(x-4)(x+2)$",
        "<strong>b)</strong> Faktoren $x+2$ skifter fortegn i $-2$, og $x-4$ i $4$. Produktet er positivt for $x\\lt -2$, negativt mellom $-2$ og $4$, og positivt for $x\\gt 4$. Testtall: $x=0$ gir $-8\\lt 0$.<br><em>Vanlig feil:</em> å løse $x-4\\lt 0$ og $x+2\\lt 0$ hver for seg. Et produkt er negativt når faktorene har <em>ulikt</em> fortegn.<br><strong>Svar:</strong> $x\\in\\langle -2,4\\rangle$",
      ],
    ),
    o(
      "5G.13",
      "<em>Del 2 · med vanlig kalkulator · Middels.</em> En bedrift har overskuddet $O(x)=-0{,}2x^2+36x-1000$ kroner per dag når den lager $x$ enheter.<br><br><strong>a)</strong> Skriv en ulikhet som sier at overskuddet er minst $400$ kr.<br><br><strong>b)</strong> Løs ulikheten. Hvor mange hele enheter kan bedriften lage?<br><br><strong>c)</strong> Hvor stort er det største overskuddet?",
      "Få $0$ på høyre side. Ganger du med $-5$, får du heltallige koeffisienter, men da snur ulikhetstegnet.",
      [
        "<strong>a)</strong> $-0{,}2x^2+36x-1000\\ge 400$",
        "<strong>b)</strong> $-0{,}2x^2+36x-1400\\ge 0$. Gang med $-5$ og snu tegnet: $x^2-180x+7000\\le 0$.<br>$x=\\dfrac{180\\pm\\sqrt{32\\,400-28\\,000}}{2}=90\\pm\\sqrt{1100}$. Kalkulator: $x\\approx 56{,}8$ og $x\\approx 123{,}2$.<br>Parabelen $x^2-180x+7000$ vender opp og er $\\le 0$ mellom nullpunktene.<br><em>Vanlig feil:</em> å glemme å snu tegnet når du ganger med et negativt tall. Da får du området utenfor nullpunktene.",
        "<strong>c)</strong> Toppunktet ligger midt mellom nullpunktene, i $x=90$: $O(90)=-0{,}2\\cdot 8100+3240-1000=620$.<br><strong>Svar:</strong> Fra og med $57$ til og med $123$ enheter. Det største overskuddet er $620$ kr, ved $90$ enheter.",
      ],
    ),
    o(
      "5G.14",
      "<em>Del 1 · uten hjelpemidler · Krevende.</em> Vi ser på uttrykket $x^2+kx+4$, der $k$ er et reelt tall.<br><br><strong>a)</strong> For hvilke $k$ er $x^2+kx+4\\gt 0$ for alle $x$?<br><br><strong>b)</strong> Forklar hvorfor $k=4$ ikke er med i svaret i a).<br><br><strong>c)</strong> For hvilke $k$ har ulikheten $x^2+kx+4\\le 0$ nøyaktig én løsning? Finn løsningen.",
      "En parabel som vender opp, ligger over $x$-aksen for alle $x$ når den ikke har nullpunkter, altså når $D\\lt 0$.",
      [
        "<strong>a)</strong> Parabelen vender opp ($a=1\\gt 0$). Den er positiv for alle $x$ når $D=k^2-16\\lt 0$, altså når $k^2\\lt 16$.<br><strong>Svar:</strong> $-4\\lt k\\lt 4$",
        "<strong>b)</strong> Med $k=4$ er uttrykket $x^2+4x+4=(x+2)^2$, som er $0$ for $x=-2$. Da er det ikke $\\gt 0$ for <em>alle</em> $x$.<br><em>Vanlig feil:</em> å skrive $-4\\le k\\le 4$. Når $D=0$, berører parabelen $x$-aksen.",
        "<strong>c)</strong> Ulikheten har nøyaktig én løsning når parabelen bare berører $x$-aksen, altså når $D=0$ og $k=\\pm 4$.<br>$k=4$: $(x+2)^2\\le 0$ gir bare $x=-2$. &nbsp; $k=-4$: $(x-2)^2\\le 0$ gir bare $x=2$.<br><strong>Svar:</strong> $k=4$ med løsning $x=-2$, og $k=-4$ med løsning $x=2$.",
      ],
    ),
  ],
  "5H": [
    o(
      "5H.10",
      "<em>Del 1 · uten hjelpemidler · Grunnleggende.</em> Løs ulikheten $\\dfrac{2x-6}{x+1}\\ge 0$.<br><br><strong>a)</strong> Finn nullpunktet til telleren og bruddpunktet.<br><br><strong>b)</strong> Lag fortegnslinje og skriv løsningen.",
      "Brøken er $0$ når telleren er $0$. Den er ikke definert når nevneren er $0$.",
      [
        "<strong>a)</strong> Telleren $2x-6=0$ for $x=3$. Nevneren $x+1=0$ for $x=-1$, som er et bruddpunkt.",
        "<strong>b)</strong> For $x\\lt -1$ er telleren og nevneren negative, så brøken er positiv. Mellom $-1$ og $3$ er telleren negativ og nevneren positiv, så brøken er negativ. For $x\\gt 3$ er begge positive. Brøken er $0$ i $x=3$.<br><em>Vanlig feil:</em> å ta med $x=-1$. Der er brøken ikke definert, så endepunktet skal være åpent.<br><strong>Svar:</strong> $x\\in\\langle -\\infty,-1\\rangle\\cup[3,\\infty\\rangle$",
      ],
    ),
    o(
      "5H.11",
      "<em>Del 1 · uten hjelpemidler · Middels.</em> Løs ulikheten $\\dfrac{x+4}{x-1}\\le 2$.<br><br><strong>a)</strong> Mari ganger begge sider med $x-1$ og får $x\\ge 6$. Test $x=0$ i den opprinnelige ulikheten. Hva viser testen?<br><br><strong>b)</strong> Løs ulikheten riktig ved å samle alt på én side med felles brøkstrek.<br><br><strong>c)</strong> Forklar hvorfor metoden til Mari gir feil svar.",
      "Trekk fra $2$ og skriv $2$ som $\\dfrac{2(x-1)}{x-1}$.",
      [
        "<strong>a)</strong> $x=0$: $\\dfrac{4}{-1}=-4\\le 2$. Det er sant, så $x=0$ er en løsning. Svaret til Mari mangler løsninger.",
        "<strong>b)</strong> $\\dfrac{x+4}{x-1}-\\dfrac{2(x-1)}{x-1}\\le 0\\;\\Rightarrow\\;\\dfrac{x+4-2x+2}{x-1}\\le 0\\;\\Rightarrow\\;\\dfrac{6-x}{x-1}\\le 0$.<br>Telleren er $0$ i $x=6$, og $x=1$ er et bruddpunkt. Fortegn: negativ for $x\\lt 1$, positiv mellom $1$ og $6$, negativ for $x\\gt 6$.<br><strong>Svar:</strong> $x\\in\\langle -\\infty,1\\rangle\\cup[6,\\infty\\rangle$",
        "<strong>c)</strong> Når $x\\lt 1$, er $x-1$ negativ. Ganger vi med et negativt tall, skal ulikhetstegnet snu. Mari ganger uten å vite fortegnet til $x-1$, og derfor mister hun alle løsningene med $x\\lt 1$.<br><em>Vanlig feil:</em> å gange med en nevner som kan være negativ. Bruk felles brøkstrek og fortegnslinje i stedet.",
      ],
    ),
    o(
      "5H.12",
      "<em>Del 1 · uten hjelpemidler · Krevende.</em> Vi skal løse ulikheten $\\dfrac{1}{x}\\ge x$.<br><br><strong>a)</strong> Ola ganger med $x$ og får $1\\ge x^2$, altså $-1\\le x\\le 1$. Test $x=-\\dfrac{1}{2}$. Har Ola rett?<br><br><strong>b)</strong> Vis at ulikheten kan skrives $\\dfrac{(1-x)(1+x)}{x}\\ge 0$.<br><br><strong>c)</strong> Løs ulikheten med fortegnslinje.",
      "Trekk fra $x$ og skriv $x=\\dfrac{x^2}{x}$. Fortegnslinja trenger tre faktorer: $1-x$, $1+x$ og $x$.",
      [
        "<strong>a)</strong> $x=-\\dfrac{1}{2}$ gir $\\dfrac{1}{x}=-2$, og $-2\\ge -\\dfrac{1}{2}$ er usant. Ola tar med tall som ikke er løsninger. Han har dessuten tatt med $x=0$, der $\\dfrac{1}{x}$ ikke er definert.",
        "<strong>b)</strong> $\\dfrac{1}{x}-x\\ge 0\\;\\Rightarrow\\;\\dfrac{1-x^2}{x}\\ge 0\\;\\Rightarrow\\;\\dfrac{(1-x)(1+x)}{x}\\ge 0$",
        "<strong>c)</strong> Nullpunkter i $-1$ og $1$, bruddpunkt i $0$. Fortegn: positiv for $x\\lt -1$, negativ mellom $-1$ og $0$, positiv mellom $0$ og $1$, negativ for $x\\gt 1$. Testtall: $x=-2$ gir $-\\dfrac{1}{2}\\ge -2$, som er sant.<br><em>Vanlig feil:</em> å gange med $x$ uten å skille mellom positive og negative $x$.<br><strong>Svar:</strong> $x\\in\\langle -\\infty,-1]\\cup\\langle 0,1]$",
      ],
    ),
  ],
  "6A": [
    o(
      "6A.5",
      "<em>Del 1 · uten hjelpemidler · Grunnleggende.</em> En plante er $4$ cm høy og vokser $1{,}5$ cm per uke. På en sparekonto står $2000$ kr, og beløpet vokser med $5\\,\\%$ per år.<br><br><strong>a)</strong> Lag en modell $P(x)$ for høyden til planten etter $x$ uker og en modell $K(x)$ for beløpet etter $x$ år.<br><br><strong>b)</strong> Finn $P(6)$ og $K(2)$ uten kalkulator.<br><br><strong>c)</strong> Forklar hvorfor den ene modellen er lineær og den andre eksponentiell.",
      "Fast tillegg per periode gir en lineær modell. Fast prosent per periode gir en eksponentiell modell med vekstfaktor $1+\\dfrac{p}{100}$.",
      [
        "<strong>a)</strong> $P(x)=1{,}5x+4$ og $K(x)=2000\\cdot 1{,}05^x$<br><em>Vanlig feil:</em> å skrive $K(x)=2000+0{,}05x$ eller $2000\\cdot 0{,}05^x$. Vekstfaktoren er $1+0{,}05=1{,}05$.",
        "<strong>b)</strong> $P(6)=1{,}5\\cdot 6+4=13$ cm. &nbsp; $K(2)=2000\\cdot 1{,}05^2=2000\\cdot 1{,}1025=2205$ kr.",
        "<strong>c)</strong> Planten vokser like mange centimeter hver uke, så differansene er like. Kontoen vokser med samme prosent av et beløp som blir større og større, så forholdet mellom to år etter hverandre er alltid $1{,}05$.<br><strong>Svar:</strong> $P(x)=1{,}5x+4$, $K(x)=2000\\cdot 1{,}05^x$, $P(6)=13$ cm og $K(2)=2205$ kr.",
      ],
    ),
    o(
      "6A.6",
      "<em>Del 2 · med vanlig kalkulator · Middels.</em> En pasient får $800$ mg av et legemiddel. Hver time brytes $18\\,\\%$ av mengden i kroppen ned.<br><br><strong>a)</strong> Lag en modell $M(t)$ for mengden etter $t$ timer, og finn $M(3)$.<br><br><strong>b)</strong> Når er det for første gang under $100$ mg igjen? Prøv deg fram med kalkulatoren, først med hele timer og så med tideler.<br><br><strong>c)</strong> Programmet under skal finne svaret i b). Forklar hva hver linje gjør, og hva programmet skriver ut.<pre class=\"prog-code\"><code>M = 800<br>t = 0<br>while M &gt;= 100:<br>    M = M * 0.82<br>    t = t + 1<br>print(t, round(M, 1))</code></pre><br>",
      "Vekstfaktoren er $1-0{,}18$. Lag en tabell med $M(t)$ for noen verdier av $t$ og se hvor verdien går under $100$.",
      [
        "<strong>a)</strong> $M(t)=800\\cdot 0{,}82^t$ og $M(3)=800\\cdot 0{,}82^3\\approx 441$ mg.<br><em>Vanlig feil:</em> å bruke $0{,}18$ som vekstfaktor. Da regner du ut hvor mye som er brutt ned, ikke hvor mye som er igjen.",
        "<strong>b)</strong> $M(10)=800\\cdot 0{,}82^{10}\\approx 110{,}0$ og $M(11)\\approx 90{,}2$. Svaret ligger mellom $10$ og $11$ timer.<br>$M(10{,}4)\\approx 101{,}6$ og $M(10{,}5)\\approx 99{,}6$. Mengden går under $100$ mg mellom $t=10{,}4$ og $t=10{,}5$.",
        "<strong>c)</strong> Programmet starter med $800$ mg ved $t=0$. Så lenge mengden er minst $100$ mg, ganger det med $0{,}82$ og legger til én time. Løkka stopper første gang mengden er under $100$ mg. Utskrift: <code>11 90.2</code>. Etter $11$ hele timer er det ca. $90{,}2$ mg igjen.<br><strong>Svar:</strong> $M(t)=800\\cdot 0{,}82^t$, $M(3)\\approx 441$ mg. Under $100$ mg etter ca. $10{,}5$ timer, altså i løpet av den $11$. timen.",
      ],
    ),
    o(
      "6A.7",
      "<em>Del 1 · uten hjelpemidler · Krevende.</em> En fiskebestand er $36$ tusen fisk etter $2$ år og $81$ tusen fisk etter $4$ år.<br><br><strong>a)</strong> Anta at bestanden vokser eksponentielt, $f(x)=a\\cdot b^x$. Finn $a$ og $b$, og den årlige veksten i prosent.<br><br><strong>b)</strong> Finn også den lineære modellen gjennom de samme to punktene.<br><br><strong>c)</strong> Hvilken av modellene er urimelig ved $x=0$? Begrunn.<br><br><strong>d)</strong> Hva sier hver modell om bestanden etter $6$ år?",
      "Fra år $2$ til år $4$ ganges bestanden med $b$ to ganger: $b^2=\\dfrac{81}{36}$.",
      [
        "<strong>a)</strong> $b^2=\\dfrac{81}{36}=\\dfrac{9}{4}$, og siden $b\\gt 0$ er $b=\\dfrac{3}{2}=1{,}5$. Da er $a=\\dfrac{36}{1{,}5^2}=\\dfrac{36}{2{,}25}=16$. Veksten er $50\\,\\%$ per år.<br><em>Vanlig feil:</em> å sette $b=\\dfrac{81}{36}$. Det er vekstfaktoren for to år, ikke for ett.",
        "<strong>b)</strong> Stigningstallet er $\\dfrac{81-36}{4-2}=22{,}5$. $l(x)=22{,}5x+k$ med $l(2)=36$ gir $k=-9$, så $l(x)=22{,}5x-9$.",
        "<strong>c)</strong> Den lineære modellen gir $l(0)=-9$ tusen fisk. En negativ bestand er umulig. Den eksponentielle gir $16$ tusen fisk, som kan være rimelig.",
        "<strong>d)</strong> $f(6)=16\\cdot 1{,}5^6=16\\cdot\\dfrac{729}{64}=\\dfrac{729}{4}=182{,}25$ tusen. &nbsp; $l(6)=135-9=126$ tusen.<br><strong>Svar:</strong> $f(x)=16\\cdot 1{,}5^x$, $50\\,\\%$ vekst per år. Etter $6$ år gir modellene ca. $182$ tusen og $126$ tusen fisk.",
      ],
    ),
  ],
  "6B": [
    o(
      "6B.5",
      "<em>Del 1 · uten hjelpemidler · Grunnleggende.</em> Finn regresjonslinja $y=ax+b$ for punktene i tabellen med formlene for lineær regresjon.<br><table><tr><th>$x$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td></tr><tr><th>$y$</th><td>$3$</td><td>$5$</td><td>$6$</td><td>$8$</td></tr></table><br><strong>a)</strong> Regn ut $\\bar x$ og $\\bar y$.<br><br><strong>b)</strong> Regn ut $a=\\dfrac{\\sum(x_i-\\bar x)(y_i-\\bar y)}{\\sum(x_i-\\bar x)^2}$ og $b=\\bar y-a\\cdot\\bar x$.<br><br><strong>c)</strong> Regn ut avvikene, og kontroller at summen er $0$.",
      "Lag en tabell med kolonnene $x_i-\\bar x$, $y_i-\\bar y$, produktet og kvadratet $(x_i-\\bar x)^2$.",
      [
        "<strong>a)</strong> $\\bar x=\\dfrac{0+1+2+3}{4}=1{,}5$ og $\\bar y=\\dfrac{3+5+6+8}{4}=5{,}5$",
        "<strong>b)</strong> $x_i-\\bar x$: $-1{,}5$, $-0{,}5$, $0{,}5$, $1{,}5$. &nbsp; $y_i-\\bar y$: $-2{,}5$, $-0{,}5$, $0{,}5$, $2{,}5$.<br>Produktene: $3{,}75+0{,}25+0{,}25+3{,}75=8$. Kvadratene: $2{,}25+0{,}25+0{,}25+2{,}25=5$.<br>$a=\\dfrac{8}{5}=1{,}6$ og $b=5{,}5-1{,}6\\cdot 1{,}5=3{,}1$.<br><em>Vanlig feil:</em> å dele på antall punkter i formelen for $a$. Formelen er en brøk med to summer, uten $n$.",
        "<strong>c)</strong> Modellverdier: $3{,}1$, $4{,}7$, $6{,}3$, $7{,}9$. Avvik: $3-3{,}1=-0{,}1$, $5-4{,}7=0{,}3$, $6-6{,}3=-0{,}3$, $8-7{,}9=0{,}1$. Summen er $0$.<br><strong>Svar:</strong> $y=1{,}6x+3{,}1$",
      ],
    ),
    o(
      "6B.6",
      "<em>Del 2 · med vanlig kalkulator · Middels.</em> Tabellen viser antall abonnenter $y$ på en strømmetjeneste $x$ måneder etter lansering (tenkte data).<br><table><tr><th>$x$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td></tr><tr><th>$y$</th><td>$2000$</td><td>$2420$</td><td>$2930$</td><td>$3540$</td><td>$4290$</td></tr></table><br><strong>a)</strong> Regn ut forholdet mellom to $y$-verdier som følger etter hverandre. Hvilken modelltype passer?<br><br><strong>b)</strong> Uten GeoGebra kan du lage en eksponentiell modell gjennom det første og det siste punktet. Finn denne modellen.<br><br><strong>c)</strong> Hvor godt passer modellen for $x=2$?<br><br><strong>d)</strong> Når passerer antallet $10\\,000$ ifølge modellen? Prøv deg fram med kalkulatoren.",
      "Fra $x=0$ til $x=4$ ganges antallet med $b$ fire ganger, så $b^4=\\dfrac{4290}{2000}$ og $b=\\left(\\dfrac{4290}{2000}\\right)^{1/4}$.",
      [
        "<strong>a)</strong> Forholdene er ca. $1{,}210$, $1{,}211$, $1{,}208$ og $1{,}212$. De er nesten like, så en eksponentiell modell passer.",
        "<strong>b)</strong> $a=2000$ og $b=\\left(\\dfrac{4290}{2000}\\right)^{1/4}=2{,}145^{0{,}25}\\approx 1{,}2102$. Modellen er $y\\approx 2000\\cdot 1{,}210^x$.<br><em>Vanlig feil:</em> å dele $\\dfrac{4290}{2000}$ på $4$ i stedet for å ta fjerderoten. Vekst ganges, den legges ikke til.",
        "<strong>c)</strong> $y(2)\\approx 2000\\cdot 1{,}2102^2\\approx 2929$. Målingen er $2930$, så avviket er bare ca. $1$.",
        "<strong>d)</strong> $y(8)\\approx 9202$ og $y(9)\\approx 11\\,136$. Tideler: $y(8{,}4)\\approx 9932$ og $y(8{,}5)\\approx 10\\,123$.<br><strong>Svar:</strong> $y\\approx 2000\\cdot 1{,}210^x$, ca. $21\\,\\%$ vekst per måned. Antallet passerer $10\\,000$ etter ca. $8{,}5$ måneder, altså i måned nummer $9$. Det er ekstrapolering.",
      ],
    ),
    o(
      "6B.7",
      "<em>Del 1 · uten hjelpemidler · Krevende.</em> Tabellen viser noen målinger (tenkte data).<br><table><tr><th>$x$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td></tr><tr><th>$y$</th><td>$1{,}0$</td><td>$3{,}0$</td><td>$9{,}2$</td><td>$19{,}4$</td><td>$33{,}4$</td></tr></table><br><strong>a)</strong> Regn ut førstedifferansene og andredifferansene. Hvilken modelltype passer?<br><br><strong>b)</strong> Finn andregradsfunksjonen $y=ax^2+bx+c$ som går gjennom punktene for $x=0$, $x=2$ og $x=4$.<br><br><strong>c)</strong> Regn ut avvikene for $x=1$ og $x=3$.<br><br><strong>d)</strong> Forklar hvorfor andregradsregresjon i GeoGebra vanligvis gir en litt annen modell enn den du fant i b).",
      "Like andredifferanser betyr andregradsmodell. Punktet med $x=0$ gir $c$ direkte.",
      [
        "<strong>a)</strong> Førstedifferanser: $2{,}0$, $6{,}2$, $10{,}2$, $14{,}0$. Andredifferanser: $4{,}2$, $4{,}0$, $3{,}8$. De er nesten like, så en andregradsmodell passer.",
        "<strong>b)</strong> $c=1$. $x=2$: $4a+2b+1=9{,}2$, altså $2a+b=4{,}1$. $x=4$: $16a+4b+1=33{,}4$, altså $4a+b=8{,}1$.<br>Differansen gir $2a=4$, så $a=2$ og $b=4{,}1-4=0{,}1$. Modellen er $y=2x^2+0{,}1x+1$.<br><em>Vanlig feil:</em> å glemme å trekke fra $c=1$ før du løser for $a$ og $b$.",
        "<strong>c)</strong> $x=1$: modellen gir $2+0{,}1+1=3{,}1$, avvik $3{,}0-3{,}1=-0{,}1$. &nbsp; $x=3$: modellen gir $18+0{,}3+1=19{,}3$, avvik $19{,}4-19{,}3=0{,}1$.",
        "<strong>d)</strong> Modellen i b) går nøyaktig gjennom tre valgte punkter og bryr seg ikke om de to andre. Regresjon bruker alle fem punktene og gjør summen av alle de kvadrerte avvikene minst mulig. Da treffer den vanligvis ingen av punktene helt nøyaktig.<br><strong>Svar:</strong> Andregradsmodell, $y=2x^2+0{,}1x+1$, med avvik $-0{,}1$ og $0{,}1$.",
      ],
    ),
  ],
  "6C": [
    o(
      "6C.5",
      "<em>Del 1 · uten hjelpemidler · Grunnleggende.</em> Sykkelutleie A tar $90$ kr i grunnpris pluss $20$ kr per time. Utleie B tar $35$ kr per time og ingen grunnpris.<br><br><strong>a)</strong> Lag modeller $A(x)$ og $B(x)$ for prisen når du leier i $x$ timer.<br><br><strong>b)</strong> Når koster de like mye?<br><br><strong>c)</strong> Når er A billigst? Svar med en ulikhet og med ord.",
      "Sett modellene like hverandre. Hvem som er billigst, ser du ved å teste én verdi på hver side.",
      [
        "<strong>a)</strong> $A(x)=20x+90$ og $B(x)=35x$",
        "<strong>b)</strong> $20x+90=35x\\;\\Rightarrow\\;90=15x\\;\\Rightarrow\\;x=6$. Begge koster $210$ kr.",
        "<strong>c)</strong> $A(x)\\lt B(x)$ gir $90\\lt 15x$, altså $x\\gt 6$. Test: $x=10$ gir $A=290$ og $B=350$.<br><em>Vanlig feil:</em> å stoppe ved $x=6$. Spørsmålet er hvilken som er billigst, og det må svares med et område.<br><strong>Svar:</strong> Like dyrt ved $6$ timer. A er billigst når du leier i mer enn $6$ timer.",
      ],
    ),
    o(
      "6C.6",
      "<em>Del 1 · uten hjelpemidler · Middels.</em> En gryte med grøt er $90\\,^\\circ$C og settes i et rom som holder $20\\,^\\circ$C. Etter $10$ minutter er grøten $62\\,^\\circ$C.<br><br><strong>a)</strong> La $D(t)=T(t)-20$ være forskjellen til romtemperaturen. Vis at $D(10)=D(0)\\cdot 0{,}6$.<br><br><strong>b)</strong> Forklar hvorfor modellen kan skrives $T(t)=20+70\\cdot 0{,}6^{t/10}$.<br><br><strong>c)</strong> Finn temperaturen etter $20$ og $30$ minutter uten kalkulator.<br><br><strong>d)</strong> Mellom hvilke to hele titalls minutter blir grøten $30\\,^\\circ$C?",
      "Forskjellen til rommet minker med samme faktor hvert tiende minutt. $0{,}6^2=0{,}36$ og $0{,}6^3=0{,}216$.",
      [
        "<strong>a)</strong> $D(0)=90-20=70$ og $D(10)=62-20=42$. $\\dfrac{42}{70}=0{,}6$, så $D(10)=D(0)\\cdot 0{,}6$.",
        "<strong>b)</strong> Avkjølingen er eksponentiell i forskjellen. Hvert tiende minutt ganges forskjellen med $0{,}6$. Etter $t$ minutter har det gått $\\dfrac{t}{10}$ timinuttsperioder, så $D(t)=70\\cdot 0{,}6^{t/10}$ og $T(t)=20+70\\cdot 0{,}6^{t/10}$.<br><em>Vanlig feil:</em> å lage modellen $T(t)=90\\cdot b^t$. Den går mot $0\\,^\\circ$C, men grøten kan ikke bli kaldere enn rommet.",
        "<strong>c)</strong> $T(20)=20+70\\cdot 0{,}36=45{,}2\\,^\\circ$C og $T(30)=20+70\\cdot 0{,}216=35{,}12\\,^\\circ$C.",
        "<strong>d)</strong> $30\\,^\\circ$C betyr $D=10$. $D(30)=15{,}12$ og $D(40)=70\\cdot 0{,}6^4=70\\cdot 0{,}1296\\approx 9{,}07$. Grøten passerer $30\\,^\\circ$C mellom $30$ og $40$ minutter.<br><strong>Svar:</strong> $T(t)=20+70\\cdot 0{,}6^{t/10}$. Ca. $45\\,^\\circ$C etter $20$ min, ca. $35\\,^\\circ$C etter $30$ min, og $30\\,^\\circ$C mellom $30$ og $40$ min.",
      ],
    ),
    o(
      "6C.7",
      "<em>Del 1 · uten hjelpemidler · Krevende.</em> En kinosal har $400$ plasser. Med billettpris $100$ kr blir alle plassene solgt. For hver $5$ kr prisen øker, selges $10$ færre billetter.<br><br><strong>a)</strong> Vis at antall solgte billetter er $N(p)=600-2p$ når prisen er $p$ kr og $p\\ge 100$.<br><br><strong>b)</strong> Finn inntekten $I(p)$ og prisen som gir størst inntekt.<br><br><strong>c)</strong> Bestem et gyldighetsområde for modellen. Begrunn begge grensene.",
      "Antallet synker med $10$ per $5$ kr, altså $2$ billetter per krone. Inntekt er pris ganger antall.",
      [
        "<strong>a)</strong> Stigningstallet er $-\\dfrac{10}{5}=-2$ billetter per krone. Linja går gjennom $(100,400)$: $N(p)=400-2(p-100)=600-2p$.",
        "<strong>b)</strong> $I(p)=p(600-2p)=-2p^2+600p$. Toppunktet er i $p=-\\dfrac{600}{2\\cdot(-2)}=150$. Da selges $N(150)=300$ billetter, og $I(150)=150\\cdot 300=45\\,000$ kr.<br><em>Vanlig feil:</em> å finne prisen som gir flest solgte billetter. Det er inntekten, ikke antallet, som skal være størst.",
        "<strong>c)</strong> Nedre grense: For $p\\lt 100$ gir modellen mer enn $400$ billetter, men salen har bare $400$ plasser. Øvre grense: $N(p)\\ge 0$ gir $p\\le 300$.<br><strong>Svar:</strong> Pris $150$ kr gir størst inntekt, $45\\,000$ kr. Modellen gjelder for $100\\le p\\le 300$.",
      ],
    ),
  ],
  "7A": [
    o(
      "7A.9",
      "<em>Del 1 · uten hjelpemidler · Grunnleggende.</em> <strong>a)</strong> Et rektangel er $9$ cm bredt og $12$ cm langt. Finn lengden av diagonalen.<br><br><strong>b)</strong> Finn diagonalen i et kvadrat med side $3$. Gi eksakt svar.<br><br><strong>c)</strong> En trekant har sidene $9$, $12$ og $16$. Er den spissvinklet, rettvinklet eller stumpvinklet?",
      "Diagonalen deler rektangelet i to rettvinklede trekanter. I c) sammenligner du $c^2$ med $a^2+b^2$, der $c$ er den lengste siden.",
      [
        "<strong>a)</strong> $d^2=9^2+12^2=81+144=225$, så $d=15$ cm.",
        "<strong>b)</strong> $d^2=3^2+3^2=18$, så $d=\\sqrt{18}=\\sqrt{9\\cdot 2}=3\\sqrt 2$.<br><em>Vanlig feil:</em> å skrive $\\sqrt{18}=9\\sqrt 2$. Det er bare kvadrattallet $9$ som kommer ut av roten, som $3$.",
        "<strong>c)</strong> $9^2+12^2=225$ og $16^2=256$. Siden $256\\gt 225$, er vinkelen motsatt den lengste siden større enn $90^\\circ$.<br><strong>Svar:</strong> a) $15$ cm &nbsp; b) $3\\sqrt 2$ &nbsp; c) stumpvinklet",
      ],
    ),
    o(
      "7A.10",
      "<em>Del 1 · uten hjelpemidler · Middels.</em> Punktene $A(0,0)$, $B(4,2)$ og $C(1,-2)$ er hjørnene i en trekant.<br><br><strong>a)</strong> Finn lengdene $AB$, $AC$ og $BC$ eksakt.<br><br><strong>b)</strong> Vis at trekanten er rettvinklet. Hvor er den rette vinkelen?<br><br><strong>c)</strong> Finn arealet av trekanten.",
      "Avstanden mellom $(x_1,y_1)$ og $(x_2,y_2)$ er $\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$. Den rette vinkelen ligger motsatt den lengste siden.",
      [
        "<strong>a)</strong> $AB=\\sqrt{4^2+2^2}=\\sqrt{20}=2\\sqrt 5$, &nbsp; $AC=\\sqrt{1^2+(-2)^2}=\\sqrt 5$, &nbsp; $BC=\\sqrt{(1-4)^2+(-2-2)^2}=\\sqrt{9+16}=5$<br><em>Vanlig feil:</em> å regne $(-2-2)^2$ som $0$ eller $-16$. Det er $(-4)^2=16$.",
        "<strong>b)</strong> $AB^2+AC^2=20+5=25=BC^2$. Etter den omvendte pytagorassetningen er trekanten rettvinklet. Den rette vinkelen ligger motsatt $BC$, altså i $A$.",
        "<strong>c)</strong> Katetene er $AB$ og $AC$: $T=\\dfrac{1}{2}\\cdot 2\\sqrt 5\\cdot\\sqrt 5=\\dfrac{1}{2}\\cdot 2\\cdot 5=5$.<br><strong>Svar:</strong> Rettvinklet i $A$, og arealet er $5$.",
      ],
    ),
    o(
      "7A.11",
      "<figure class=\"task-figure fm-figur\"><svg class=\"fm-svg\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 340\" role=\"img\" aria-labelledby=\"t-7A11 d-7A11\" style=\"max-width:100%;height:auto\" font-family=\"KaTeX_Main, 'Latin Modern Math', 'STIX Two Math', 'Times New Roman', serif\"><title id=\"t-7A11\">Stige mot en vegg</title><desc id=\"d-7A11\">En stige på 3,0 m står mot en loddrett vegg med foten 1,2 m fra veggen. Stiplet: samme stige etter at foten har glidd 0,4 m lenger ut, slik at toppen står lavere.</desc><rect x=\"380\" y=\"30\" width=\"18\" height=\"270\" fill=\"var(--fig-grid,#e5e5e5)\" stroke=\"var(--fig-ink,#222)\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"300\" x2=\"440\" y2=\"300\" stroke=\"var(--fig-ink,#222)\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M366 300 L366 286 L380 286\" fill=\"none\" stroke=\"var(--fig-ink,#222)\" stroke-width=\"1.5\"/><line x1=\"272\" y1=\"300\" x2=\"380\" y2=\"52.5\" stroke=\"var(--fig-blue,#0072B2)\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"236\" y1=\"300\" x2=\"380\" y2=\"71.6\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"8 6\"/><text x=\"304\" y=\"170.3\" font-size=\"18\" text-anchor=\"end\" fill=\"var(--fig-ink,#222)\">3,0 m</text><text x=\"326\" y=\"326\" font-size=\"18\" text-anchor=\"middle\" fill=\"var(--fig-ink,#222)\">1,2 m</text><line x1=\"236\" y1=\"336\" x2=\"272\" y2=\"336\" stroke=\"#D55E00\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><text x=\"254\" y=\"330\" font-size=\"16\" text-anchor=\"middle\" fill=\"var(--fig-ink,#222)\">0,4 m</text><line x1=\"40\" y1=\"40\" x2=\"76\" y2=\"40\" stroke=\"var(--fig-blue,#0072B2)\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"86\" y=\"46\" font-size=\"17\" text-anchor=\"start\" fill=\"var(--fig-ink,#222)\">før</text><line x1=\"40\" y1=\"70\" x2=\"76\" y2=\"70\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"8 6\"/><text x=\"86\" y=\"76\" font-size=\"17\" text-anchor=\"start\" fill=\"var(--fig-ink,#222)\">etter</text></svg><figcaption>Stigen før og etter at foten har glidd $0{,}4$ m ut.</figcaption></figure><em>Del 2 · med vanlig kalkulator · Krevende.</em> En stige som er $3{,}0$ m lang, står mot en loddrett vegg. Foten står $1{,}2$ m fra veggen. Så glir foten $0{,}4$ m lenger ut.<br><br><strong>a)</strong> Hvor høyt opp på veggen når stigen før den glir?<br><br><strong>b)</strong> Hvor høyt når den etterpå?<br><br><strong>c)</strong> Hvor mye har toppen sunket?<br><br><strong>d)</strong> Forklar hvorfor toppen ikke synker $0{,}4$ m, selv om foten flytter seg $0{,}4$ m.",
      "Stigen er hypotenusen. Etter at foten har glidd, står den $1{,}6$ m fra veggen.",
      [
        "<strong>a)</strong> $h_1=\\sqrt{3{,}0^2-1{,}2^2}=\\sqrt{9-1{,}44}=\\sqrt{7{,}56}\\approx 2{,}75$ m<br><em>Vanlig feil:</em> å legge sammen kvadratene. Stigen er hypotenusen, så du skal trekke fra.",
        "<strong>b)</strong> $h_2=\\sqrt{3{,}0^2-1{,}6^2}=\\sqrt{9-2{,}56}=\\sqrt{6{,}44}\\approx 2{,}54$ m",
        "<strong>c)</strong> $2{,}750-2{,}538\\approx 0{,}21$ m",
        "<strong>d)</strong> Høyden er ikke en lineær funksjon av avstanden fra veggen. Når stigen står bratt, flytter foten seg mye før toppen synker merkbart. Lengden er fast, så $h^2+x^2=9$ hele tiden.<br><strong>Svar:</strong> Toppen synker fra ca. $2{,}75$ m til ca. $2{,}54$ m, altså ca. $0{,}21$ m.",
      ],
    ),
  ],
  "7B": [
    o(
      "7B.8",
      "<em>Del 1 · uten hjelpemidler · Grunnleggende.</em> Trekant $ABC$ har sidene $3$, $4$ og $5$. Trekant $DEF$ har sidene $7{,}5$, $10$ og $12{,}5$.<br><br><strong>a)</strong> Vis at trekantene er formlike, og finn forholdstallet $k$.<br><br><strong>b)</strong> Arealet av $ABC$ er $6$. Finn arealet av $DEF$.",
      "Sammenlign den korteste med den korteste, den mellomste med den mellomste og den lengste med den lengste.",
      [
        "<strong>a)</strong> $\\dfrac{7{,}5}{3}=2{,}5$, $\\dfrac{10}{4}=2{,}5$ og $\\dfrac{12{,}5}{5}=2{,}5$. Alle forholdene er like, så trekantene er formlike med $k=2{,}5$.",
        "<strong>b)</strong> Arealet blir $k^2=2{,}5^2=6{,}25$ ganger så stort: $6\\cdot 6{,}25=37{,}5$.<br><em>Vanlig feil:</em> å gange arealet med $k=2{,}5$. Både grunnlinja og høyden blir $k$ ganger så lange, så arealet blir $k^2$ ganger så stort.<br><strong>Svar:</strong> $k=2{,}5$ og arealet er $37{,}5$.",
      ],
    ),
    o(
      "7B.9",
      "<figure class=\"task-figure fm-figur\"><svg class=\"fm-svg\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 350\" role=\"img\" aria-labelledby=\"t-7B9 d-7B9\" style=\"max-width:100%;height:auto\" font-family=\"KaTeX_Main, 'Latin Modern Math', 'STIX Two Math', 'Times New Roman', serif\"><title id=\"t-7B9\">Speil på bakken mellom en person og et tre</title><desc id=\"d-7B9\">En person står 2,0 m fra et speil på bakken og ser toppen av et tre i speilet. Øynene er 1,6 m over bakken. Treet står 8,0 m fra speilet. Lysstrålen går fra tretoppen ned til speilet og opp til øynene.</desc><line x1=\"20\" y1=\"300\" x2=\"460\" y2=\"300\" stroke=\"var(--fig-ink,#222)\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"300\" x2=\"70\" y2=\"239.2\" stroke=\"var(--fig-blue,#0072B2)\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"239.2\" r=\"5\" fill=\"var(--fig-blue,#0072B2)\"/><line x1=\"450\" y1=\"300\" x2=\"450\" y2=\"56.8\" stroke=\"#009E73\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"239.2\" x2=\"146\" y2=\"300\" stroke=\"#D55E00\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"7 5\"/><line x1=\"146\" y1=\"300\" x2=\"450\" y2=\"56.8\" stroke=\"#D55E00\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"7 5\"/><rect x=\"134\" y=\"297\" width=\"24\" height=\"6\" fill=\"var(--fig-ink,#222)\"/><text x=\"60\" y=\"275.6\" font-size=\"17\" text-anchor=\"end\" fill=\"var(--fig-ink,#222)\">1,6 m</text><text x=\"108\" y=\"326\" font-size=\"17\" text-anchor=\"middle\" fill=\"var(--fig-ink,#222)\">2,0 m</text><text x=\"298\" y=\"326\" font-size=\"17\" text-anchor=\"middle\" fill=\"var(--fig-ink,#222)\">8,0 m</text><text x=\"438\" y=\"178.4\" font-size=\"20\" text-anchor=\"end\" fill=\"var(--fig-ink,#222)\" font-style=\"italic\">h</text><text x=\"146\" y=\"344\" font-size=\"16\" text-anchor=\"middle\" fill=\"var(--fig-ink,#222)\">speil</text></svg><figcaption>Lysstrålen fra tretoppen treffer speilet og går videre opp til øynene.</figcaption></figure><em>Del 1 · uten hjelpemidler · Middels.</em> Du legger et speil flatt på bakken og går bakover til du ser toppen av et tre i speilet. Da står du $2{,}0$ m fra speilet, og øynene dine er $1{,}6$ m over bakken. Speilet ligger $8{,}0$ m fra foten av treet.<br><br><strong>a)</strong> Forklar hvorfor de to trekantene på figuren er formlike. Lys reflekteres med samme vinkel inn og ut av et speil.<br><br><strong>b)</strong> Hvor høyt er treet?",
      "Begge trekantene har en rett vinkel ved bakken og en like stor vinkel ved speilet.",
      [
        "<strong>a)</strong> Både du og treet står loddrett, så begge trekantene har en rett vinkel ved bakken. Vinkelen mellom bakken og lysstrålen er lik på begge sider av speilet. To like vinkler betyr at trekantene er formlike.",
        "<strong>b)</strong> Samsvarende sider: $\\dfrac{h}{1{,}6}=\\dfrac{8{,}0}{2{,}0}=4$, så $h=4\\cdot 1{,}6=6{,}4$ m.<br><em>Vanlig feil:</em> å sette opp $\\dfrac{h}{1{,}6}=\\dfrac{2{,}0}{8{,}0}$. Høyden og avstanden som hører til <em>treet</em>, må stå på samme plass i brøkene.<br><strong>Svar:</strong> Treet er $6{,}4$ m høyt.",
      ],
    ),
    o(
      "7B.10",
      "<em>Del 1 · uten hjelpemidler · Krevende.</em> Trekant $ABC$ er rettvinklet i $C$. Høyden $CD$ står vinkelrett på hypotenusen $AB$.<br><br><strong>a)</strong> Forklar hvorfor $\\triangle ACD\\sim\\triangle CBD$.<br><br><strong>b)</strong> Bruk formlikheten til å vise at $CD^2=AD\\cdot DB$.<br><br><strong>c)</strong> Anta at $AD=4$ og $DB=9$. Finn $CD$, $AC$ og $BC$ eksakt, og kontroller med Pytagoras i $\\triangle ABC$.",
      "Kall $\\angle A=v$. Da er $\\angle ACD=90^\\circ-v$ og $\\angle B=90^\\circ-v$.",
      [
        "<strong>a)</strong> Begge trekantene har en rett vinkel i $D$. I $\\triangle ACD$ er $\\angle A=v$, så $\\angle ACD=90^\\circ-v$. I $\\triangle ABC$ er $\\angle B=90^\\circ-v$, og den vinkelen er også en vinkel i $\\triangle CBD$. Da har $\\triangle CBD$ vinklene $90^\\circ$, $90^\\circ-v$ og $v$, akkurat som $\\triangle ACD$. Trekantene er formlike.",
        "<strong>b)</strong> Samsvarende sider: $AD$ ligger motsatt vinkelen $90^\\circ-v$ i $\\triangle ACD$, og $CD$ ligger motsatt samme vinkel i $\\triangle CBD$. $CD$ i den første svarer til $DB$ i den andre. Derfor er $\\dfrac{AD}{CD}=\\dfrac{CD}{DB}$, og $CD^2=AD\\cdot DB$.<br><em>Vanlig feil:</em> å para sidene etter hvor de ligger på figuren i stedet for etter vinklene de ligger motsatt.",
        "<strong>c)</strong> $CD=\\sqrt{4\\cdot 9}=6$. &nbsp; $AC=\\sqrt{4^2+6^2}=\\sqrt{52}=2\\sqrt{13}$ og $BC=\\sqrt{9^2+6^2}=\\sqrt{117}=3\\sqrt{13}$.<br>Kontroll: $AC^2+BC^2=52+117=169=13^2=AB^2$.<br><strong>Svar:</strong> $CD=6$, $AC=2\\sqrt{13}$ og $BC=3\\sqrt{13}$.",
      ],
    ),
  ],
  "7C": [
    o(
      "7C.9",
      "<em>Del 2 · med vanlig kalkulator · Grunnleggende.</em> En rampe er $6{,}5$ m lang langs skråflaten og danner vinkelen $24^\\circ$ med bakken.<br><br><strong>a)</strong> Hvor høyt opp fører rampen?<br><br><strong>b)</strong> Hvor lang er rampen målt vannrett?",
      "Rampen er hypotenusen. Høyden ligger motsatt vinkelen, den vannrette lengden ligger inntil.",
      [
        "<strong>a)</strong> $\\sin 24^\\circ=\\dfrac{h}{6{,}5}$, så $h=6{,}5\\cdot\\sin 24^\\circ\\approx 2{,}64$ m.<br><em>Vanlig feil:</em> å ha kalkulatoren i radianer. Da gir $\\sin 24$ omtrent $-0{,}91$, og høyden blir negativ. Still kalkulatoren på grader (DEG).",
        "<strong>b)</strong> $\\cos 24^\\circ=\\dfrac{l}{6{,}5}$, så $l=6{,}5\\cdot\\cos 24^\\circ\\approx 5{,}94$ m. Kontroll: $2{,}64^2+5{,}94^2\\approx 42{,}25=6{,}5^2$.<br><strong>Svar:</strong> Ca. $2{,}64$ m høyt og ca. $5{,}94$ m vannrett.",
      ],
    ),
    o(
      "7C.10",
      "<em>Del 2 · med vanlig kalkulator · Middels.</em> Et symmetrisk saltak er $9{,}0$ m bredt. Mønet ligger $2{,}4$ m over toppen av veggene.<br><br><strong>a)</strong> Finn takvinkelen, altså vinkelen mellom taket og det vannrette.<br><br><strong>b)</strong> Hvor lang er hver takside fra veggen til mønet?",
      "Del taket i to like rettvinklede trekanter. Den vannrette kateten er halve bredden.",
      [
        "<strong>a)</strong> Den vannrette kateten er $4{,}5$ m. $\\tan v=\\dfrac{2{,}4}{4{,}5}$, så $v=\\tan^{-1}\\!\\left(\\dfrac{2{,}4}{4{,}5}\\right)\\approx 28{,}1^\\circ$.<br><em>Vanlig feil:</em> å bruke hele bredden $9{,}0$ m. Mønet står midt på, så hver halvdel er $4{,}5$ m.",
        "<strong>b)</strong> $s=\\sqrt{4{,}5^2+2{,}4^2}=\\sqrt{20{,}25+5{,}76}=\\sqrt{26{,}01}=5{,}1$ m<br><strong>Svar:</strong> Takvinkelen er ca. $28{,}1^\\circ$, og hver takside er $5{,}1$ m.",
      ],
    ),
    o(
      "7C.11",
      "<figure class=\"task-figure fm-figur\"><svg class=\"fm-svg\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 360\" role=\"img\" aria-labelledby=\"t-7C11 d-7C11\" style=\"max-width:100%;height:auto\" font-family=\"KaTeX_Main, 'Latin Modern Math', 'STIX Two Math', 'Times New Roman', serif\"><title id=\"t-7C11\">Hus og mast</title><desc id=\"d-7C11\">Fra taket på et 20 m høyt hus ser du foten av en mast under en senkningsvinkel på 30 grader og toppen av masten under en høydevinkel på 45 grader. Masten står på flat mark.</desc><line x1=\"20\" y1=\"330\" x2=\"460\" y2=\"330\" stroke=\"var(--fig-ink,#222)\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"50\" y=\"230\" width=\"50\" height=\"100\" fill=\"var(--fig-grid,#e5e5e5)\" stroke=\"var(--fig-ink,#222)\" stroke-width=\"1.5\"/><line x1=\"273.2\" y1=\"330\" x2=\"273.2\" y2=\"56.8\" stroke=\"var(--fig-blue,#0072B2)\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"230\" x2=\"298.2\" y2=\"230\" stroke=\"var(--fig-ink,#222)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 5\"/><line x1=\"100\" y1=\"230\" x2=\"273.2\" y2=\"330\" stroke=\"#D55E00\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"230\" x2=\"273.2\" y2=\"56.8\" stroke=\"#D55E00\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M139.8 253 A46 46 0 0 0 146 230\" fill=\"none\" stroke=\"var(--fig-ink,#222)\" stroke-width=\"1.5\"/><path d=\"M134 230 A34 34 0 0 0 124 206\" fill=\"none\" stroke=\"var(--fig-ink,#222)\" stroke-width=\"1.5\"/><text x=\"152\" y=\"254\" font-size=\"17\" text-anchor=\"start\" fill=\"var(--fig-ink,#222)\">30°</text><text x=\"140\" y=\"214\" font-size=\"17\" text-anchor=\"start\" fill=\"var(--fig-ink,#222)\">45°</text><text x=\"42\" y=\"286\" font-size=\"17\" text-anchor=\"end\" fill=\"var(--fig-ink,#222)\">20 m</text><text x=\"285.2\" y=\"193.4\" font-size=\"20\" text-anchor=\"start\" fill=\"var(--fig-ink,#222)\" font-style=\"italic\">h</text></svg><figcaption>Høydevinkel og senkningsvinkel fra taket.</figcaption></figure><em>Del 1 · uten hjelpemidler · Krevende.</em> Fra taket på et hus som er $20$ m høyt, ser du foten av en mast under en senkningsvinkel på $30^\\circ$. Toppen av masten ser du under en høydevinkel på $45^\\circ$. Masten står på flat mark.<br><br><strong>a)</strong> Vis at den vannrette avstanden fra huset til masten er $20\\sqrt 3$ m.<br><br><strong>b)</strong> Finn høyden $h$ av masten eksakt.<br><br><strong>c)</strong> Bruk $\\sqrt 3\\approx 1{,}73$ og finn høyden med én desimal.",
      "Den stiplede vannrette linja deler figuren i to rettvinklede trekanter. $\\tan 30^\\circ=\\dfrac{1}{\\sqrt 3}$ og $\\tan 45^\\circ=1$.",
      [
        "<strong>a)</strong> I den nedre trekanten er den motstående kateten $20$ m: $\\tan 30^\\circ=\\dfrac{20}{d}$, så $d=\\dfrac{20}{\\tan 30^\\circ}=20\\sqrt 3$ m.<br><em>Vanlig feil:</em> å bruke $\\tan 30^\\circ=\\dfrac{d}{20}$. Vinkelen ligger ved taket, så $20$ m er motstående katet.",
        "<strong>b)</strong> I den øvre trekanten er $\\tan 45^\\circ=\\dfrac{x}{d}=1$, så delen av masten over takhøyden er $x=20\\sqrt 3$. Hele masten er $h=20+20\\sqrt 3=20(1+\\sqrt 3)$ m.",
        "<strong>c)</strong> $h\\approx 20\\cdot 2{,}73=54{,}6$ m<br><strong>Svar:</strong> $h=20(1+\\sqrt 3)\\approx 54{,}6$ m",
      ],
    ),
  ],
  "7D": [
    o(
      "7D.8",
      "<em>Del 1 · uten hjelpemidler · Grunnleggende.</em> <strong>a)</strong> Finn eksakt $\\sin 135^\\circ$, $\\cos 120^\\circ$ og $\\tan 120^\\circ$.<br><br><strong>b)</strong> Forklar med enhetssirkelen hvorfor $\\cos 120^\\circ$ er negativ, mens $\\sin 120^\\circ$ er positiv.",
      "Bruk $\\sin(180^\\circ-v)=\\sin v$ og $\\cos(180^\\circ-v)=-\\cos v$.",
      [
        "<strong>a)</strong> $\\sin 135^\\circ=\\sin 45^\\circ=\\dfrac{\\sqrt 2}{2}$. &nbsp; $\\cos 120^\\circ=-\\cos 60^\\circ=-\\dfrac{1}{2}$. &nbsp; $\\tan 120^\\circ=\\dfrac{\\sin 120^\\circ}{\\cos 120^\\circ}=\\dfrac{\\frac{\\sqrt 3}{2}}{-\\frac{1}{2}}=-\\sqrt 3$.<br><em>Vanlig feil:</em> å gi $\\tan 120^\\circ$ positivt fortegn. Telleren er positiv og nevneren negativ.",
        "<strong>b)</strong> Punktet for $120^\\circ$ på enhetssirkelen ligger i andre kvadrant, til venstre for $y$-aksen og over $x$-aksen. $\\cos v$ er $x$-koordinaten, som er negativ, og $\\sin v$ er $y$-koordinaten, som er positiv.<br><strong>Svar:</strong> $\\dfrac{\\sqrt 2}{2}$, $-\\dfrac{1}{2}$ og $-\\sqrt 3$",
      ],
    ),
    o(
      "7D.9",
      "<em>Del 1 · uten hjelpemidler · Middels.</em> Løs likningene for $0^\\circ\\le v\\le 180^\\circ$.<br><br><strong>a)</strong> $2\\sin v-1=0$<br><br><strong>b)</strong> $2\\cos v+1=0$<br><br><strong>c)</strong> Forklar hvorfor a) har to løsninger, mens b) bare har én.",
      "Skriv likningene som $\\sin v=\\dots$ og $\\cos v=\\dots$ først.",
      [
        "<strong>a)</strong> $\\sin v=\\dfrac{1}{2}$ gir $v=30^\\circ$ og $v=180^\\circ-30^\\circ=150^\\circ$.<br><em>Vanlig feil:</em> å stoppe ved $30^\\circ$. Supplementvinkelen har samme sinusverdi.",
        "<strong>b)</strong> $\\cos v=-\\dfrac{1}{2}$ gir $v=180^\\circ-60^\\circ=120^\\circ$.",
        "<strong>c)</strong> $\\sin v$ er $y$-koordinaten. Den vannrette linja $y=\\dfrac{1}{2}$ treffer den øvre halvsirkelen i to punkter. $\\cos v$ er $x$-koordinaten, og den loddrette linja $x=-\\dfrac{1}{2}$ treffer den øvre halvsirkelen i bare ett punkt.<br><strong>Svar:</strong> a) $30^\\circ$ og $150^\\circ$ &nbsp; b) $120^\\circ$",
      ],
    ),
    o(
      "7D.10",
      "<em>Del 2 · med vanlig kalkulator · Krevende.</em> Punktet $P(-2,5)$ ligger på en sirkel med sentrum i origo. Vinkelen $v$ er vinkelen mellom den positive $x$-aksen og linja $OP$.<br><br><strong>a)</strong> Finn radien $r$ eksakt.<br><br><strong>b)</strong> Finn $\\sin v$, $\\cos v$ og $\\tan v$ eksakt.<br><br><strong>c)</strong> Finn $v$. Kalkulatoren gir $\\tan^{-1}(-2{,}5)\\approx -68{,}2^\\circ$. Forklar hvorfor det ikke er svaret.",
      "På en sirkel med radius $r$ er $P=(r\\cos v,\\,r\\sin v)$. Bruk $\\cos^{-1}$, som alltid gir en vinkel mellom $0^\\circ$ og $180^\\circ$.",
      [
        "<strong>a)</strong> $r=\\sqrt{(-2)^2+5^2}=\\sqrt{29}$",
        "<strong>b)</strong> $\\sin v=\\dfrac{5}{\\sqrt{29}}$, &nbsp; $\\cos v=-\\dfrac{2}{\\sqrt{29}}$ &nbsp; og &nbsp; $\\tan v=\\dfrac{5}{-2}=-\\dfrac{5}{2}$",
        "<strong>c)</strong> $v=\\cos^{-1}\\!\\left(-\\dfrac{2}{\\sqrt{29}}\\right)\\approx 111{,}8^\\circ$. Kontroll: $180^\\circ-68{,}2^\\circ=111{,}8^\\circ$. Punktet ligger i andre kvadrant, så $v$ må være stump. $\\tan^{-1}$ gir alltid en vinkel mellom $-90^\\circ$ og $90^\\circ$, og bommer derfor her.<br><em>Vanlig feil:</em> å bruke $\\tan^{-1}$ ukritisk. Bruk $\\cos^{-1}$, eller legg til $180^\\circ$ når punktet ligger i andre kvadrant.<br><strong>Svar:</strong> $r=\\sqrt{29}$ og $v\\approx 111{,}8^\\circ$",
      ],
    ),
  ],
  "7E": [
    o(
      "7E.8",
      "<em>Del 1 · uten hjelpemidler · Grunnleggende.</em> <strong>a)</strong> To sider i en trekant er $8$ og $5$, og vinkelen mellom dem er $150^\\circ$. Finn arealet.<br><br><strong>b)</strong> Hva blir arealet hvis vinkelen i stedet er $30^\\circ$? Forklar resultatet.",
      "Arealsetningen: $T=\\dfrac{1}{2}ab\\sin C$. Husk at $\\sin 150^\\circ=\\sin 30^\\circ$.",
      [
        "<strong>a)</strong> $T=\\dfrac{1}{2}\\cdot 8\\cdot 5\\cdot\\sin 150^\\circ=20\\cdot\\dfrac{1}{2}=10$<br><em>Vanlig feil:</em> å bruke en vinkel som ikke ligger mellom de to sidene.",
        "<strong>b)</strong> $T=20\\cdot\\sin 30^\\circ=10$. Arealet blir det samme fordi $\\sin 150^\\circ=\\sin 30^\\circ$. Høyden på siden $8$ er $5\\sin C$, og den er like stor i begge trekantene.<br><strong>Svar:</strong> Arealet er $10$ i begge tilfellene.",
      ],
    ),
    o(
      "7E.9",
      "<em>Del 2 · med vanlig kalkulator · Middels.</em> Et trekantet seil har to sider på $4{,}2$ m og $3{,}6$ m, og vinkelen mellom dem er $72^\\circ$. Seilmakeren tar $850$ kr per kvadratmeter seilduk.<br><br><strong>a)</strong> Finn arealet av seilet.<br><br><strong>b)</strong> Hva koster seilduken?",
      "Bruk arealsetningen med de to sidene og vinkelen mellom dem.",
      [
        "<strong>a)</strong> $T=\\dfrac{1}{2}\\cdot 4{,}2\\cdot 3{,}6\\cdot\\sin 72^\\circ\\approx 7{,}56\\cdot 0{,}951\\approx 7{,}19$ m$^2$<br><em>Vanlig feil:</em> å glemme faktoren $\\dfrac{1}{2}$. Da blir arealet dobbelt så stort, som et parallellogram.",
        "<strong>b)</strong> $7{,}19\\cdot 850\\approx 6111$ kr. Regn med uavrundet areal og rund av til slutt.<br><strong>Svar:</strong> Ca. $7{,}19$ m$^2$, og duken koster ca. $6110$ kr.",
      ],
    ),
    o(
      "7E.10",
      "<em>Del 1 · uten hjelpemidler · Krevende.</em> Et parallellogram har sidene $5$ og $8$. Den ene vinkelen er $v$.<br><br><strong>a)</strong> Forklar hvorfor arealet er $A(v)=40\\sin v$.<br><br><strong>b)</strong> Hvor stort kan arealet bli? Hvilken vinkel gir det største arealet?<br><br><strong>c)</strong> For hvilke vinkler er arealet $20$? Forklar hvorfor de to svarene gir parallellogrammer med samme form.",
      "En diagonal deler parallellogrammet i to like store trekanter med sidene $5$ og $8$ og vinkelen $v$ mellom dem.",
      [
        "<strong>a)</strong> Diagonalen deler parallellogrammet i to kongruente trekanter. Hver har arealet $\\dfrac{1}{2}\\cdot 5\\cdot 8\\cdot\\sin v=20\\sin v$. Til sammen blir det $40\\sin v$.",
        "<strong>b)</strong> $\\sin v\\le 1$, og $\\sin v=1$ bare når $v=90^\\circ$. Det største arealet er $40$, og da er parallellogrammet et rektangel.",
        "<strong>c)</strong> $40\\sin v=20$ gir $\\sin v=\\dfrac{1}{2}$, altså $v=30^\\circ$ eller $v=150^\\circ$. To nabovinkler i et parallellogram har sum $180^\\circ$. Et parallellogram med en vinkel på $30^\\circ$ har derfor også vinkler på $150^\\circ$, så de to svarene beskriver samme parallellogram.<br><em>Vanlig feil:</em> å forkaste $150^\\circ$ fordi den er stump. Arealsetningen gjelder også for stumpe vinkler.<br><strong>Svar:</strong> Størst areal $40$ ved $90^\\circ$. Arealet er $20$ når $v=30^\\circ$ eller $v=150^\\circ$.",
      ],
    ),
  ],
  "7F": [
    o(
      "7F.8",
      "<em>Del 2 · med vanlig kalkulator · Grunnleggende.</em> I trekant $ABC$ er $\\angle A=50^\\circ$, $\\angle B=65^\\circ$ og $c=10$.<br><br><strong>a)</strong> Finn $\\angle C$. Hva kan du si om trekanten?<br><br><strong>b)</strong> Finn $a$ og $b$ med sinussetningen.",
      "Siden $c$ ligger motsatt $\\angle C$. Bruk $\\dfrac{a}{\\sin A}=\\dfrac{c}{\\sin C}$.",
      [
        "<strong>a)</strong> $\\angle C=180^\\circ-50^\\circ-65^\\circ=65^\\circ$. Da er $\\angle B=\\angle C$, så trekanten er likebeint med $b=c$.",
        "<strong>b)</strong> $a=\\dfrac{10\\cdot\\sin 50^\\circ}{\\sin 65^\\circ}\\approx 8{,}45$ og $b=\\dfrac{10\\cdot\\sin 65^\\circ}{\\sin 65^\\circ}=10$.<br><em>Vanlig feil:</em> å bruke $\\angle A$ sammen med siden $c$ i samme brøk. Siden og vinkelen i en brøk må ligge motsatt hverandre.<br><strong>Svar:</strong> $\\angle C=65^\\circ$, $a\\approx 8{,}45$ og $b=10$.",
      ],
    ),
    o(
      "7F.9",
      "<em>Del 2 · med vanlig kalkulator · Middels.</em> I trekant $ABC$ er $\\angle A=30^\\circ$, $a=6$ og $b=8$.<br><br><strong>a)</strong> Vis uten kalkulator at $\\sin B=\\dfrac{2}{3}$.<br><br><strong>b)</strong> Forklar hvorfor det finnes to trekanter, og finn $\\angle B$ i begge.<br><br><strong>c)</strong> Finn $\\angle C$ og $c$ i begge trekantene.",
      "$\\sin B=\\dfrac{b\\sin A}{a}$. Den andre kandidaten er $180^\\circ-B$. Sjekk at vinkelsummen blir under $180^\\circ$.",
      [
        "<strong>a)</strong> $\\sin B=\\dfrac{8\\cdot\\sin 30^\\circ}{6}=\\dfrac{8\\cdot\\frac{1}{2}}{6}=\\dfrac{4}{6}=\\dfrac{2}{3}$",
        "<strong>b)</strong> $B_1=\\sin^{-1}\\!\\left(\\dfrac{2}{3}\\right)\\approx 41{,}8^\\circ$ og $B_2=180^\\circ-41{,}8^\\circ=138{,}2^\\circ$. Begge gir vinkelsum under $180^\\circ$ sammen med $30^\\circ$, fordi $30^\\circ+138{,}2^\\circ=168{,}2^\\circ$. Derfor finnes to trekanter.<br><em>Vanlig feil:</em> å stoppe ved svaret fra kalkulatoren. $\\sin^{-1}$ gir bare den spisse vinkelen.",
        "<strong>c)</strong> Trekant 1: $C_1=180^\\circ-30^\\circ-41{,}8^\\circ=108{,}2^\\circ$ og $c_1=\\dfrac{6\\sin 108{,}2^\\circ}{\\sin 30^\\circ}\\approx 11{,}40$.<br>Trekant 2: $C_2=180^\\circ-30^\\circ-138{,}2^\\circ=11{,}8^\\circ$ og $c_2=\\dfrac{6\\sin 11{,}8^\\circ}{\\sin 30^\\circ}\\approx 2{,}46$.<br><strong>Svar:</strong> $B\\approx 41{,}8^\\circ$, $C\\approx 108{,}2^\\circ$, $c\\approx 11{,}4$, eller $B\\approx 138{,}2^\\circ$, $C\\approx 11{,}8^\\circ$, $c\\approx 2{,}46$.",
      ],
    ),
    o(
      "7F.10",
      "<figure class=\"task-figure fm-figur\"><svg class=\"fm-svg\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 360\" role=\"img\" aria-labelledby=\"t-7F10 d-7F10\" style=\"max-width:100%;height:auto\" font-family=\"KaTeX_Main, 'Latin Modern Math', 'STIX Two Math', 'Times New Roman', serif\"><title id=\"t-7F10\">Båt som seiler nordover og et fyr</title><desc id=\"d-7F10\">En båt seiler rett nord fra A til B, en strekning på 5 km. Fra A ligger fyret F 32 grader øst for nord. Fra B ligger fyret 58 grader øst for nord.</desc><line x1=\"150\" y1=\"340\" x2=\"150\" y2=\"40\" stroke=\"var(--fig-ink,#222)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"6 5\"/><path d=\"M150 26 L156 40 L144 40 Z\" fill=\"var(--fig-ink,#222)\"/><text x=\"136\" y=\"36\" font-size=\"17\" text-anchor=\"end\" fill=\"var(--fig-ink,#222)\">N</text><line x1=\"150\" y1=\"330\" x2=\"150\" y2=\"180\" stroke=\"var(--fig-blue,#0072B2)\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"330\" x2=\"303.8\" y2=\"83.9\" stroke=\"#D55E00\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"180\" x2=\"303.8\" y2=\"83.9\" stroke=\"#D55E00\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"150\" cy=\"330\" r=\"5\" fill=\"var(--fig-ink,#222)\"/><text x=\"140\" y=\"336\" font-size=\"19\" text-anchor=\"end\" fill=\"var(--fig-ink,#222)\" font-style=\"italic\">A</text><circle cx=\"150\" cy=\"180\" r=\"5\" fill=\"var(--fig-ink,#222)\"/><text x=\"140\" y=\"186\" font-size=\"19\" text-anchor=\"end\" fill=\"var(--fig-ink,#222)\" font-style=\"italic\">B</text><circle cx=\"303.8\" cy=\"83.9\" r=\"5\" fill=\"var(--fig-ink,#222)\"/><text x=\"313.8\" y=\"79.9\" font-size=\"19\" text-anchor=\"start\" fill=\"var(--fig-ink,#222)\" font-style=\"italic\">F</text><text x=\"138\" y=\"261\" font-size=\"17\" text-anchor=\"end\" fill=\"var(--fig-ink,#222)\">5 km</text><path d=\"M150 290 A40 40 0 0 1 171.2 296.1\" fill=\"none\" stroke=\"var(--fig-ink,#222)\" stroke-width=\"1.5\"/><path d=\"M150 150 A30 30 0 0 1 175.4 164.1\" fill=\"none\" stroke=\"var(--fig-ink,#222)\" stroke-width=\"1.5\"/><text x=\"156\" y=\"280\" font-size=\"17\" text-anchor=\"start\" fill=\"var(--fig-ink,#222)\">32°</text><text x=\"168\" y=\"146\" font-size=\"17\" text-anchor=\"start\" fill=\"var(--fig-ink,#222)\">58°</text></svg><figcaption>Båten seiler fra $A$ til $B$ og peiler fyret $F$ fra begge punktene.</figcaption></figure><em>Del 2 · med vanlig kalkulator · Krevende.</em> En båt seiler rett nord. I punktet $A$ ligger et fyr $F$ i retning $32^\\circ$ øst for nord. Etter $5{,}0$ km, i punktet $B$, ligger fyret i retning $58^\\circ$ øst for nord.<br><br><strong>a)</strong> Finn de tre vinklene i trekant $ABF$.<br><br><strong>b)</strong> Hvor langt er det fra $B$ til fyret?<br><br><strong>c)</strong> Båten fortsetter rett nord. Hvor nær fyret kommer den?",
      "Vinkelen ved $B$ inne i trekanten er $180^\\circ-58^\\circ$. Den korteste avstanden fra fyret til kurslinja står vinkelrett på kurslinja.",
      [
        "<strong>a)</strong> $\\angle A=32^\\circ$, &nbsp; $\\angle B=180^\\circ-58^\\circ=122^\\circ$ &nbsp; og &nbsp; $\\angle F=180^\\circ-32^\\circ-122^\\circ=26^\\circ$<br><em>Vanlig feil:</em> å bruke $58^\\circ$ som vinkelen ved $B$. Peilingen er målt fra nord, men vinkelen i trekanten ligger mellom $BA$ (sør) og $BF$.",
        "<strong>b)</strong> $BF$ ligger motsatt $\\angle A$, og $AB=5{,}0$ ligger motsatt $\\angle F$: $BF=\\dfrac{5{,}0\\cdot\\sin 32^\\circ}{\\sin 26^\\circ}\\approx 6{,}04$ km.",
        "<strong>c)</strong> Den korteste avstanden er den vinkelrette avstanden fra $F$ til kurslinja: $d=BF\\cdot\\sin 58^\\circ\\approx 6{,}04\\cdot 0{,}848\\approx 5{,}13$ km.<br><strong>Svar:</strong> $BF\\approx 6{,}0$ km, og båten kommer ca. $5{,}1$ km fra fyret.",
      ],
    ),
  ],
  "7G": [
    o(
      "7G.8",
      "<em>Del 1 · uten hjelpemidler · Grunnleggende.</em> I trekant $ABC$ er $a=5$, $b=8$ og $\\angle C=60^\\circ$.<br><br><strong>a)</strong> Finn $c$ eksakt.<br><br><strong>b)</strong> Hvorfor kan du ikke bruke sinussetningen her?",
      "$c^2=a^2+b^2-2ab\\cos C$ og $\\cos 60^\\circ=\\dfrac{1}{2}$.",
      [
        "<strong>a)</strong> $c^2=25+64-2\\cdot 5\\cdot 8\\cdot\\dfrac{1}{2}=89-40=49$, så $c=7$.<br><em>Vanlig feil:</em> å regne $89-2\\cdot 5\\cdot 8\\cdot\\cos 60^\\circ$ som $(89-80)\\cdot\\dfrac{1}{2}$. Gang ut leddet $2ab\\cos C$ først.",
        "<strong>b)</strong> Sinussetningen trenger en side og vinkelen motsatt den. Her kjenner vi to sider og vinkelen mellom dem (SVS), men ingen vinkel motsatt en kjent side.<br><strong>Svar:</strong> $c=7$",
      ],
    ),
    o(
      "7G.9",
      "<em>Del 2 · med vanlig kalkulator · Middels.</em> Fra en hytte går to turstier rett fram. Den ene er $3{,}2$ km lang, den andre $4{,}5$ km. Vinkelen mellom stiene er $64^\\circ$.<br><br><strong>a)</strong> Hvor langt er det i luftlinje mellom endepunktene av stiene?<br><br><strong>b)</strong> Hvilken vinkel danner luftlinja med den korteste stien?",
      "To sider og vinkelen mellom dem gir den tredje siden med cosinussetningen.",
      [
        "<strong>a)</strong> $c^2=3{,}2^2+4{,}5^2-2\\cdot 3{,}2\\cdot 4{,}5\\cdot\\cos 64^\\circ\\approx 30{,}49-12{,}63=17{,}86$, så $c\\approx 4{,}23$ km.",
        "<strong>b)</strong> Vinkelen ved endepunktet av den korteste stien ligger motsatt siden $4{,}5$:<br>$\\cos v=\\dfrac{3{,}2^2+c^2-4{,}5^2}{2\\cdot 3{,}2\\cdot c}\\approx\\dfrac{10{,}24+17{,}86-20{,}25}{27{,}05}\\approx 0{,}290$, så $v\\approx 73{,}1^\\circ$.<br><em>Vanlig feil:</em> å bruke den avrundede verdien $4{,}2$ i b). Bruk $c^2$ fra a) direkte.<br><strong>Svar:</strong> Ca. $4{,}23$ km, og vinkelen er ca. $73^\\circ$.",
      ],
    ),
    o(
      "7G.10",
      "<em>Del 1 · uten hjelpemidler · Krevende.</em> En trekant har sidene $5$, $6$ og $9$.<br><br><strong>a)</strong> Finn $\\cos$ til den største vinkelen eksakt. Er trekanten stumpvinklet?<br><br><strong>b)</strong> Finn $\\sin$ til den samme vinkelen eksakt.<br><br><strong>c)</strong> Finn arealet av trekanten eksakt.",
      "Den største vinkelen ligger motsatt den lengste siden. Bruk $\\sin^2 v+\\cos^2 v=1$ og arealsetningen.",
      [
        "<strong>a)</strong> $\\cos v=\\dfrac{5^2+6^2-9^2}{2\\cdot 5\\cdot 6}=\\dfrac{25+36-81}{60}=-\\dfrac{20}{60}=-\\dfrac{1}{3}$. Cosinus er negativ, så vinkelen er stump.<br><em>Vanlig feil:</em> å sette den lengste siden inn blant de to første leddene. Siden motsatt vinkelen er den som trekkes fra.",
        "<strong>b)</strong> $\\sin^2 v=1-\\dfrac{1}{9}=\\dfrac{8}{9}$. Vinkelen ligger mellom $0^\\circ$ og $180^\\circ$, så $\\sin v\\gt 0$ og $\\sin v=\\dfrac{\\sqrt 8}{3}=\\dfrac{2\\sqrt 2}{3}$.",
        "<strong>c)</strong> $T=\\dfrac{1}{2}\\cdot 5\\cdot 6\\cdot\\dfrac{2\\sqrt 2}{3}=10\\sqrt 2$<br><strong>Svar:</strong> $\\cos v=-\\dfrac{1}{3}$ (stump), $\\sin v=\\dfrac{2\\sqrt 2}{3}$ og $T=10\\sqrt 2\\approx 14{,}1$.",
      ],
    ),
  ],
};
