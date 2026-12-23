// Итоги мероприятий: «Mening hissam» на главной, шторка с итогами и фото, просмотр фото.
import { useEffect, useState } from "preact/hooks";
import type { ImpactEvent, MyImpact } from "../types";
import { fmt, plain, t } from "../i18n";
import { api } from "../api";
import { Empty, Icon, SecHead, Sheet, Wait } from "../ui";
import { useBackButton } from "../tg";
import { useCountUp } from "../fx";

const num = (v: number) => (v < 10 ? String(Math.round(v * 10) / 10) : Math.round(v).toLocaleString("ru-RU"));

function Stat({ v, label }: { v: number; label: string }) {
  const n = useCountUp(Math.round(v * 10), 1100) / 10;
  return (
    <div class="imp-stat">
      <b>{v ? `≈${num(n)}` : "0"}</b>
      <span>{label}</span>
    </div>
  );
}

/** Профиль: моя доля (кг, мешки, саженцы). Фото лежат внутри итогов мероприятия. */
export function ImpactCard({ impact }: { impact: MyImpact }) {
  const has = impact.events > 0;
  const stats = ([["kg", impact.kg, t("impKg")], ["trees", impact.trees, t("impTrees")], ["bags", impact.bags, t("impBags")]] as const)
    .filter(([k, v]) => v > 0 || k === "kg");
  return (
    <section>
      <SecHead title={t("impTitle")} />
      <div>
        {has ? (
          <>
            <div class="imp-stats">{stats.map(([k, v, label]) => <Stat key={k} v={v} label={label} />)}</div>
            <p class="soft">{t("impHint", { n: impact.events })}</p>
          </>
        ) : (
          <p class="soft">{t("impEmpty")}</p>
        )}
      </div>
    </section>
  );
}

/** Шторка «Итоги мероприятия»: вместе / моя доля / все фото. */
export function ImpactSheet({ id, onClose }: { id: number | null; onClose: () => void }) {
  const [d, setD] = useState<ImpactEvent | null>(null);
  const [failed, setFailed] = useState(false);
  const [photo, setPhoto] = useState<number | null>(null);

  useEffect(() => {
    if (id === null) return;
    setD(null); setFailed(false); setPhoto(null);
    api.impact(id).then(setD).catch(() => setFailed(true));
  }, [id]);

  const rows = d ? ([["kg", t("impKg")], ["bags", t("impBags")], ["trees", t("impTrees")]] as const).filter(([k]) => d[k] > 0) : [];

  return (
    <>
      <Sheet open={id !== null && photo === null} onClose={onClose}>
        <div class="sheet-pad">
          {failed && <Empty title={t("notFound")} />}
          {!d && !failed && <Wait />}
          {d && (
            <>
              <h2 class="sheet-title">{plain(d.title)}</h2>
              <p class="soft">{t("impEvTitle")}, {fmt.dayMonthLong(d.date)}. {d.region_label}</p>
              <div class="imp-cols">
                <div class="imp-col">
                  <span>{t("impTogether")}</span>
                  {rows.map(([k, label]) => <div key={k} class="imp-line"><b>{num(d[k])}</b><span>{label}</span></div>)}
                  <small>{t("impPeople", { n: d.attended })}</small>
                </div>
                {d.mine && (
                  <div class="imp-col mine">
                    <span>{t("impMine")}</span>
                    {rows.map(([k, label]) => <div key={k} class="imp-line"><b>≈{num(d.mine![k])}</b><span>{label}</span></div>)}
                  </div>
                )}
              </div>
              {d.photos.length ? (
                <div class="imp-grid">
                  {d.photos.map((p, i) => (
                    <button key={p} class="tap" onClick={() => setPhoto(i)}><img src={p} alt="" loading="lazy" /></button>
                  ))}
                </div>
              ) : <div class="soft">{t("impNoPhotos")}</div>}
            </>
          )}
        </div>
      </Sheet>
      {d && photo !== null && <Viewer photos={d.photos} start={photo} onClose={() => setPhoto(null)} />}
    </>
  );
}

/** Фото на весь экран: тап справа/слева — следующее/предыдущее, «назад» — закрыть. */
function Viewer({ photos, start, onClose }: { photos: string[]; start: number; onClose: () => void }) {
  const [i, setI] = useState(start);
  useEffect(() => useBackButton(true, onClose), []);
  function tap(ev: MouseEvent) {
    const left = ev.clientX < window.innerWidth / 3;
    const next = i + (left ? -1 : 1);
    if (next < 0 || next >= photos.length) onClose();
    else setI(next);
  }
  return (
    <div class="viewer" onClick={tap}>
      <img key={photos[i]} src={photos[i]} alt="" />
      <span class="viewer-n">{i + 1} / {photos.length}</span>
      <button class="viewer-x" onClick={(e) => { e.stopPropagation(); onClose(); }} aria-label={t("close")}><Icon.close /></button>
    </div>
  );
}
