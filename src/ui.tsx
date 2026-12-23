// Общие детали: шапка экрана, строка мероприятия, шторка, переключатель. Стиль тот же, что у сайта.
import type { ComponentChildren } from "preact";
import { useEffect } from "preact/hooks";
import type { EventItem } from "./types";
import { fmt, plain, relDay, t } from "./i18n";
import { useBackButton } from "./tg";
import { isFounder } from "./fx";
import { Palm } from "./look/Palm";
import { Drift, Firs, Garland, type Fir } from "./look/Winter";

const P = { fill: "none", stroke: "currentColor", "stroke-width": 1.8, "stroke-linecap": "round", "stroke-linejoin": "round" } as const;

export const Icon = {
  home: () => <svg viewBox="0 0 24 24" {...P}><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg>,
  cal: () => <svg viewBox="0 0 24 24" {...P}><rect x="3" y="4.5" width="18" height="16.5" rx="3" /><path d="M3 9.5h18M8 3v3M16 3v3" /></svg>,
  qr: () => <svg viewBox="0 0 24 24" {...P}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><path d="M14 14h3v3M21 14v.01M17 21h4v-4M14 18v3" /></svg>,
  scan: () => <svg viewBox="0 0 24 24" {...P}><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16" /></svg>,
  trophy: () => <svg viewBox="0 0 24 24" {...P}><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" /></svg>,
  user: () => <svg viewBox="0 0 24 24" {...P}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>,
  pin: () => <svg viewBox="0 0 24 24" {...P}><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>,
  clock: () => <svg viewBox="0 0 24 24" {...P}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>,
  users: () => <svg viewBox="0 0 24 24" {...P}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6" /></svg>,
  check: () => <svg viewBox="0 0 24 24" {...P}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>,
  chevron: () => <svg viewBox="0 0 24 24" {...P}><path d="m9 6 6 6-6 6" /></svg>,
  search: () => <svg viewBox="0 0 24 24" {...P}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>,
  send: () => <svg viewBox="0 0 24 24" {...P}><path d="M21 3 3 10.5l7 2.5 2.5 7z" /><path d="m10 13 4-4" /></svg>,
  edit: () => <svg viewBox="0 0 24 24" {...P}><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z" /><path d="m13.5 6.5 4 4" /></svg>,
  camera: () => <svg viewBox="0 0 24 24" {...P}><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg>,
  lock: () => <svg viewBox="0 0 24 24" {...P}><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5" /></svg>,
  globe: () => <svg viewBox="0 0 24 24" {...P}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" /></svg>,
  plane: () => <svg viewBox="0 0 24 24" {...P}><path d="M21.5 4.5 2.5 11l7 2.5 2.5 7 9.5-16z" /></svg>,
  sun: () => <svg viewBox="0 0 24 24" {...P}><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" /></svg>,
  moon: () => <svg viewBox="0 0 24 24" {...P}><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" /></svg>,
  close: () => <svg viewBox="0 0 24 24" {...P}><path d="M6 6l12 12M18 6 6 18" /></svg>,
  file: () => <svg viewBox="0 0 24 24" {...P}><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></svg>,
  image: () => <svg viewBox="0 0 24 24" {...P}><rect x="3.5" y="4.5" width="17" height="15" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="m4 17 5-4 3.5 3 3-2.5 4.5 4" /></svg>,
  alert: () => <svg viewBox="0 0 24 24" {...P}><path d="M12 4 2.8 20h18.4z" /><path d="M12 10v4.5M12 17.5v.01" /></svg>,
  down: () => <svg viewBox="0 0 24 24" {...P}><path d="M12 4v11m-5-4.500 5 5 5-5M5 20h14" /></svg>,
  sound: () => <svg viewBox="0 0 24 24" {...P}><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11" /></svg>,
  mute: () => <svg viewBox="0 0 24 24" {...P}><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5" /></svg>,
};

const CORNER: Fir[] = [{ x: 0.7, h: 0.5, near: 0.1 }, { x: 0.8, h: 0.72, near: 0.45 }, { x: 0.96, h: 1, near: 0.9 }];

