import { WM } from "./wordmark";
import { getSeason } from "../season";

const WORD = WM.letters.join("");
const [bx, by, bw, bh] = WM.boxShort.split(" ").map(Number);
const origin = (o: string) => { const [x, y] = o.split(" ").map(parseFloat); return `${((x - bx) / bw) * 100}% ${((y - by) / bh) * 100}%`; };

/** Надпись бренда с футболки. Зимой на буквах лежит снег, листья чуть качаются. */
export function Wordmark({ id }: { id: string }) {
  return (
    <span class="wm" role="img" aria-label="Yashil Qo'llar">
      <svg viewBox={WM.boxShort} aria-hidden="true"><path d={WORD} /></svg>
      {WM.leaves.map((l, i) => <svg key={i} viewBox={WM.boxShort} class={`wm-leaf wm-leaf${i}`} style={{ transformOrigin: origin(l.o) }} aria-hidden="true"><path d={l.d} /><path class="wm-rib" d={l.r} /></svg>)}
      {getSeason() === "winter" && (
        <svg viewBox={WM.boxShort} class="wm-snow" aria-hidden="true">
          <mask id={id} maskUnits="userSpaceOnUse" x="-10" y="-60" width="620" height="460"><path d={WORD} transform="translate(0 -6)" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round" /><path d={WORD} transform="translate(0 4)" fill="#000" stroke="#000" stroke-width="2" /></mask>
          <g mask={`url(#${id})`}><rect x="-10" y="-60" width="620" height="118" /><rect x="-10" y="180" width="280" height="24" /><rect x="262" y="140" width="340" height="64" /></g>
        </svg>
      )}
    </span>
  );
}
