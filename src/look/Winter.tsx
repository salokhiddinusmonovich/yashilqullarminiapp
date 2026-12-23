// Зима: ели, сугробы, гирлянда и снегопад, той же рукой, что на сайте. Вне сезона ничего этого нет.
import { useRef } from "preact/hooks";
import { css, fit, mix, rgb, token, useDrawing } from "./canvas";
import { getLang } from "../i18n";
import { getSeason, isFestive } from "../season";

const winter = () => getSeason() === "winter";
const rnd = (s: number) => () => (s = (s * 16807) % 2147483647) / 2147483647;

export interface Fir { /** середина ствола, доля ширины */ x: number; /** высота, доля высоты холста */ h: number; /** 0 дальняя, 1 ближняя */ near: number }

const TIERS = 4;
/** Половина ширины ёлки на высоте t (0 макушка, 1 низ): четыре яруса веток. */
const half = (t: number) => { const k = Math.min(TIERS - 1, Math.floor(t * TIERS)), u = t * TIERS - k; return 0.045 * k + (k ? 0.02 : 0.004) + u * (0.115 + 0.03 * k); };

/** Заснеженные ели из точек. */
export function Firs({ firs, className = "" }: { firs: Fir[]; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useDrawing(ref, (c) => {
    const r = rnd(7), { g, w, h } = fit(c), far = rgb(token("--yq-fir0", c)), near = rgb(token("--yq-fir1", c)), snow = css(rgb(token("--yq-firsnow", c)));
    for (const f of [...firs].sort((a, b) => a.near - b.near)) {
      const H = f.h * h, X = f.x * w, top = h - H, step = 3.4 + 1.4 * f.near, dots = new Path2D(), white = new Path2D(), body = new Path2D();
      // место под ближней ёлкой вырезаем, чтобы дальние не просвечивали
      for (let i = 0; i <= 40; i++) body.lineTo(X + half(i / 40.01) * H, top + (i / 40) * H);
      for (let i = 40; i >= 0; i--) body.lineTo(X - half(i / 40.01) * H, top + (i / 40) * H);
      g.globalCompositeOperation = "destination-out"; g.fill(body); g.globalCompositeOperation = "source-over";
      for (let y = top; y < h; y += step) {
        const t = (y - top) / H, k = Math.min(TIERS - 1, Math.floor(t * TIERS)), u = t * TIERS - k, hw = half(t) * H;
        for (let x = -hw + ((y / step) & 1 ? step / 2 : 0); x < hw; x += step) {
          const px = X + x + (r() - 0.5) * step * 0.6, py = y + (r() - 0.5) * step * 0.6 + (Math.abs(x) / H) * 14;
          const lie = hw - Math.abs(x) < step * (x < 0 ? 1.9 : 0.9) || (k > 0 && u < 0.26 && r() < 0.5 - u);
          const path = lie ? white : dots, z = (lie ? 1.5 : 1.15 + 0.45 * u) * (0.8 + 0.35 * f.near);
          path.moveTo(px + z, py); path.arc(px, py, z, 0, 7);
        }
      }
      g.fillStyle = css(mix(far, near, f.near)); g.fill(dots);
      g.fillStyle = snow; g.fill(white);
    }
  });
  return winter() ? <canvas ref={ref} class={`firs ${className}`} aria-hidden="true" /> : null;
}

/** Сугроб, заштрихованный точками. Снизу он того же цвета, что лист с содержимым, поэтому весь экран лежит на снегу. */
export function Drift({ seed = 5, className = "" }: { seed?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useDrawing(ref, (c) => {
    const { g, w, h } = fit(c), r = rnd(seed), k0 = seed * 0.9;
    const top = (x: number) => h * (0.36 + 0.2 * Math.sin((x / w) * 5.2 + k0) + 0.06 * Math.sin((x / w) * 13 + k0) + 0.03 * Math.sin(x / 31));
    const fill = g.createLinearGradient(0, h * 0.1, 0, h * 0.95);
    fill.addColorStop(0, token("--yq-snow", c)); fill.addColorStop(1, token("--yq-paper", c));
    g.fillStyle = fill; g.beginPath(); g.moveTo(0, h);
    for (let x = 0; x <= w + 4; x += 4) g.lineTo(x, top(x));
    g.lineTo(w + 4, h); g.fill();
    g.fillStyle = token("--yq-shade", c); g.beginPath();
    const s = 5;
    for (let y = 0; y < h; y += s) for (let x = ((y / s) & 1) * s / 2; x < w; x += s) {
      const X = x + (r() - 0.5) * s * 0.7, Y = y + (r() - 0.5) * s * 0.7, a = top(X), lee = Math.min(1, Math.max(0, 0.42 + (top(X + 14) - a) * 0.2));
      if (Y < a + 3) continue;
      const k = 1 - (Y - a) / (h * (0.16 + 0.5 * lee)), z = k * (0.65 + lee);
      if (z > 0.28) { g.moveTo(X + z, Y); g.arc(X, Y, z, 0, 7); }
    }
    g.fill();
  }, [seed]);
  return winter() ? <canvas ref={ref} class={`drift ${className}`} aria-hidden="true" /> : null;
}

const url = (w: number, h: number, inner: string) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${inner}</svg>`)}")`;

const GW = 280, LAMPS = [[28, 14.5, "#e0482f"], [70, 23.5, "#f3b52f"], [112, 28, "#2f9c8f"], [168, 28, "#e0482f"], [210, 23.5, "#f3b52f"], [252, 14.5, "#2f9c8f"]] as const;
const CORD = url(GW, 54, `<path d="M0 1Q${GW / 2} 59 ${GW} 1" fill="none" stroke="#33544c" stroke-width="1.6"/>${LAMPS.map(([x, y, c]) => `<path d="M${x} ${y}v4" stroke="#33544c" stroke-width="3"/><ellipse cx="${x}" cy="${y + 8.5}" rx="4" ry="5.6" fill="${c}"/>`).join("")}`);
const GLOW = [0, 1].map((k) => url(GW, 54, LAMPS.filter((_, i) => i % 2 === k).map(([x, y, c]) => `<g fill="${c}"><circle cx="${x}" cy="${y + 8.5}" r="13" opacity=".2"/><circle cx="${x}" cy="${y + 8.5}" r="8.5" opacity=".35"/></g><ellipse cx="${x}" cy="${y + 8}" rx="2" ry="3.2" fill="#fff6d8"/>`).join("")));

/** Гирлянда у верхнего края, пока идут праздники. */
export function Garland() {
  if (!isFestive()) return null;
  return <div class="garland" aria-hidden="true"><i style={{ backgroundImage: CORD }} />{GLOW.map((b, i) => <i key={i} style={{ backgroundImage: b }} />)}</div>;
}

const DOTS = [[30, 40, 2.4], [120, 130, 1.6], [210, 60, 3], [330, 170, 2], [70, 260, 1.8], [270, 300, 2.6], [380, 380, 1.6], [160, 430, 2.2], [20, 480, 1.4], [240, 210, 1.7], [90, 390, 2.8]];
const flake = (x: number, y: number, s: number) => [0, 60, 120].map((a) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0-${s}V${s}M-${s / 3}-${s * 0.8}L0-${s * 0.5}L${s / 3}-${s * 0.8}M-${s / 3} ${s * 0.8}L0 ${s * 0.5}L${s / 3} ${s * 0.8}"/>`).join("");
const fall = (c: string) => url(420, 520, `<g fill="${c}">${DOTS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g><g stroke="${c}" stroke-width="1.2" stroke-linecap="round" fill="none">${flake(300, 90, 8)}${flake(110, 340, 6)}</g>`);
const FALL = { "--fl-day": fall("#86aab9"), "--fl-night": fall("#dbe9ec") } as Record<string, string>;

/** Небо и снегопад за содержимым. Снег это две картинки, которые двигает видеокарта: ни одной отрисовки в кадре. */
export function Sky() {
  return (
    <div class="sky" aria-hidden="true">
      {winter() && <div class="snowfall" style={FALL}><i /><i /></div>}
    </div>
  );
}

const EDGE: Fir[] = [{ x: 0.03, h: 0.62, near: 0.7 }, { x: 0.13, h: 0.42, near: 0.35 }, { x: 0.23, h: 0.28, near: 0.1 }, { x: 0.36, h: 0.2, near: 0 }, { x: 0.52, h: 0.17, near: 0 }, { x: 0.66, h: 0.26, near: 0.1 }, { x: 0.77, h: 0.5, near: 0.4 }, { x: 0.87, h: 0.36, near: 0.2 }, { x: 0.97, h: 0.74, near: 0.9 }];
const WISH = { uz: (y: number) => `Yangi ${y}-yilingiz muborak!`, ru: (y: number) => `С Новым ${y} годом!`, en: (y: number) => `Happy New Year ${y}!` };

/** Опушка в конце экрана с поздравлением, пока идут праздники. */
export function Clearing() {
  if (!winter()) return null;
  const now = new Date(), year = now.getFullYear() + (now.getMonth() === 11 ? 1 : 0);
  return (
    <div class="clearing">
      {isFestive(now) && <p>{WISH[getLang()](year)}</p>}
      <Firs firs={EDGE} />
      <Drift seed={3} />
    </div>
  );
}
