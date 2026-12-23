// Тестовые данные для `npm run dev` в обычном браузере (без Telegram).
// В production-сборку не попадают — используются только при import.meta.env.DEV.
import type { Bootstrap, Dashboard, ImpactEvent, ProofState, WrappedData } from "./types";

const d = (days: number, h = 10) => {
  const x = new Date();
  x.setDate(x.getDate() + days);
  x.setHours(h, 0, 0, 0);
  return x.toISOString();
};

export const DEV_DATA: Bootstrap = {
  bot_username: "yashilqollarbot",
  community: { volunteers: 1234, events: 48, checkins: 2310, regions: 14, kg: 12480, trees: 830 },
  impact: { kg: 34.6, bags: 3.2, trees: 5, events: 6, photos: [1, 2, 3, 4, 5, 6].map((i) => ({ url: `https://picsum.photos/seed/yq${i}/400/400`, event: 10, title: "Subbotnik — Chilonzor", date: d(-12) })) },
  wrapped: { year: 2026, image: "/logo.jpg", preview: true },
  proofs: { earned: 5, pending: 1, max: 5 },
  user: {
    id: 1, tg_id: 1, username: "salokhiddin", fullname: "Salokhiddin Usmonov", photo: null,
    email: "usmonovsalokhiddin11@gmail.com", phone: "+998901234567", age: 20, education_place: "TDIU", experience: null,
    has_password: false, auth_provider: "telegram", role: "Founder", role_label: "Asoschi",
    is_staff: true, is_admin: true, balance: 120, rank: "🌱 Nihol", rank_next_at: 150,
    region: "tashkent_s", region_label: "Toshkent shahri", attended_count: 12, lang: "uz",
  },
  events: [
    { id: 1, title: "Plogging — Ankhor kanali", description: "Yugurib, chiqindi yig'amiz. Qo'lqop va paketlar beriladi.", date: d(1, 9), location: "Ankhor", region: "tashkent_s", region_label: "Toshkent shahri", photo: null, registered: 42, attended: 0, max: 60, my_status: "approved", chat_link: "https://t.me/+example" },
    { id: 2, title: "Daraxt ekish — Yunusobod", description: "Bahorgi ko'chat ekish aksiyasi.", date: d(4, 10), location: "Yunusobod bog'i", region: "tashkent_s", region_label: "Toshkent shahri", photo: null, registered: 95, attended: 0, max: 100, my_status: null, chat_link: null },
    { id: 3, title: "Eko-seminar: chiqindilarni saralash", description: "", date: d(9, 15), location: "TDIU", region: "tashkent_s", region_label: "Toshkent shahri", photo: null, registered: 12, attended: 0, max: 80, my_status: null, chat_link: null },
  ],
  history: [
    { id: 10, title: "Subbotnik — Chilonzor", date: d(-12), has_impact: true },
    { id: 11, title: "Plogging — Magic City", date: d(-30) },
    { id: 12, title: "Daraxt ekish — Sergeli", date: d(-45) },
    { id: 13, title: "Eko-seminar TDIU", date: d(-60) },
  ],
  regions: [["tashkent_s", "Toshkent shahri"], ["tashkent_v", "Toshkent viloyati"], ["samarkand", "Samarqand viloyati"], ["bukhara", "Buxoro viloyati"]],
};

export const DEV_IMPACT: ImpactEvent = {
  id: 10, title: "Subbotnik — Chilonzor", date: d(-12), region_label: "Toshkent shahri", kg: 120.5, bags: 14, trees: 0, attended: 4,
  photos: [1, 2, 3, 4, 5].map((i) => `https://picsum.photos/seed/yq${i}/900/900`), mine: { kg: 30.1, bags: 3.5, trees: 0 },
};

export const DEV_WRAPPED: WrappedData = {
  year: 2026, name: "Salokhiddin Usmonov", events: 12, titles: ["Plogging — Magic City", "Daraxt ekish — Sergeli", "Eko-seminar TDIU", "Subbotnik — Chilonzor"],
  first: { title: "Eko-seminar TDIU", date: "2026-02-14" }, months: [2, 3, 4, 5, 9, 10, 11], streak: 4, season: "kuz",
  share: { kg: 34.6, bags: 3.2, trees: 5, events: 6 }, place: 7, top_pct: 4, region_total: 180, region_label: "Toshkent shahri",
  community: { volunteers: 1284, checkins: 5210, events: 96, kg: 12480.5, trees: 830 }, image: "/logo.jpg", preview: true,
};

export const DEV_PROOFS: ProofState = {
  per_day: 3, left: 2, points: 5,
  items: (["new", "approved", "rejected"] as const).map((status, i) => ({ id: 3 - i, points: 5, status, created: Date.now() / 1000 - i * 86400, photo: "/logo.jpg" })),
};
export const devProof = (photo: string) => ({
  ...DEV_PROOFS, result: "ok" as const, left: 1,
  items: [{ id: 4, points: 5, status: "new" as const, created: Date.now() / 1000, photo }, ...DEV_PROOFS.items],
});

export const DEV_DASHBOARD: Dashboard = {
  balance: 120, place: { place: 14, total: 212, to_next: 6 }, region_place: { place: 5, total: 74, to_next: 6 }, month: { points: 50, events: 2 },
  sources: [{ kind: "event", count: 5, points: 50 }, { kind: "shot", count: 2, points: 60 }, { kind: "friend", count: 1, points: 10 }],
  activity: Array.from({ length: 12 }, (_, i) => { const x = new Date(); x.setDate(1); x.setMonth(x.getMonth() - 11 + i); return { month: `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}`, points: [0, 0, 10, 0, 10, 0, 0, 20, 0, 30, 0, 50][i], events: [0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 2][i] }; }),
  ledger: [{ kind: "shot", points: 30, title: "", date: d(-1) }, { kind: "event", points: 10, title: "Subbotnik — Chilonzor", date: d(-12) }, { kind: "friend", points: 10, title: "", date: d(-14) }, { kind: "event", points: 10, title: "Plogging — Magic City", date: d(-30) }],
  ledger_total: 8, pending: 1, level: { next_at: 150, left: 30, events: 3, shots: 1 }, profile: { done: 3, total: 4, missing: ["photo"] },
  next: [{ kind: "rate", event: 10, title: "Subbotnik — Chilonzor", date: d(-12) }, { kind: "join", event: 2, title: "Daraxt ekish — Yunusobod", n: 2, points: 10, date: d(4, 10) }, { kind: "profile", fields: ["photo"] }, { kind: "shot", points: 30 }, { kind: "friend", points: 10 }],
};
