// Эффекты: конфетти, «набегающие» числа, живой таймер, достижения.
import { useEffect, useRef, useState } from "preact/hooks";
import type { Bootstrap } from "./types";
import type { Key } from "./i18n";

const COLORS = ["--yq-h1", "--yq-h2", "--yq-lime", "--yq-sun", "--yq-h0"];

/** Точки логотипа, рассыпанные сверху: CSS, без библиотек, удаляются сами. */
export function confetti() {
  if (document.documentElement.classList.contains("yq-lite")) return;
  const box = document.createElement("div");
  box.className = "confetti";
  for (let i = 0; i < 44; i++) {
    const p = document.createElement("i");
    p.style.left = `${Math.random() * 100}%`;
    p.style.background = `var(${COLORS[i % COLORS.length]})`;
    p.style.animationDelay = `${Math.random() * 0.25}s`;
    p.style.animationDuration = `${1.1 + Math.random() * 0.9}s`;
    p.style.setProperty("--dx", `${(Math.random() - 0.5) * 160}px`);
    p.style.setProperty("--rot", `${Math.random() * 720}deg`);
    box.appendChild(p);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 2200);
}

/** Число плавно «набегает» от 0 до value. */
export function useCountUp(value: number, ms = 900) {
  const lite = document.documentElement.classList.contains("yq-lite");
  const [n, setN] = useState(lite ? value : 0);
  const from = useRef(0);
  useEffect(() => {
    if (lite) { setN(value); return; }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / ms);
      const eased = 1 - Math.pow(1 - k, 3);
      setN(Math.round(a + (value - a) * eased));
      if (k < 1) raf = requestAnimationFrame(step);
      else from.current = value;
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return n;
}

/** Обратный отсчёт до даты; null — уже началось. */
export function useCountdown(iso: string) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = new Date(iso).getTime() - now;
  if (diff <= 0) return null;
  const s = Math.floor(diff / 1000);
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

export interface Badge { id: string; mark: string; name: Key; desc: Key; done: boolean; progress?: [number, number] }

export interface BadgeInput { attended: number; balance: number; staff: boolean; planned?: boolean; streak?: number }

export function badgesFrom({ attended: a, balance: p, staff, planned, streak }: BadgeInput): Badge[] {
  const mk = (id: string, mark: string, need: number, have: number): Badge => ({
    id, mark, name: `b_${id}` as Key, desc: `b_${id}_d` as Key, done: have >= need, progress: [Math.min(have, need), need],
  });
  const list: Badge[] = [
    mk("first", "1", 1, a),
    mk("five", "5", 5, a),
    mk("ten", "10", 10, a),
    mk("legend", "25", 25, a),
    mk("tree", "150", 150, p),
    mk("guard", "300", 300, p),
  ];
  // серии знаем только про себя (история посещений — своя)
  if (streak !== undefined) list.push(mk("streak3", "3", 3, streak), mk("streak6", "6", 6, streak));
  // «Планировщик» знаем только про себя (чужие записи не показываем)
  if (planned !== undefined) list.push({ id: "plan", mark: "cal", name: "b_plan", desc: "b_plan_d", done: planned });
  list.push({ id: "team", mark: "users", name: "b_team", desc: "b_team_d", done: staff });
  return list;
}

export function badgesFor(d: Bootstrap): Badge[] {
  return badgesFrom({
    attended: d.user.attended_count,
    balance: d.user.balance,
    staff: d.user.is_staff,
    planned: d.events.some((e) => e.my_status === "approved"),
    streak: streakOf(d.history).months,
  });
}

// ─────────── серии и челлендж месяца (из истории посещений, без сервера) ───────────
export const CHALLENGE_GOAL = 2;
const monthIdx = (iso: string) => { const d = new Date(iso); return d.getFullYear() * 12 + d.getMonth(); };

/** months — сколько месяцев подряд есть хотя бы одно посещение (серия не рвётся, пока идёт текущий месяц);
 *  thisMonth — посещений в этом месяце; atRisk — серия есть, но в этом месяце ещё не были. */
export function streakOf(history: { date: string }[]) {
  const now = new Date(); const cur = now.getFullYear() * 12 + now.getMonth();
  const months = new Set(history.map((h) => monthIdx(h.date)));
  const thisMonth = history.filter((h) => monthIdx(h.date) === cur).length;
  let start = months.has(cur) ? cur : cur - 1;
  let n = 0;
  while (months.has(start - n)) n++;
  return { months: n, thisMonth, atRisk: n > 0 && !months.has(cur) };
}

export const isFounder = (role?: string | null) => role === "Founder";

/** Ташкент-город и область — один регион (как на сервере, services.region_group). */
export function sameRegion(userRegion: string | null, eventRegion: string) {
  const tash = ["tashkent_s", "tashkent_v"];
  if (!userRegion) return false;
  if (tash.includes(userRegion)) return tash.includes(eventRegion);
  return userRegion === eventRegion;
}

/** Насколько заполнена ладонь: доля пути до следующего уровня (пороги 150 и 300, как на сервере). */
export function levelOf(u: { balance: number; rank_next_at: number | null }) {
  if (!u.rank_next_at) return { fill: 1, left: 0 };
  const prev = u.rank_next_at === 300 ? 150 : 0;
  return { fill: Math.max(0, Math.min(1, (u.balance - prev) / (u.rank_next_at - prev))), left: Math.max(0, u.rank_next_at - u.balance) };
}
