import { useState } from "react";
import { ChevronDown, ExternalLink, Video } from "lucide-react";
import type { ForklaringVideo } from "@/data/forklaring-videoer";
import { useVideoPlayer } from "./VideoPlayer";

/**
 * Videoer som supplement til en forklaringsside.
 * Desktop (bred skjerm): egen kolonne ved siden av teksten, alltid åpen.
 * Mobil/nettbrett: foldbar blokk over teksten (lukket som standard).
 * Ingen iframe lastes før eleven trykker på en video. Da åpnes den i lightboxen
 * (youtube-nocookie.com). Miniatyrbildene hentes lat (loading="lazy") fra i.ytimg.com.
 */
export function ForklaringVideoer({ videoer, tema }: { videoer: ForklaringVideo[]; tema: string }) {
  const player = useVideoPlayer();
  const [open, setOpen] = useState(false);
  if (videoer.length === 0) return null;

  return (
    <aside className={`fv-aside${open ? " is-open" : ""}`} aria-labelledby="fv-heading">
      <button
        type="button"
        className="fv-toggle"
        aria-expanded={open}
        aria-controls="fv-body"
        onClick={() => setOpen((o) => !o)}
      >
        <Video size={16} aria-hidden="true" />
        <span id="fv-heading" className="fv-heading">
          Videoer om temaet ({videoer.length})
        </span>
        <ChevronDown size={16} aria-hidden="true" className="fv-chevron" />
      </button>
      <div id="fv-body" className="fv-body">
        <p className="fv-intro">
          Supplement til teksten om {tema}. Videoene er laget av andre og lastes først når du trykker.
        </p>
        <ol className="fv-list">
          {videoer.map((v) => {
            const url = `https://www.youtube.com/watch?v=${v.id}`;
            return (
              <li key={v.id} className="fv-item">
                <button
                  type="button"
                  className="fv-thumb"
                  onClick={() => player?.open({ tittel: v.tittel, url })}
                  aria-label={`Spill av video: ${v.tittel} (${v.kanal}, ${v.varighet})`}
                >
                  <img
                    src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`}
                    alt=""
                    width={320}
                    height={180}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="vid-play" aria-hidden="true">
                    ▶
                  </span>
                  <span className="fv-dur">{v.varighet}</span>
                </button>
                <div className="fv-meta">
                  <strong className="fv-title">{v.tittel}</strong>
                  <span className="fv-channel">{v.kanal}</span>
                  <span className="fv-tema">{v.tema}</span>
                  <a className="fv-yt" href={url} target="_blank" rel="noopener noreferrer">
                    Åpne på YouTube <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </aside>
  );
}