/** Шапка экрана: зимнее небо, крупный заголовок с оранжевой точкой, ели и сугроб, на котором лежит остальное. */
export function Head({ title, children }: { title?: string; children?: ComponentChildren }) {
  return (
    <header class="head">
      <Garland />
      <Firs firs={CORNER} />
      <div class="head-in">{title && <h1>{title}<i>.</i></h1>}{children}</div>
      <Drift seed={(title || "").length + 4} />
    </header>
  );
}

export function Avatar({ src, name, size = 44 }: { src: string | null; name: string; size?: number }) {
  const letter = (name || "?").trim().charAt(0).toUpperCase();
  return (
    <span class="avatar" style={{ width: size, height: size, fontSize: size * 0.4 }}>
      {src ? <img src={src} alt="" loading="lazy" decoding="async" /> : letter}
    </span>
  );
}

export function SecHead({ title, action }: { title: string; action?: ComponentChildren }) {
  return <div class="sechead"><h2>{title}</h2>{action}</div>;
}

export function seatsInfo(e: EventItem) {
  const reg = e.registered ?? 0;
  const left = Math.max(0, e.max - reg);
  return { reg, left, pct: e.max ? Math.min(100, Math.round((reg / e.max) * 100)) : 0, full: left === 0 };
}

/** Что сейчас с местом: записан, был, мест нет, сколько осталось. */
export function Status({ e, foreign }: { e: EventItem; foreign?: boolean }) {
  if (e.my_status) return <span class="st ok"><Icon.check />{t(e.my_status === "attended" ? "attended" : "registered")}</span>;
  if (foreign) return <span class="st">{t("otherRegion")}</span>;
  const s = seatsInfo(e);
  return s.full ? <span class="st">{t("full")}</span> : <span class={`st ${s.left <= 10 ? "few" : ""}`}>{t("seats", { n: s.left })}</span>;
}

/** Мероприятие строкой: крупное число слева, как в афише. */
export function EventRow({ e, onOpen, showRegion, foreign }: { e: EventItem; onOpen: () => void; showRegion?: boolean; foreign?: boolean }) {
  const place = [showRegion ? e.region_label : "", e.location].filter((x) => x && x.trim().length > 1).join(", ");
  return (
    <button class="ev tap" onClick={onOpen}>
      <span class="ev-date"><b>{fmt.day(e.date)}</b><small>{fmt.monthShort(e.date)}</small></span>
      <span class="ev-main">
        <b>{plain(e.title)}</b>
        <span>{relDay(e.date) ?? fmt.weekday(e.date)}, {fmt.time(e.date)}{place && <>. {place}</>}</span>
        <Status e={e} foreign={foreign} />
      </span>
    </button>
  );
}

/** Шторка снизу поверх экрана; закрывается системной кнопкой «назад» Telegram. */
export function Sheet({ open, onClose, children }: { open: boolean; onClose: () => void; children: ComponentChildren }) {
  useEffect(() => useBackButton(open, onClose), [open]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  if (!open) return null;
  return (
    <div class="sheet-wrap" onClick={onClose}>
      <div class="sheet" role="dialog" aria-modal="true" onClick={(ev) => ev.stopPropagation()}>
        <button class="sheet-x tap" onClick={onClose} aria-label={t("close")}><Icon.close /></button>
        {children}
      </div>
    </div>
  );
}

export function Seg<T extends string>({ value, options, onChange }: { value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div class="seg">
      {options.map(([v, label]) => <button key={v} aria-pressed={value === v} class={value === v ? "on" : ""} onClick={() => onChange(v)}>{label}</button>)}
    </div>
  );
}

export function Empty({ title, text, children }: { title: string; text?: string; children?: ComponentChildren }) {
  return (
    <div class="empty">
      <Palm fill={0.04} lights={false} />
      <div><b>{title}</b>{text && <p>{text}</p>}{children}</div>
    </div>
  );
}

export const Wait = () => <div class="wait" aria-busy="true"><i /><i /><i /></div>;

/** Имя, у основателей со звездой. */
export function Name({ name, role }: { name: string; role?: string | null }) {
  return <span class="name">{name}{isFounder(role) && <svg class="star" viewBox="0 0 24 24" role="img" aria-label={t("founder")}><path fill="currentColor" d="M12 2l2.900 6.300 6.900.8-5.100 4.700 1.400 6.800L12 17.200l-6.100 3.400 1.400-6.800L2.200 9.100l6.900-.8z" /></svg>}</span>;
}
