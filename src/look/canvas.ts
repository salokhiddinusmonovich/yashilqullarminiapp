import { useEffect } from "preact/hooks";

/** Общее для рисунков на canvas: плотность экрана не выше 2, цвета из токенов темы. */
export function fit(c: HTMLCanvasElement, max = 2) {
  const d = Math.min(max, window.devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight, g = c.getContext("2d")!;
  c.width = Math.round(w * d); c.height = Math.round(h * d);
  g.setTransform(d, 0, 0, d, 0, 0);
  return { g, w, h, d };
}
/** Цвет берём у самого элемента: внутри «Итогов года» своя, всегда ночная палитра. */
export const token = (name: string, el: Element = document.documentElement) => getComputedStyle(el).getPropertyValue(name).trim();
export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export type RGB = [number, number, number];
export const rgb = (hex: string): RGB => {
  const h = hex.length === 4 ? hex.replace(/[^#]/g, "$&$&") : hex;
  return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
};
export const mix = (a: RGB, b: RGB, t: number): RGB => a.map((v, i) => Math.round(v + (b[i] - v) * t)) as RGB;
export const css = (c: RGB) => `rgb(${c})`;

/** Рисунок на canvas: рисуется один раз и заново только при смене темы, сезона или ширины. */
export function useDrawing(ref: { current: HTMLCanvasElement | null }, paint: (c: HTMLCanvasElement) => void, deps: unknown[] = []) {
  useEffect(() => {
    const c = ref.current!;
    let w = 0, raf = 0;
    const draw = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { w = c.clientWidth; if (w) paint(c); }); };
    draw();
    const ro = new ResizeObserver(() => { if (c.clientWidth !== w) draw(); });
    ro.observe(c);
    addEventListener("yq-theme", draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); removeEventListener("yq-theme", draw); };
  }, deps);
}
