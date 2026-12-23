import { useEffect, useRef, useState } from "preact/hooks";
import { css, fit, mix, rgb, token, useDrawing, type RGB } from "./canvas";
import { HAND, SPROUT } from "./handDots";
import { isFestive } from "../season";
import { haptic } from "../tg";

/* Ладонь из точек, логотип движения. На сайте одна точка это один волонтёр, здесь ладонь ваша: она заполняется снизу вверх вашими баллами до следующего уровня.
   Рисуется один раз тремя слоями (бледный, яркий, росток). Дальше двигается только готовая картинка, поэтому телефону это почти ничего не стоит. */
const CODE = new Uint8Array(128);
[..."0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_"].forEach((c, i) => { CODE[c.charCodeAt(0)] = i; });
const N = HAND.length / 3, LEAF = N - SPROUT, TONES = 8;

function draw(c: HTMLCanvasElement, layer: "pale" | "full" | "leaf") {
  const { g, w, h } = fit(c, 3), S = h / 894;
  const [a, b, d, leaf, bg] = ["--yq-h0", "--yq-h1", "--yq-h2", "--yq-hleaf", "--yq-bg"].map((k) => rgb(token(k, c)));
  const path = Array.from({ length: TONES }, () => new Path2D());
  const from = layer === "leaf" ? LEAF : 0, to = layer === "leaf" ? N : LEAF;
  for (let i = from; i < to; i++) {
    const v = CODE[HAND.charCodeAt(i * 3)] * 4096 + CODE[HAND.charCodeAt(i * 3 + 1)] * 64 + CODE[HAND.charCodeAt(i * 3 + 2)];
    const y = (v & 511) / 511, x = ((v >> 9) / 511) * w, Y = y * h, r = Math.max(0.55, (layer === "leaf" ? 3.3 : 2 + 2.3 * y) * S), p = path[Math.min(TONES - 1, (y * TONES) | 0)];
    p.moveTo(x + r, Y); p.arc(x, Y, r, 0, 7);
  }
  path.forEach((p, i) => {
    let tone: RGB = layer === "leaf" ? leaf : i < 4 ? mix(a, b, i / 4) : mix(b, d, (i - 4) / 3);
    if (layer === "pale") tone = mix(bg, tone, 0.42);
    g.fillStyle = css(tone); g.fill(p);
  });
}

const CORD = "M98 470Q300 610 520 452M150 650Q320 770 476 640", STAR = "M332.0 -46.0L343.9 -18.4L373.8 -15.6L351.2 4.3L357.9 33.6L332.0 18.2L306.1 33.6L312.8 4.3L290.2 -15.6L320.1 -18.4Z";
const LAMPS: [number, number, string][][] = [[[122, 499, "#f3b52f"], [243, 545, "#fff3cf"], [367, 539, "#e0482f"], [494, 483, "#f3b52f"], [244, 711, "#fff3cf"], [388, 706, "#e0482f"]], [[182, 528, "#e0482f"], [304, 549, "#f3b52f"], [430, 518, "#fff3cf"], [170, 676, "#e0482f"], [316, 721, "#f3b52f"], [457, 668, "#fff3cf"]]];

function Lights() {
  return (
    <>
      <svg viewBox="0 0 626 894"><path d={CORD} fill="none" stroke="#0a3b3e" stroke-width="5" /><path d={STAR} fill="#f3b52f" stroke="#f3b52f" stroke-width="9" stroke-linejoin="round" />
        {LAMPS.flat().map(([x, y, c]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="12" fill={c} />)}</svg>
      {LAMPS.map((g, i) => <svg key={i} viewBox="0 0 626 894" class="palm-glow">{g.map(([x, y, c]) => <g key={x} fill={c}><circle cx={x} cy={y} r="32" opacity=".22" /><circle cx={x} cy={y} r="20" opacity=".4" /><circle cx={x} cy={y} r="9" fill="#fffbe9" /></g>)}</svg>)}
    </>
  );
}

/** fill: 0–1, какая часть ладони заполнена. lights: праздничная гирлянда и звезда, только 20 декабря – 10 января. */
export function Palm({ fill = 1, lights = true, label, className = "" }: { fill?: number; lights?: boolean; label?: string; className?: string }) {
  const pale = useRef<HTMLCanvasElement>(null), full = useRef<HTMLCanvasElement>(null), leaf = useRef<HTMLCanvasElement>(null);
  const [level, setLevel] = useState(0), waver = useRef<HTMLDivElement>(null);
  // заново запускаем анимацию на том же элементе: если пересоздать его, холсты станут пустыми
  const wave = () => { const w = waver.current!; haptic("light"); w.classList.remove("palm-wave"); void w.offsetWidth; w.classList.add("palm-wave"); };
  useDrawing(pale, (c) => draw(c, "pale"));
  useDrawing(full, (c) => draw(c, "full"));
  useDrawing(leaf, (c) => draw(c, "leaf"));
  useEffect(() => { const id = setTimeout(() => setLevel(Math.max(0.04, Math.min(1, fill))), 250); return () => clearTimeout(id); }, [fill]);
  return (
    <div class={`palm ${className}`} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} onClick={wave}>
      <div ref={waver}>
        <div class="palm-breath">
          <canvas ref={pale} />
          <canvas ref={full} class="palm-full" style={{ clipPath: `inset(${(1 - level) * 100}% -10% -2% -10%)` }} />
          <canvas ref={leaf} class="palm-leaf" />
          {lights && isFestive() && <Lights />}
        </div>
      </div>
    </div>
  );
}
