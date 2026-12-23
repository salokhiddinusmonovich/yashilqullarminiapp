// Сезон решается по дате, как на сайте (src/components/effects/season.ts), переключать руками ничего не нужно.
export type Season = "spring" | "summer" | "autumn" | "winter";

export function getSeason(d: Date = new Date()): Season {
  const m = d.getMonth(); // 0 = January
  if (m === 11 || m === 0 || m === 1) return "winter";
  if (m >= 2 && m <= 4) return "spring";
  if (m >= 5 && m <= 7) return "summer";
  return "autumn";
}

/** Новый год: 20 декабря – 10 января, поверх зимы. */
export function isFestive(d: Date = new Date()): boolean {
  const m = d.getMonth(), day = d.getDate();
  return (m === 11 && day >= 20) || (m === 0 && day <= 10);
}

/** Знак сезона (ладонь с ростком), в праздники со звездой и гирляндой. */
export const getSeasonLogo = () => `/brand/season-${isFestive() ? "newyear" : getSeason()}.svg`;
