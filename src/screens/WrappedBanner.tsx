import { t } from "../i18n";
import { Icon } from "../ui";
import { Firs, type Fir } from "../look/Winter";

const WOOD: Fir[] = [{ x: 0.72, h: 0.36, near: 0.05 }, { x: 0.78, h: 0.6, near: 0.3 }, { x: 0.97, h: 0.9, near: 0.9 }, { x: 0.87, h: 0.48, near: 0.15 }];

/** Вход в «Итоги года» на главной. Отдельно от самих историй: они грузятся, только когда их открыли. */
export function WrappedBanner({ year, preview, onOpen }: { year: number; preview: boolean; onOpen: () => void }) {
  return (
    <button class="year night tap" onClick={onOpen}>
      <Firs firs={WOOD} />
      <b>{year}</b>
      <span>{t("wrBanner", { y: year })}</span>
      <small>{preview ? t("wrPreview") : t("wrBannerText")}<Icon.chevron /></small>
    </button>
  );
}
