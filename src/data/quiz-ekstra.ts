import type { QuizQuestion } from "./types";

// Nye quizspørsmål (kap 1–7): Del 2 uten GeoGebra, prøving i stedet for logaritmer, sin⁻¹/cos⁻¹,
// modeller gjennom punkter, faktorsetningen med ukjent d og typiske feil. Legges etter de vanlige spørsmålene.
export const EKSTRA_QUIZ: Record<string, QuizQuestion[]> = {
  "1A": [
    {
      sporsmal: "Hvilken ulikhet beskriver intervallet $\\langle -3, 4]$?",
      alternativer: ["$-3\\lt x\\lt 4$", "$-3\\le x\\lt 4$", "$-3\\le x\\le 4$", "$-3\\lt x\\le 4$"],
      riktigSvar: 3,
      forklaring: "Vinkelparentesen ved $-3$ betyr at $-3$ ikke er med. Hakeparentesen ved $4$ betyr at $4$ er med. Derfor $-3\\lt x\\le 4$.",
    },
    {
      sporsmal: "Løs likningen $|2x-1|=7$.",
      alternativer: ["$x=3$ eller $x=-4$", "$x=4$ eller $x=-3$", "Likningen har ingen løsning", "$x=4$"],
      riktigSvar: 1,
      forklaring: "$2x-1=7$ gir $x=4$, og $2x-1=-7$ gir $x=-3$. Den vanligste feilen er å glemme tilfellet der uttrykket inni er negativt.",
    },
  ],
  "1B": [
    {
      sporsmal: "Hva er $\\sqrt{48}$ skrevet så enkelt som mulig?",
      alternativer: ["$2\\sqrt{12}$", "$4\\sqrt{3}$", "$16\\sqrt{3}$", "$24$"],
      riktigSvar: 1,
      forklaring: "$48=16\\cdot 3$, så $\\sqrt{48}=\\sqrt{16}\\cdot\\sqrt{3}=4\\sqrt{3}$. $2\\sqrt{12}$ har riktig verdi, men er ikke ferdig forenklet, fordi $12=4\\cdot 3$.",
    },
    {
      sporsmal: "Hvilke tall må du prøve å dele med for å avgjøre om $97$ er et primtall?",
      alternativer: ["Alle tall fra $2$ til $96$", "Bare $2$ og $3$", "Alle primtall mindre enn $50$", "$2$, $3$, $5$ og $7$"],
      riktigSvar: 3,
      forklaring: "$\\sqrt{97}\\approx 9{,}8$. Hvis $97$ har to faktorer, må den minste være høyst $9$. Det holder derfor å prøve primtallene $2$, $3$, $5$ og $7$. Ingen av dem går opp, så $97$ er et primtall.",
    },
  ],
  "1C": [
    {
      sporsmal: "Hva er MFM av $12$ og $18$?",
      alternativer: ["$6$", "$72$", "$216$", "$36$"],
      riktigSvar: 3,
      forklaring: "$12=2^2\\cdot 3$ og $18=2\\cdot 3^2$. MFM tar med hver primfaktor med høyeste eksponent: $2^2\\cdot 3^2=36$. $216=12\\cdot 18$ er et felles multiplum, men ikke det minste. $6$ er SFF.",
    },
    {
      sporsmal: "Hva er $\\dfrac{2}{3}:\\dfrac{4}{9}$?",
      alternativer: ["$\\dfrac{8}{27}$", "$\\dfrac{2}{3}$", "$\\dfrac{3}{2}$", "$\\dfrac{6}{12}$"],
      riktigSvar: 2,
      forklaring: "Å dele på en brøk er det samme som å gange med den omvendte: $\\dfrac{2}{3}\\cdot\\dfrac{9}{4}=\\dfrac{18}{12}=\\dfrac{3}{2}$. $\\dfrac{8}{27}$ får du hvis du ganger i stedet for å dele.",
    },
  ],
  "1D": [
    {
      sporsmal: "Hva er $\\left(\\dfrac{2}{3}\\right)^{-2}$?",
      alternativer: ["$\\dfrac{4}{9}$", "$\\dfrac{9}{4}$", "$-\\dfrac{4}{9}$", "$-\\dfrac{9}{4}$"],
      riktigSvar: 1,
      forklaring: "Negativ eksponent snur brøken: $\\left(\\dfrac{2}{3}\\right)^{-2}=\\left(\\dfrac{3}{2}\\right)^2=\\dfrac{9}{4}$. Svaret blir ikke negativt.",
    },
    {
      sporsmal: "Skriv $\\dfrac{9^2\\cdot 3^{-1}}{27}$ som en potens av $3$.",
      alternativer: ["$3^1$", "$3^2$", "$3^0$", "$3^{-1}$"],
      riktigSvar: 2,
      forklaring: "$9^2=3^4$ og $27=3^3$. Da er uttrykket $\\dfrac{3^4\\cdot 3^{-1}}{3^3}=3^{4-1-3}=3^0=1$.",
    },
  ],
  "1E": [
    {
      sporsmal: "Regn ut $(4\\cdot 10^{-3})\\cdot(5\\cdot 10^{7})$. Skriv svaret på standardform.",
      alternativer: ["$2\\cdot 10^{5}$", "$2\\cdot 10^{4}$", "$9\\cdot 10^{4}$", "$20\\cdot 10^{4}$"],
      riktigSvar: 0,
      forklaring: "$4\\cdot 5=20$ og $10^{-3}\\cdot 10^7=10^4$. $20\\cdot 10^4$ er ikke standardform, fordi $20\\gt 10$. $20\\cdot 10^4=2\\cdot 10^5$.",
    },
    {
      sporsmal: "Hvor mange gjeldende siffer har $0{,}0450$?",
      alternativer: ["$3$", "$2$", "$5$", "$4$"],
      riktigSvar: 0,
      forklaring: "Nullene foran $4$ viser bare hvor kommaet står, og teller ikke. Sifrene $4$, $5$ og den siste nullen teller. Det gir tre gjeldende siffer.",
    },
  ],
  "1F": [
    {
      sporsmal: "Hvilken påstand er sann?",
      alternativer: ["$x\\gt 1\\Rightarrow x\\gt 2$", "$x^2=4\\Leftrightarrow x=2$", "$x=2\\Rightarrow x^2=4$", "$x^2=4\\Rightarrow x=2$"],
      riktigSvar: 2,
      forklaring: "Hvis $x=2$, er $x^2=4$. Men fra $x^2=4$ følger ikke $x=2$, fordi $x=-2$ også gir $4$. Derfor gjelder bare pilen mot høyre.",
    },
    {
      sporsmal: "Hvilket tall er et moteksempel til påstanden «$n^2+n+1$ er et primtall for alle naturlige tall $n$»?",
      alternativer: ["$n=2$", "$n=4$", "$n=3$", "$n=1$"],
      riktigSvar: 1,
      forklaring: "$n=1$, $2$ og $3$ gir primtallene $3$, $7$ og $13$. $n=4$ gir $21=3\\cdot 7$, som ikke er et primtall. Ett slikt tall er nok til å motbevise påstanden.",
    },
  ],
  "2A": [
    {
      sporsmal: "Hva er $3-2(x-4)$ skrevet så enkelt som mulig?",
      alternativer: ["$11-2x$", "$-5-2x$", "$7-2x$", "$x-4$"],
      riktigSvar: 0,
      forklaring: "$-2(x-4)=-2x+8$. Da er $3-2x+8=11-2x$. $-5-2x$ får du hvis du glemmer at $-2\\cdot(-4)=+8$.",
    },
    {
      sporsmal: "Et rektangel har sider $x+5$ og $x-2$. Hvilket uttrykk gir arealet?",
      alternativer: ["$2x+3$", "$x^2+3x+10$", "$x^2+3x-10$", "$x^2-10$"],
      riktigSvar: 2,
      forklaring: "$(x+5)(x-2)=x^2-2x+5x-10=x^2+3x-10$. Alle fire produktene må med. $2x+3$ er halve omkretsen.",
    },
  ],
  "2B": [
    {
      sporsmal: "Regn ut $99^2$ uten kalkulator ved hjelp av en kvadratsetning.",
      alternativer: ["$9801$", "$9800$", "$9999$", "$9899$"],
      riktigSvar: 0,
      forklaring: "$99^2=(100-1)^2=10\\,000-2\\cdot 100\\cdot 1+1=9801$. $9999$ får du hvis du glemmer midtleddet.",
    },
    {
      sporsmal: "Hva er $(x-3)^2-(x+3)^2$ skrevet så enkelt som mulig?",
      alternativer: ["$0$", "$-18$", "$12x$", "$-12x$"],
      riktigSvar: 3,
      forklaring: "$(x^2-6x+9)-(x^2+6x+9)=-12x$. Husk parentes rundt det andre kvadratet når det trekkes fra.",
    },
  ],
  "2C": [
    {
      sporsmal: "Faktoriser $6x^2-9x$ så langt som mulig.",
      alternativer: ["$3(2x^2-3x)$", "$3x(2x-9)$", "$x(6x-9)$", "$3x(2x-3)$"],
      riktigSvar: 3,
      forklaring: "Den største felles faktoren er $3x$: $6x^2-9x=3x(2x-3)$. De to midterste svarene er riktige omskrivinger, men ikke ferdig faktorisert.",
    },
    {
      sporsmal: "Hvilken omskriving viser at summen av tre hele tall som følger etter hverandre, alltid er delelig med $3$?",
      alternativer: ["$1+2+3=6$", "$2n+(2n+1)+(2n+2)=6n+3$", "$n+(n+1)+(n+2)=3(n+1)$", "$n+n+n=3n$"],
      riktigSvar: 2,
      forklaring: "Tre tall som følger etter hverandre, kan skrives $n$, $n+1$ og $n+2$. Summen er $3n+3=3(n+1)$, som har faktoren $3$. Et talleksempel er ikke et bevis.",
    },
  ],
  "2D": [
    {
      sporsmal: "Faktoriser $x^2-2x-15$.",
      alternativer: ["$(x-5)(x+3)$", "$(x+5)(x-3)$", "$(x-15)(x+1)$", "$(x-5)(x-3)$"],
      riktigSvar: 0,
      forklaring: "Vi trenger to tall med produkt $-15$ og sum $-2$. Det er $-5$ og $3$. $(x+5)(x-3)$ har riktig produkt, men sum $+2$.",
    },
    {
      sporsmal: "Hva er $x^2+6x+2$ skrevet på formen $(x+p)^2+q$?",
      alternativer: ["$(x+3)^2+2$", "$(x+6)^2-34$", "$(x+3)^2-7$", "$(x+3)^2+11$"],
      riktigSvar: 2,
      forklaring: "$(x+3)^2=x^2+6x+9$. For å få $+2$ må vi trekke fra $7$: $x^2+6x+2=(x+3)^2-9+2=(x+3)^2-7$.",
    },
  ],
  "2E": [
    {
      sporsmal: "Forkort $\\dfrac{x^2-9}{x^2+3x}$, der $x\\neq 0$ og $x\\neq -3$.",
      alternativer: ["$\\dfrac{x+3}{x}$", "$-\\dfrac{3}{x}$", "$\\dfrac{x-3}{x}$", "$\\dfrac{-9}{3x}$"],
      riktigSvar: 2,
      forklaring: "Faktoriser først: $\\dfrac{(x-3)(x+3)}{x(x+3)}=\\dfrac{x-3}{x}$. Å stryke $x^2$ mot $x^2$ er feil, fordi det er ledd og ikke faktorer.",
    },
    {
      sporsmal: "Trekk sammen $\\dfrac{1}{x}+\\dfrac{2}{x+1}$.",
      alternativer: ["$\\dfrac{2x+1}{x(x+1)}$", "$\\dfrac{3}{x(x+1)}$", "$\\dfrac{3x+1}{x(x+1)}$", "$\\dfrac{3}{2x+1}$"],
      riktigSvar: 2,
      forklaring: "Fellesnevneren er $x(x+1)$: $\\dfrac{x+1}{x(x+1)}+\\dfrac{2x}{x(x+1)}=\\dfrac{3x+1}{x(x+1)}$. Tellere og nevnere kan ikke legges sammen hver for seg.",
    },
  ],
  "2F": [
    {
      sporsmal: "Sentrerte sekskanttall er gitt ved $C_n=3n^2-3n+1$. Hvilken figur er den første med mer enn $500$ prikker?",
      alternativer: ["Figur $13$", "Figur $15$", "Figur $12$", "Figur $14$"],
      riktigSvar: 3,
      forklaring: "Uten digitale verktøy kan du prøve: $C_{13}=469$ og $C_{14}=547$. Figur $14$ er den første med over $500$. Du kan også løse $3n^2-3n+1=500$ med abc-formelen og få $n\\approx 13{,}4$.",
    },
    {
      sporsmal: "Løs formelen $A=\\dfrac{(a+b)h}{2}$ med hensyn på $b$.",
      alternativer: ["$b=\\dfrac{A}{2h}-a$", "$b=\\dfrac{2A}{h}-a$", "$b=\\dfrac{2A-a}{h}$", "$b=\\dfrac{2A}{h}+a$"],
      riktigSvar: 1,
      forklaring: "Gang med $2$ og del på $h$: $a+b=\\dfrac{2A}{h}$. Trekk så fra $a$: $b=\\dfrac{2A}{h}-a$.",
    },
  ],
  "3A": [
    {
      sporsmal: "Løs likningen $\\dfrac{x}{2}-\\dfrac{x-1}{3}=2$.",
      alternativer: ["$x=2$", "$x=14$", "$x=12$", "$x=10$"],
      riktigSvar: 3,
      forklaring: "Gang med $6$: $3x-2(x-1)=12$, altså $3x-2x+2=12$ og $x=10$. $x=14$ får du hvis du skriver $-2x-2$ i stedet for $-2x+2$.",
    },
    {
      sporsmal: "Abonnement A koster $149+3x$ kr og abonnement B koster $99+5x$ kr, der $x$ er antall GB. Ved hvilket forbruk koster de like mye?",
      alternativer: ["$25$ GB", "$31$ GB", "$50$ GB", "$12{,}5$ GB"],
      riktigSvar: 0,
      forklaring: "$149+3x=99+5x$ gir $50=2x$ og $x=25$. Kontroll: $149+75=224$ og $99+125=224$.",
    },
  ],
  "3B": [
    {
      sporsmal: "Løs formelen $s=\\dfrac{1}{2}at^2$ med hensyn på $t$, der $t\\gt 0$.",
      alternativer: ["$t=\\dfrac{2s}{a}$", "$t=\\sqrt{\\dfrac{s}{2a}}$", "$t=\\dfrac{\\sqrt{2s}}{a}$", "$t=\\sqrt{\\dfrac{2s}{a}}$"],
      riktigSvar: 3,
      forklaring: "Gang med $2$ og del på $a$: $t^2=\\dfrac{2s}{a}$. Ta kvadratroten: $t=\\sqrt{\\dfrac{2s}{a}}$. Den vanligste feilen er å glemme roten.",
    },
    {
      sporsmal: "Gitt $F=\\dfrac{9}{5}C+32$. Hva er $C$ når $F=50$?",
      alternativer: ["$-10$", "$10$", "$18$", "$122$"],
      riktigSvar: 1,
      forklaring: "$50-32=18$, og $18\\cdot\\dfrac{5}{9}=10$. $122$ får du hvis du setter $50$ inn som $C$.",
    },
  ],
  "3C": [
    {
      sporsmal: "Hva er løsningene av $x^2=5x$?",
      alternativer: ["$x=0$ eller $x=5$", "$x=\\pm\\sqrt{5}$", "$x=0$", "$x=5$"],
      riktigSvar: 0,
      forklaring: "Flytt alt til én side og faktoriser: $x(x-5)=0$. Deler du på $x$, mister du løsningen $x=0$.",
    },
    {
      sporsmal: "Løs $(x-2)^2=9$.",
      alternativer: ["$x=5$", "$x=5$ eller $x=-1$", "$x=\\pm 3$", "$x=11$"],
      riktigSvar: 1,
      forklaring: "$x-2=3$ eller $x-2=-3$, så $x=5$ eller $x=-1$. Husk at både $3$ og $-3$ gir $9$ når de kvadreres.",
    },
  ],
  "3D": [
    {
      sporsmal: "Hvor mange løsninger har likningen $2x^2-4x+3=0$?",
      alternativer: ["To", "Ingen", "Uendelig mange", "Én"],
      riktigSvar: 1,
      forklaring: "Diskriminanten er $b^2-4ac=16-24=-8$. Den er negativ, så likningen har ingen reelle løsninger.",
    },
    {
      sporsmal: "For hvilken positiv verdi av $k$ har $x^2+kx+9=0$ nøyaktig én løsning?",
      alternativer: ["$k=9$", "$k=6$", "$k=36$", "$k=3$"],
      riktigSvar: 1,
      forklaring: "Nøyaktig én løsning betyr $b^2-4ac=0$: $k^2-36=0$, så $k=6$ (eller $-6$). Da er $x^2+6x+9=(x+3)^2$.",
    },
  ],
  "3E": [
    {
      sporsmal: "Hvilke løsninger har $\\dfrac{x}{x-2}=\\dfrac{2}{x-2}$?",
      alternativer: ["$x=0$", "$x=-2$", "Ingen løsning", "$x=2$"],
      riktigSvar: 2,
      forklaring: "Ganger vi med $x-2$, får vi $x=2$. Men da er nevneren $0$, så $x=2$ er en falsk løsning. Likningen har ingen løsning.",
    },
    {
      sporsmal: "$6$ arbeidere bruker $10$ dager på en jobb. Hvor mange dager bruker $4$ arbeidere som jobber like fort?",
      alternativer: ["$6\\tfrac{2}{3}$ dager", "$15$ dager", "$8$ dager", "$12$ dager"],
      riktigSvar: 1,
      forklaring: "Antall arbeidere og antall dager er omvendt proporsjonale: $6\\cdot 10=4\\cdot d$, så $d=15$. $6\\tfrac23$ får du hvis du regner som om de var proporsjonale.",
    },
  ],
  "3F": [
    {
      sporsmal: "Hvilken faktorisering er riktig for $2x^2-2x-12$?",
      alternativer: ["$(2x-3)(x+4)$", "$(x-3)(x+2)$", "$2(x-3)(x+2)$", "$2(x+3)(x-2)$"],
      riktigSvar: 2,
      forklaring: "Nullpunktene er $x=3$ og $x=-2$, og tallet foran $x^2$ er $2$. Da er $2x^2-2x-12=2(x-3)(x+2)$. Det er lett å glemme faktoren $2$.",
    },
    {
      sporsmal: "Er $x=2$ et nullpunkt for $f(x)=x^3-3x^2+4$?",
      alternativer: ["Ja, fordi $f(2)=0$", "Nei, fordi $f(2)=-4$", "Nei, fordi $f(2)=4$", "Ja, fordi $f(0)=4$"],
      riktigSvar: 0,
      forklaring: "$f(2)=8-12+4=0$. Derfor er $x=2$ et nullpunkt, og $(x-2)$ er en faktor i $f(x)$.",
    },
  ],
  "3G": [
    {
      sporsmal: "Divisjonen $(x^3-2x^2+dx+6):(x-3)$ går opp. Hva er $d$?",
      alternativer: ["$d=-13$", "$d=5$", "$d=-15$", "$d=-5$"],
      riktigSvar: 3,
      forklaring: "Divisjonen går opp når $P(3)=0$: $27-18+3d+6=0$, så $3d=-15$ og $d=-5$. Setter du inn $x=-3$ ved en feil, får du $d=-13$.",
    },
    {
      sporsmal: "Hva er resten når $x^3+2x-5$ deles på $x-1$?",
      alternativer: ["$-2$", "$-8$", "$0$", "$2$"],
      riktigSvar: 0,
      forklaring: "Resten er $P(1)=1+2-5=-2$. $-8$ er $P(-1)$, som hører til divisjon med $x+1$.",
    },
  ],
  "4A": [
    {
      sporsmal: "Hva er den største mulige definisjonsmengden til $f(x)=\\sqrt{6-2x}$?",
      alternativer: ["$[0, 3]$", "$\\langle\\leftarrow, 3\\rangle$", "$\\langle\\leftarrow, 3]$", "$[3,\\to\\rangle$"],
      riktigSvar: 2,
      forklaring: "Uttrykket under rottegnet må være minst $0$: $6-2x\\ge 0$ gir $x\\le 3$. $x=3$ er med, fordi $\\sqrt{0}=0$.",
    },
    {
      sporsmal: "Gitt $f(x)=x^2-4x$ med $D_f=[0, 5]$. Hva er $V_f$?",
      alternativer: ["$[-4,\\to\\rangle$", "$[-4, 0]$", "$[-4, 5]$", "$[0, 5]$"],
      riktigSvar: 2,
      forklaring: "Bunnpunktet er $(2,-4)$. Endepunktene gir $f(0)=0$ og $f(5)=5$. Minste verdi er $-4$ og største er $5$.",
    },
  ],
  "4B": [
    {
      sporsmal: "En linje går gjennom $(2, 1)$ og $(6,-7)$. Hva er stigningstallet?",
      alternativer: ["$-\\dfrac{1}{2}$", "$2$", "$-2$", "$-\\dfrac{3}{2}$"],
      riktigSvar: 2,
      forklaring: "$a=\\dfrac{-7-1}{6-2}=\\dfrac{-8}{4}=-2$. Bytter du om teller og nevner, får du $-\\dfrac12$.",
    },
    {
      sporsmal: "Linja $l$ har stigningstall $\\dfrac{2}{3}$. Hva er stigningstallet til en linje som står vinkelrett på $l$?",
      alternativer: ["$-\\dfrac{2}{3}$", "$-\\dfrac{3}{2}$", "$\\dfrac{3}{2}$", "$\\dfrac{2}{3}$"],
      riktigSvar: 1,
      forklaring: "Vinkelrette linjer har $a_1\\cdot a_2=-1$. Da er $a_2=-\\dfrac{3}{2}$, fordi $\\dfrac23\\cdot\\left(-\\dfrac32\\right)=-1$.",
    },
  ],
  "4C": [
    {
      sporsmal: "En parabel har nullpunktene $x=-1$ og $x=5$ og går gjennom $(0,-10)$. Hva er funksjonsuttrykket?",
      alternativer: ["$f(x)=2(x-1)(x+5)$", "$f(x)=2(x+1)(x-5)$", "$f(x)=-2(x+1)(x-5)$", "$f(x)=(x+1)(x-5)$"],
      riktigSvar: 1,
      forklaring: "Nullpunktene gir $f(x)=a(x+1)(x-5)$. $f(0)=-5a=-10$, så $a=2$. Uten $a$ går grafen gjennom $(0,-5)$.",
    },
    {
      sporsmal: "Hvor ligger toppunktet til $f(x)=-x^2+6x-5$?",
      alternativer: ["$(3, 4)$", "$(3,-4)$", "$(-3,-32)$", "$(6,-5)$"],
      riktigSvar: 0,
      forklaring: "Symmetrilinja er $x=-\\dfrac{b}{2a}=-\\dfrac{6}{-2}=3$. $f(3)=-9+18-5=4$.",
    },
  ],
  "4D": [
    {
      sporsmal: "Hva er asymptotene til $f(x)=\\dfrac{4x-2}{2x+6}$?",
      alternativer: ["$x=-3$ og $y=4$", "$x=-3$ og $y=-\\dfrac{1}{3}$", "$x=3$ og $y=2$", "$x=-3$ og $y=2$"],
      riktigSvar: 3,
      forklaring: "Nevneren er $0$ når $x=-3$. Den vannrette asymptoten er forholdet mellom tallene foran $x$: $y=\\dfrac{4}{2}=2$.",
    },
    {
      sporsmal: "Funksjonen $f(x)=\\dfrac{ax+1}{x-2}$ har vannrett asymptote $y=3$. Hva er $a$?",
      alternativer: ["$a=3$", "$a=2$", "$a=-2$", "$a=\\dfrac{1}{3}$"],
      riktigSvar: 0,
      forklaring: "Den vannrette asymptoten er $y=\\dfrac{a}{1}=a$. Da må $a=3$.",
    },
  ],
  "4E": [
    {
      sporsmal: "Løs $2\\cdot x^{1{,}5}=54$, der $x\\gt 0$, uten digitale verktøy.",
      alternativer: ["$x=3$", "$x=13{,}5$", "$x=9$", "$x=18$"],
      riktigSvar: 2,
      forklaring: "Del på $2$: $x^{1{,}5}=27$. Opphøy i $\\dfrac{1}{1{,}5}=\\dfrac{2}{3}$: $x=27^{2/3}=\\left(\\sqrt[3]{27}\\right)^2=3^2=9$.",
    },
    {
      sporsmal: "$A(x)=0{,}5\\cdot x^{2{,}4}$. Omtrent hvor mange prosent øker $A$ når $x$ øker med $10\\,\\%$?",
      alternativer: ["$2{,}4\\,\\%$", "$24\\,\\%$", "$10\\,\\%$", "$25{,}7\\,\\%$"],
      riktigSvar: 3,
      forklaring: "Vekstfaktoren for $A$ er $1{,}1^{2{,}4}\\approx 1{,}257$, altså en økning på ca. $25{,}7\\,\\%$. Å gange $10\\,\\%$ med $2{,}4$ gir bare et grovt anslag.",
    },
  ],
  "4F": [
    {
      sporsmal: "En verdi er $V(t)=1000\\cdot 1{,}08^t$. Mellom hvilke to hele år passerer verdien $2000$?",
      alternativer: ["Mellom $t=9$ og $t=10$", "Mellom $t=8$ og $t=9$", "Mellom $t=12$ og $t=13$", "Mellom $t=24$ og $t=25$"],
      riktigSvar: 0,
      forklaring: "Vi løser $1{,}08^t=2$ ved prøving: $1{,}08^9\\approx 1{,}999$ og $1{,}08^{10}\\approx 2{,}159$. Svaret ligger mellom $9$ og $10$. $12{,}5$ år får du hvis du regner med lik økning i kroner hvert år.",
    },
    {
      sporsmal: "$f(x)=a\\cdot b^x$ går gjennom $(1, 6)$ og $(3, 54)$. Hva er $b$?",
      alternativer: ["$b=9$", "$b=3$", "$b=24$", "$b=-3$"],
      riktigSvar: 1,
      forklaring: "Del likningene på hverandre: $\\dfrac{a\\cdot b^3}{a\\cdot b}=b^2=\\dfrac{54}{6}=9$. Vekstfaktoren må være positiv, så $b=3$. $b=9$ er $b^2$.",
    },
  ],
  "4G": [
    {
      sporsmal: "Hva er gjennomsnittlig vekstfart for $f(x)=2^x$ fra $x=1$ til $x=4$?",
      alternativer: ["$\\dfrac{14}{3}$", "$14$", "$4$", "$6$"],
      riktigSvar: 0,
      forklaring: "$\\dfrac{f(4)-f(1)}{4-1}=\\dfrac{16-2}{3}=\\dfrac{14}{3}$. Glemmer du å dele på $3$, får du $14$.",
    },
    {
      sporsmal: "Hvordan kan du anslå den momentane vekstfarten til $f$ i $x=2$ uten digitale verktøy?",
      alternativer: ["Regne ut $f(2{,}01)-f(1{,}99)$", "Regne ut $f(2)$", "Regne ut $\\dfrac{f(2)}{2}$", "Regne ut $\\dfrac{f(2{,}01)-f(1{,}99)}{0{,}02}$"],
      riktigSvar: 3,
      forklaring: "Gjennomsnittlig vekstfart over et lite intervall rundt $x=2$ er et godt anslag. Husk å dele på lengden av intervallet, $0{,}02$.",
    },
  ],
  "4H": [
    {
      sporsmal: "Gitt $f(x)=x^3-3x$. For hvilke $x$ har grafen vannrett tangent?",
      alternativer: ["$x=-\\sqrt{3}$ og $x=\\sqrt{3}$", "Bare $x=1$", "$x=0$", "$x=-1$ og $x=1$"],
      riktigSvar: 3,
      forklaring: "$f'(x)=3x^2-3=0$ gir $x^2=1$, så $x=\\pm 1$. $\\pm\\sqrt3$ er nullpunktene til $f$, ikke til $f'$.",
    },
    {
      sporsmal: "Hva er likningen for tangenten til $f(x)=x^2+1$ i punktet der $x=1$?",
      alternativer: ["$y=2x+2$", "$y=2x$", "$y=x+1$", "$y=2$"],
      riktigSvar: 1,
      forklaring: "$f(1)=2$ og $f'(1)=2$. Tangenten er $y=2(x-1)+2=2x$.",
    },
  ],
  "5A": [
    {
      sporsmal: "Løs likningssettet $x+y=7$ og $x-y=1$.",
      alternativer: ["$x=4$, $y=3$", "$x=7$, $y=0$", "$x=3$, $y=4$", "$x=4$, $y=-3$"],
      riktigSvar: 0,
      forklaring: "Legg sammen likningene: $2x=8$, så $x=4$. Da er $y=7-4=3$. Kontroll: $4-3=1$.",
    },
    {
      sporsmal: "Hva skjer når du løser $2x+4y=6$ og $x+2y=3$ med addisjonsmetoden?",
      alternativer: ["Du får $0=0$, så det er uendelig mange løsninger", "Du får nøyaktig én løsning", "Du får $x=0$", "Du får $0=3$, så det er ingen løsning"],
      riktigSvar: 0,
      forklaring: "Den første likningen er den andre ganget med $2$. Trekker du $2\\cdot$(andre) fra den første, får du $0=0$. Linjene er like, så alle punkter på linja er løsninger.",
    },
    {
      sporsmal: "Tre kaffe og to boller koster $110$ kr. Én kaffe og fire boller koster $120$ kr. Hvilket likningssett beskriver dette?",
      alternativer: ["$3k+2b=120$ og $k+4b=110$", "$3k+2b=110$ og $k+4b=120$", "$2k+3b=110$ og $4k+b=120$", "$k+b=110$ og $k+b=120$"],
      riktigSvar: 1,
      forklaring: "La $k$ være prisen for en kaffe og $b$ prisen for en bolle. Hver opplysning gir én likning: $3k+2b=110$ og $k+4b=120$.",
    },
  ],
  "5B": [
    {
      sporsmal: "Prisen for en taxitur er $P=ax+b$. En tur på $10$ km koster $230$ kr, og en tur på $20$ km koster $380$ kr. Hva er $a$?",
      alternativer: ["$23$ kr per km", "$19$ kr per km", "$150$ kr per km", "$15$ kr per km"],
      riktigSvar: 3,
      forklaring: "Trekk den første likningen fra den andre: $10a=150$, så $a=15$. Da er $b=230-150=80$.",
    },
    {
      sporsmal: "Du blander $x$ liter saft med $10\\,\\%$ sukker og $y$ liter saft med $40\\,\\%$ sukker. Du får $6$ liter med $20\\,\\%$ sukker. Hvilken likning beskriver mengden sukker?",
      alternativer: ["$x+y=1{,}2$", "$10x+40y=6$", "$0{,}1x+0{,}4y=20$", "$0{,}1x+0{,}4y=1{,}2$"],
      riktigSvar: 3,
      forklaring: "Sukkeret i blandingen er $20\\,\\%$ av $6$ liter, altså $1{,}2$ liter. Det kommer fra $0{,}1x$ og $0{,}4y$. Den andre likningen er $x+y=6$.",
    },
    {
      sporsmal: "Hvorfor bør du sette prøve når du har løst en tekstoppgave med likningssett?",
      alternativer: ["Fordi likningssett alltid har to løsninger", "For å finne den tredje ukjente", "For å sjekke at løsningen passer med alle opplysningene i teksten", "Fordi addisjonsmetoden ofte gir feil fortegn på $x$"],
      riktigSvar: 2,
      forklaring: "Prøven avslører både regnefeil og feil i likningene du satte opp. Sett svaret inn i teksten, ikke bare i likningene.",
    },
  ],
  "5C": [
    {
      sporsmal: "Løs likningssettet $x+y+z=6$, $y+z=5$ og $z=2$.",
      alternativer: ["$x=1$, $y=3$, $z=2$", "$x=2$, $y=2$, $z=2$", "$x=1$, $y=2$, $z=3$", "$x=3$, $y=1$, $z=2$"],
      riktigSvar: 0,
      forklaring: "Start nedenfra: $z=2$ gir $y=5-2=3$, og da er $x=6-3-2=1$.",
    },
    {
      sporsmal: "En parabel $y=ax^2+bx+c$ går gjennom punktet $(0, 3)$. Hva vet du da?",
      alternativer: ["$c=3$", "$a=3$", "$a+b+c=3$", "$b=3$"],
      riktigSvar: 0,
      forklaring: "Setter du inn $x=0$, forsvinner $ax^2$ og $bx$, og du står igjen med $y=c$. Da er $c=3$, og du har to ukjente igjen.",
    },
    {
      sporsmal: "Hvor mange uavhengige opplysninger trenger du for å bestemme $a$, $b$ og $c$ i $y=ax^2+bx+c$?",
      alternativer: ["Én", "Tre", "To", "Fire"],
      riktigSvar: 1,
      forklaring: "Tre ukjente krever tre likninger, for eksempel tre punkter på grafen.",
    },
  ],
  "5D": [
    {
      sporsmal: "En andregradsmodell går gjennom $(0, 2)$, $(1, 5)$ og $(2, 12)$. Hva er modellen?",
      alternativer: ["$y=x^2+2x+2$", "$y=2x^2+x+2$", "$y=3x^2+2$", "$y=2x^2+2x+1$"],
      riktigSvar: 1,
      forklaring: "$(0,2)$ gir $c=2$. Da gir de to andre punktene $a+b=3$ og $4a+2b=10$. Det gir $a=2$ og $b=1$.",
    },
    {
      sporsmal: "$P(x)=x^3-7x+d$ har nullpunktet $x=2$. Hva er $d$?",
      alternativer: ["$d=2$", "$d=-6$", "$d=6$", "$d=14$"],
      riktigSvar: 2,
      forklaring: "Faktorsetningen: $P(2)=8-14+d=0$, så $d=6$. Setter du inn $x=-2$ ved en feil, får du $d=-6$.",
    },
    {
      sporsmal: "Hvilken opplysning gir konstantleddet $d$ i $P(x)=ax^3+bx^2+cx+d$ direkte?",
      alternativer: ["Et nullpunkt", "$P(1)$", "Toppunktet", "$P(0)$"],
      riktigSvar: 3,
      forklaring: "$P(0)=d$, fordi alle de andre leddene inneholder $x$.",
    },
  ],
  "5E": [
    {
      sporsmal: "Løs likningssettet $y=x^2$ og $y=x+2$.",
      alternativer: ["$(-2, 4)$ og $(1, 1)$", "$(2, 4)$ og $(-1, 1)$", "$(2, 4)$", "$(4, 2)$ og $(1,-1)$"],
      riktigSvar: 1,
      forklaring: "$x^2=x+2$ gir $x^2-x-2=0$, altså $(x-2)(x+1)=0$. $x=2$ gir $y=4$, og $x=-1$ gir $y=1$.",
    },
    {
      sporsmal: "Hvor mange skjæringspunkter har grafene til $y=x^2+1$ og $y=2x$?",
      alternativer: ["Ingen", "To", "Tre", "Ett"],
      riktigSvar: 3,
      forklaring: "$x^2+1=2x$ gir $x^2-2x+1=(x-1)^2=0$. Bare $x=1$ er en løsning, så linja tangerer parabelen i $(1,2)$.",
    },
    {
      sporsmal: "Hva er et godt første steg når du skal løse $xy=12$ og $x+y=7$?",
      alternativer: ["Skriv $y=7-x$ og sett inn i $xy=12$", "Legg sammen likningene", "Del den første likningen på den andre", "Sett $x=y$"],
      riktigSvar: 0,
      forklaring: "Innsettingsmetoden gir én likning med én ukjent: $x(7-x)=12$, altså $x^2-7x+12=0$, med løsningene $x=3$ og $x=4$.",
    },
  ],
  "5F": [
    {
      sporsmal: "Løs ulikheten $-3x+6\\gt 0$.",
      alternativer: ["$x\\lt -2$", "$x\\gt -2$", "$x\\gt 2$", "$x\\lt 2$"],
      riktigSvar: 3,
      forklaring: "$-3x\\gt -6$. Når vi deler på $-3$, snur ulikhetstegnet: $x\\lt 2$.",
    },
    {
      sporsmal: "En tur koster $50+12x$ kr, der $x$ er antall km. Prisen skal være høyst $200$ kr. Hvilken ulikhet beskriver dette?",
      alternativer: ["$50+12x\\lt 200$", "$50+12x\\le 200$", "$50+12x\\ge 200$", "$50+12x\\gt 200$"],
      riktigSvar: 1,
      forklaring: "«Høyst $200$» betyr at prisen kan være $200$ eller mindre. Det gir $\\le$.",
    },
    {
      sporsmal: "Løs ulikheten $2(x-1)\\le x+3$.",
      alternativer: ["$x\\le 4$", "$x\\ge 5$", "$x\\le 5$", "$x\\le 1$"],
      riktigSvar: 2,
      forklaring: "$2x-2\\le x+3$ gir $x\\le 5$. Her deler vi ikke på et negativt tall, så tegnet snus ikke.",
    },
  ],
  "5G": [
    {
      sporsmal: "Løs ulikheten $x^2-x-6\\lt 0$.",
      alternativer: ["$x\\lt -2$ eller $x\\gt 3$", "$-3\\lt x\\lt 2$", "$-2\\lt x\\lt 3$", "$x\\lt 3$"],
      riktigSvar: 2,
      forklaring: "$x^2-x-6=(x-3)(x+2)$. Fortegnslinja viser at produktet er negativt mellom nullpunktene, altså $-2\\lt x\\lt 3$.",
    },
    {
      sporsmal: "For hvilke $x$ er $x^2\\ge 9$?",
      alternativer: ["$x\\ge \\pm 3$", "$x\\le -3$ eller $x\\ge 3$", "$-3\\le x\\le 3$", "$x\\ge 3$"],
      riktigSvar: 1,
      forklaring: "$x^2-9=(x-3)(x+3)\\ge 0$ utenfor nullpunktene. Også negative tall som $-4$ gir $x^2\\ge 9$.",
    },
    {
      sporsmal: "Hvorfor kan du ikke dele på $x$ når du løser $x^2\\gt 2x$?",
      alternativer: ["Fordi $x^2$ alltid er positiv", "Fordi svaret da blir et intervall", "Fordi $x$ kan være negativ, og da snus ulikhetstegnet", "Fordi det er ulovlig å dele på bokstaver"],
      riktigSvar: 2,
      forklaring: "Vi vet ikke fortegnet til $x$. Flytt heller alt til én side: $x(x-2)\\gt 0$, og bruk fortegnslinje. Svaret er $x\\lt 0$ eller $x\\gt 2$.",
    },
  ],
  "5H": [
    {
      sporsmal: "Løs ulikheten $\\dfrac{x-1}{x+2}\\ge 0$.",
      alternativer: ["$x\\lt -2$ eller $x\\ge 1$", "$x\\le -2$ eller $x\\ge 1$", "$x\\ge 1$", "$-2\\lt x\\le 1$"],
      riktigSvar: 0,
      forklaring: "Fortegnslinja for teller og nevner viser at brøken er positiv for $x\\lt -2$ og $x\\gt 1$. $x=1$ gir $0$ og er med. $x=-2$ gir null i nevneren og er ikke med.",
    },
    {
      sporsmal: "Hvorfor kan du ikke gange med $x-3$ på begge sider av $\\dfrac{2}{x-3}\\lt 1$?",
      alternativer: ["Fordi fortegnet til $x-3$ er ukjent", "Fordi det gir en andregradsulikhet", "Fordi brøken da blir større", "Fordi $x-3$ alltid er negativ"],
      riktigSvar: 0,
      forklaring: "Er $x-3$ negativ, må ulikhetstegnet snus. Flytt heller alt til én side, skriv som én brøk og bruk fortegnslinje.",
    },
  ],
  "6A": [
    {
      sporsmal: "Tabellen viser $x$: $0, 1, 2, 3$ og $y$: $200, 180, 162, 145{,}8$. Hvilken modell passer?",
      alternativer: ["$y=200\\cdot 0{,}9^x$", "$y=200\\cdot 1{,}1^x$", "$y=200-0{,}9x$", "$y=200-20x$"],
      riktigSvar: 0,
      forklaring: "Forholdet mellom to naboverdier er hele tiden $0{,}9$: $\\dfrac{180}{200}=\\dfrac{162}{180}=0{,}9$. Like forhold gir en eksponentiell modell. Differansene er ikke like, så modellen er ikke lineær.",
    },
  ],
  "6C": [
    {
      sporsmal: "En bestand følger $N(t)=500\\cdot 1{,}06^t$. Mellom hvilke to hele år passerer bestanden $800$?",
      alternativer: ["Mellom $t=10$ og $t=11$", "Mellom $t=9$ og $t=10$", "Mellom $t=8$ og $t=9$", "Mellom $t=6$ og $t=7$"],
      riktigSvar: 2,
      forklaring: "Prøv med kalkulatoren: $N(8)\\approx 797$ og $N(9)\\approx 845$. Bestanden passerer $800$ mellom $t=8$ og $t=9$.",
    },
  ],
  "7A": [
    {
      sporsmal: "En rettvinklet trekant har katetene $5$ og $12$. Hvor lang er hypotenusen?",
      alternativer: ["$7$", "$13$", "$\\sqrt{119}$", "$17$"],
      riktigSvar: 1,
      forklaring: "$c^2=5^2+12^2=169$, så $c=13$. $17$ får du hvis du legger sammen sidene uten å kvadrere.",
    },
    {
      sporsmal: "Er en trekant med sidene $6$, $8$ og $11$ rettvinklet?",
      alternativer: ["Det kan ikke avgjøres uten en vinkel", "Ja, fordi $6+8\\gt 11$", "Nei, fordi $6^2+8^2\\neq 11^2$", "Ja, fordi $6^2+8^2=100$"],
      riktigSvar: 2,
      forklaring: "Hvis trekanten er rettvinklet, må den lengste siden være hypotenus: $6^2+8^2=100$, men $11^2=121$. Altså er den ikke rettvinklet.",
    },
    {
      sporsmal: "En stige på $5$ m står $1{,}4$ m fra veggen. Hvor høyt opp på veggen når stigen?",
      alternativer: ["$4{,}6$ m", "$4{,}8$ m", "$5{,}2$ m", "$3{,}6$ m"],
      riktigSvar: 1,
      forklaring: "Stigen er hypotenusen: $h^2=5^2-1{,}4^2=25-1{,}96=23{,}04$, så $h=4{,}8$ m.",
    },
    {
      sporsmal: "Hvor lang er diagonalen i et kvadrat med side $s$?",
      alternativer: ["$s^2$", "$\\dfrac{s}{\\sqrt{2}}$", "$2s$", "$s\\sqrt{2}$"],
      riktigSvar: 3,
      forklaring: "$d^2=s^2+s^2=2s^2$, så $d=s\\sqrt{2}$.",
    },
  ],
  "7B": [
    {
      sporsmal: "To formlike trekanter har sidene $4$, $6$, $8$ og $6$, $9$, $x$. Hva er $x$?",
      alternativer: ["$10$", "$16$", "$12$", "$10\\tfrac{2}{3}$"],
      riktigSvar: 2,
      forklaring: "Forholdet er $\\dfrac{6}{4}=1{,}5$. Da er $x=8\\cdot 1{,}5=12$. $10$ får du hvis du legger til $2$ i stedet for å gange.",
    },
    {
      sporsmal: "To formlike figurer har lengdeforhold $1:3$. Hva er forholdet mellom arealene?",
      alternativer: ["$1:3$", "$1:9$", "$1:6$", "$1:27$"],
      riktigSvar: 1,
      forklaring: "Arealet skaleres med kvadratet av lengdeforholdet: $3^2=9$.",
    },
    {
      sporsmal: "En stang på $2$ m kaster en skygge på $1{,}5$ m. Et tre kaster samtidig en skygge på $9$ m. Hvor høyt er treet?",
      alternativer: ["$13{,}5$ m", "$6{,}75$ m", "$12$ m", "$10{,}5$ m"],
      riktigSvar: 2,
      forklaring: "Solstrålene gir formlike trekanter: $\\dfrac{h}{9}=\\dfrac{2}{1{,}5}$, så $h=12$ m.",
    },
    {
      sporsmal: "Hvilken opplysning er nok til å vise at to trekanter er formlike?",
      alternativer: ["Begge har en rett vinkel", "To vinkler i den ene er like store som to vinkler i den andre", "Omkretsene er like", "Én side er like lang i begge"],
      riktigSvar: 1,
      forklaring: "Er to vinkler like, er også den tredje lik, fordi vinkelsummen er $180^\\circ$. Da er trekantene formlike.",
    },
  ],
  "7C": [
    {
      sporsmal: "I en rettvinklet trekant er hypotenusen $10$ og $\\sin v=0{,}6$. Hvor lang er den motstående kateten?",
      alternativer: ["$6$", "$8$", "$0{,}06$", "$16{,}7$"],
      riktigSvar: 0,
      forklaring: "$\\sin v=\\dfrac{\\text{motstående katet}}{\\text{hypotenus}}$, så motstående katet er $10\\cdot 0{,}6=6$.",
    },
    {
      sporsmal: "I en rettvinklet trekant er $\\tan v=\\dfrac{3}{4}$. Hva er $\\sin v$?",
      alternativer: ["$\\dfrac{3}{5}$", "$\\dfrac{4}{5}$", "$\\dfrac{4}{3}$", "$\\dfrac{3}{4}$"],
      riktigSvar: 0,
      forklaring: "Katetene kan være $3$ og $4$. Da er hypotenusen $5$, og $\\sin v=\\dfrac{3}{5}$.",
    },
    {
      sporsmal: "Hva er $v$ når $\\cos v=0{,}5$ og $0^\\circ\\lt v\\lt 90^\\circ$?",
      alternativer: ["$0{,}5^\\circ$", "$30^\\circ$", "$45^\\circ$", "$60^\\circ$"],
      riktigSvar: 3,
      forklaring: "Med $\\cos^{-1}$ på kalkulatoren får du $v=60^\\circ$. $30^\\circ$ er vinkelen der $\\sin v=0{,}5$.",
    },
    {
      sporsmal: "Du kjenner den hosliggende kateten $8$ og vinkelen $35^\\circ$. Hvilket uttrykk gir den motstående kateten?",
      alternativer: ["$8\\cdot\\cos 35^\\circ$", "$\\dfrac{8}{\\tan 35^\\circ}$", "$8\\cdot\\sin 35^\\circ$", "$8\\cdot\\tan 35^\\circ$"],
      riktigSvar: 3,
      forklaring: "$\\tan v=\\dfrac{\\text{motstående}}{\\text{hosliggende}}$, så motstående katet er $8\\cdot\\tan 35^\\circ$.",
    },
  ],
  "7D": [
    {
      sporsmal: "Hvilke vinkler mellom $0^\\circ$ og $180^\\circ$ har $\\sin v=0{,}5$?",
      alternativer: ["$30^\\circ$ og $60^\\circ$", "$30^\\circ$ og $150^\\circ$", "Bare $30^\\circ$", "$60^\\circ$ og $120^\\circ$"],
      riktigSvar: 1,
      forklaring: "$\\sin^{-1}(0{,}5)=30^\\circ$. Siden $\\sin(180^\\circ-v)=\\sin v$, er også $150^\\circ$ en løsning. Kalkulatoren viser bare den spisse vinkelen.",
    },
    {
      sporsmal: "Hva er $\\cos 120^\\circ$?",
      alternativer: ["$-0{,}87$", "$0{,}5$", "$-0{,}5$", "$0{,}87$"],
      riktigSvar: 2,
      forklaring: "$\\cos 120^\\circ=-\\cos 60^\\circ=-0{,}5$. Cosinus er negativ for stumpe vinkler.",
    },
    {
      sporsmal: "Hvorfor gir $\\cos^{-1}$ alltid riktig vinkel i en trekant, mens $\\sin^{-1}$ kan gi feil vinkel?",
      alternativer: ["Cosinus er positiv for spisse og negativ for stumpe vinkler, så hver verdi gir én vinkel", "Fordi sinus ikke er definert for stumpe vinkler", "Fordi $\\cos^{-1}$ alltid gir en stump vinkel", "Fordi kalkulatoren regner cosinus mer nøyaktig"],
      riktigSvar: 0,
      forklaring: "Mellom $0^\\circ$ og $180^\\circ$ har hver cosinusverdi bare én vinkel. En sinusverdi passer både til $v$ og $180^\\circ-v$.",
    },
    {
      sporsmal: "Hva er $\\sin 150^\\circ$?",
      alternativer: ["$0{,}5$", "$-0{,}87$", "$0{,}87$", "$-0{,}5$"],
      riktigSvar: 0,
      forklaring: "$\\sin 150^\\circ=\\sin(180^\\circ-30^\\circ)=\\sin 30^\\circ=0{,}5$.",
    },
  ],
  "7E": [
    {
      sporsmal: "Hva er arealet av en trekant med sidene $6$ og $8$ og vinkelen $30^\\circ$ mellom dem?",
      alternativer: ["$48$", "$24$", "$20{,}8$", "$12$"],
      riktigSvar: 3,
      forklaring: "$A=\\dfrac12\\cdot 6\\cdot 8\\cdot\\sin 30^\\circ=24\\cdot 0{,}5=12$. $20{,}8$ får du hvis du bruker cosinus i stedet for sinus.",
    },
    {
      sporsmal: "En trekant har areal $20$, sidene $8$ og $10$ og vinkelen $v$ mellom dem. Hvilke verdier kan $v$ ha?",
      alternativer: ["Bare $30^\\circ$", "$30^\\circ$ eller $150^\\circ$", "$60^\\circ$ eller $120^\\circ$", "Bare $150^\\circ$"],
      riktigSvar: 1,
      forklaring: "$20=\\dfrac12\\cdot 8\\cdot 10\\cdot\\sin v$ gir $\\sin v=0{,}5$. Både $30^\\circ$ og $150^\\circ$ har sinusverdi $0{,}5$, så to trekanter passer.",
    },
    {
      sporsmal: "Hvilken vinkel bruker du i arealsetningen $A=\\dfrac12 ab\\sin C$?",
      alternativer: ["En hvilken som helst vinkel", "Vinkelen motstående side $a$", "Den største vinkelen", "Vinkelen mellom sidene $a$ og $b$"],
      riktigSvar: 3,
      forklaring: "Vinkelen må ligge mellom de to sidene du bruker.",
    },
    {
      sporsmal: "Et parallellogram har sidene $5$ og $7$ og en vinkel på $60^\\circ$. Hva er arealet, avrundet til én desimal?",
      alternativer: ["$35{,}0$", "$15{,}2$", "$30{,}3$", "$17{,}5$"],
      riktigSvar: 2,
      forklaring: "Parallellogrammet er to like trekanter: $A=5\\cdot 7\\cdot\\sin 60^\\circ\\approx 30{,}3$. $15{,}2$ er arealet av bare én av trekantene.",
    },
  ],
  "7F": [
    {
      sporsmal: "I trekant $ABC$ er $a=10$, $A=30^\\circ$ og $B=45^\\circ$. Hva er $b$, avrundet til én desimal?",
      alternativer: ["$20{,}0$", "$14{,}1$", "$7{,}1$", "$15{,}0$"],
      riktigSvar: 1,
      forklaring: "Sinussetningen: $\\dfrac{b}{\\sin 45^\\circ}=\\dfrac{10}{\\sin 30^\\circ}$, så $b=\\dfrac{10\\cdot\\sin 45^\\circ}{0{,}5}\\approx 14{,}1$.",
    },
    {
      sporsmal: "Når kan sinussetningen gi to mulige trekanter?",
      alternativer: ["Når trekanten er rettvinklet", "Når du kjenner to vinkler og én side", "Når du kjenner to sider og en vinkel som ikke ligger mellom dem", "Når du kjenner alle tre sidene"],
      riktigSvar: 2,
      forklaring: "Da skal du finne en vinkel fra $\\sin$-verdien, og både $v$ og $180^\\circ-v$ kan passe. Sjekk om vinkelsummen tillater begge.",
    },
    {
      sporsmal: "Du får $\\sin B=0{,}8$. Hvilke vinkler kan $B$ være?",
      alternativer: ["Ca. $53{,}1^\\circ$ eller ca. $126{,}9^\\circ$", "Ca. $36{,}9^\\circ$ eller ca. $143{,}1^\\circ$", "Ca. $53{,}1^\\circ$ eller ca. $306{,}9^\\circ$", "Bare ca. $53{,}1^\\circ$"],
      riktigSvar: 0,
      forklaring: "$\\sin^{-1}(0{,}8)\\approx 53{,}1^\\circ$, og $180^\\circ-53{,}1^\\circ=126{,}9^\\circ$ har samme sinusverdi. Begge kan være vinkler i en trekant.",
    },
    {
      sporsmal: "Hva må du minst kjenne for å bruke sinussetningen?",
      alternativer: ["Bare én vinkel", "Alle tre sidene", "En side og vinkelen motstående, og i tillegg én side eller vinkel til", "To sider og vinkelen mellom dem"],
      riktigSvar: 2,
      forklaring: "Sinussetningen bruker par av side og motstående vinkel. Du trenger ett fullstendig par og én opplysning til.",
    },
  ],
  "7G": [
    {
      sporsmal: "I trekant $ABC$ er $b=5$, $c=7$ og $A=60^\\circ$. Hva er $a$, avrundet til to desimaler?",
      alternativer: ["$6{,}24$", "$39{,}00$", "$12{,}00$", "$8{,}60$"],
      riktigSvar: 0,
      forklaring: "$a^2=5^2+7^2-2\\cdot 5\\cdot 7\\cdot\\cos 60^\\circ=74-35=39$, så $a=\\sqrt{39}\\approx 6{,}24$. Glemmer du leddet med cosinus, får du $\\sqrt{74}\\approx 8{,}60$.",
    },
    {
      sporsmal: "Hvilken vinkel er størst i en trekant med sidene $5$, $7$ og $10$?",
      alternativer: ["Vinkelen mellom sidene $5$ og $10$", "Vinkelen motstående siden $10$", "Alle er like store", "Vinkelen motstående siden $5$"],
      riktigSvar: 1,
      forklaring: "Den største vinkelen ligger alltid motstående den lengste siden.",
    },
    {
      sporsmal: "Du regner ut $\\cos C=-0{,}3$ med cosinussetningen. Hva betyr det?",
      alternativer: ["Vinkel $C$ er stump", "Trekanten finnes ikke", "Du har regnet feil, cosinus kan ikke være negativ", "Vinkel $C$ er spiss"],
      riktigSvar: 0,
      forklaring: "Cosinus er negativ for vinkler mellom $90^\\circ$ og $180^\\circ$. $\\cos^{-1}(-0{,}3)\\approx 107{,}5^\\circ$.",
    },
    {
      sporsmal: "En trekant har sidene $3$, $5$ og $7$. Hva er den største vinkelen?",
      alternativer: ["$60^\\circ$", "$120^\\circ$", "$150^\\circ$", "$90^\\circ$"],
      riktigSvar: 1,
      forklaring: "$\\cos C=\\dfrac{3^2+5^2-7^2}{2\\cdot 3\\cdot 5}=\\dfrac{-15}{30}=-0{,}5$, så $C=120^\\circ$.",
    },
  ],
};
