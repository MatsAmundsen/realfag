import { lagForklaringVideoer } from "./videoer";

// Videoer som supplement til forklaringssidene (/oppgaver/<kap>/<sub>/forklaring).
// Hver oppføring er sjekket mot YouTube (oEmbed: tittel og kanal, og at videoen kan bygges inn) 29.11.2026.
// «tittel» og «kanal» er slik de står på YouTube. «tema» er vår egen korte beskrivelse av hva videoen passer til.
// Selve lista ligger nå i videoer.ts (felles videoregister). Første video (plass 0) vises øverst.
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

// Lages fra det felles videoregisteret i videoer.ts (bruk.sted = "forklaring"). Rediger videoene der.
export const FORKLARING_VIDEOER: Record<string, ForklaringVideo[]> = lagForklaringVideoer();

export function videoerForForklaring(subId: string): ForklaringVideo[] {
  return FORKLARING_VIDEOER[subId] ?? [];
}
