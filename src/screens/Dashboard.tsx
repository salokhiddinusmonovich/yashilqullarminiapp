// Личный кабинет: «Что сделать сейчас» на главной и «Мои баллы» в профиле (GET /webapp/dashboard/).
import { useState } from "preact/hooks";
import type { Dashboard } from "../types";
import { api } from "../api";
import { fmt, months, plain, t, type Key } from "../i18n";
import { Icon, SecHead } from "../ui";
import { haptic } from "../tg";

/** Только то, чего на главной больше нигде нет: регион, оценка мероприятия, пустые поля анкеты. */
export function NextSteps({ d, onEdit, onData }: { d: Dashboard; onEdit: () => void; onData: (d: Dashboard) => void }) {
  const [thanks, setThanks] = useState(false);
  const region = d.next.some((x) => x.kind === "region");
  const rate = d.next.find((x) => x.kind === "rate");
  const fields = d.next.find((x) => x.kind === "profile")?.fields;
  if (!region && !rate && !fields && !thanks) return null;
  return (
    <section class="steps">
      <SecHead title={t("stTitle")} />
      <div class="rows">
      {region && <Step title={t("stRegion")} text={t("stRegionS")} onClick={onEdit} />}
      {rate && <Rate key={rate.event} id={rate.event!} title={plain(rate.title!)} onDone={(x) => { setThanks(true); onData(x); }} />}
      {thanks && <div class="step-ok" role="status"><Icon.check />{t("rateOk")}</div>}
      {fields && <Step title={t("stProfile")} text={fields.map((f) => t(`pf_f_${f}` as Key)).join(", ")} onClick={onEdit} />}
      </div>
    </section>
  );
}

function Step({ title, text, onClick }: { title: string; text: string; onClick: () => void }) {
  return (
    <button class="step tap" onClick={() => { haptic("light"); onClick(); }}>
      <span><b>{title}</b><small>{text}</small></span>
      <Icon.chevron />
    </button>
  );
}

function Rate({ id, title, onDone }: { id: number; title: string; onDone: (d: Dashboard) => void }) {
  const [n, setN] = useState(0);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(false);
  async function send() {
    setBusy(true); setErr(false);
    try { const r = await api.rate(id, n, note); haptic("success"); onDone(r.dashboard); }
    catch { haptic("error"); setErr(true); setBusy(false); }
  }
  return (
    <div class="step step-rate">
      <span><b>{t("stRate", { t: title })}</b><small>{t("stRateS")}</small></span>
      <div class="stars" role="radiogroup" aria-label={t("stRate", { t: title })}>
        {[1, 2, 3, 4, 5].map((i) => (
          <button key={i} type="button" role="radio" aria-checked={n === i} aria-label={`${i}`} class={`tap ${i <= n ? "on" : ""}`} onClick={() => { haptic("light"); setN(i); }}><svg viewBox="0 0 24 24"><path d="M12 2l2.900 6.300 6.900.8-5.100 4.700 1.400 6.800L12 17.200l-6.100 3.400 1.400-6.800L2.200 9.100l6.900-.8z" /></svg></button>
        ))}
      </div>
      {n > 0 && (
        <div class="field">
          <textarea rows={2} maxLength={1000} placeholder={t("rateNote")} value={note} onInput={(e) => setNote((e.target as HTMLTextAreaElement).value)} />
          <button class="btn btn-primary tap" disabled={busy} onClick={send}>{t("rateSend")}</button>
          {err && <small class="field-err">{t("rateErr")}</small>}
        </div>
      )}
    </div>
  );
}

/** Профиль: место, баллы за месяц, источники, 12 месяцев и последние начисления. */
export function PointsCard({ d }: { d: Dashboard }) {
  const max = Math.max(1, ...d.activity.map((a) => a.points));
  const top = Math.max(1, ...d.sources.map((s) => s.points));
  const names = months();
  const toNext = d.place?.to_next;
  const lv = d.level;
  const [pick, setPick] = useState(d.activity.length - 1);
  const cur = d.activity[pick];
  return (
    <section>
      <SecHead title={t("dbPoints")} />
      <div class="db">
        <div class="db-top">
          <div><small>{t("dbMonth")}</small><b>{d.month.points ? `+${d.month.points}` : 0}</b></div>
          {d.place && <div><small>{t("dbPlace")}</small><b>{d.place.place}</b><small>{t("dbOf", { n: d.place.total })}</small></div>}
          {d.region_place && <div><small>{t("dbRegion")}</small><b>{d.region_place.place}</b><small>{t("dbOf", { n: d.region_place.total })}</small></div>}
        </div>
        {toNext != null && <p class="db-hint">{t("dbToNext", { n: toNext })}</p>}
        {d.pending > 0 && <p class="db-hint">{t("dbPending", { n: d.pending })}</p>}

        {d.sources.length === 0 ? <p class="db-hint">{t("dbNone")}</p> : (
          <details>
            <summary>{t("dbFrom")}</summary>
        {lv && <p class="db-hint">{lv.shots ? t("dbLevel", { n: lv.left, e: lv.events, s: lv.shots }) : t("dbLevelE", { n: lv.left, e: lv.events })}</p>}
            {d.sources.map((s) => (
              <div class="db-src" key={s.kind}>
                <span>{t(`k_${s.kind}` as Key)}{s.count ? <small> × {s.count}</small> : null}</span><b>{s.points}</b>
                <div class="bar"><i style={{ width: `${Math.max(0, Math.round((s.points / top) * 100))}%` }} /></div>
              </div>
            ))}
            <h3>{t("dbYear")}<span>{names[Number(cur.month.slice(5)) - 1]} {cur.month.slice(0, 4)}: {cur.points}</span></h3>
            <div class="db-chart">
              {d.activity.map((a, i) => (
                <button key={a.month} class={i === pick ? "on" : ""} onClick={() => { haptic("light"); setPick(i); }} aria-label={`${a.month}: ${a.points}`}>
                  <i style={{ height: `${Math.round((a.points / max) * 100)}%` }} /><small>{names[Number(a.month.slice(5)) - 1][0]}</small>
                </button>
              ))}
            </div>
            {d.ledger.length > 0 && <h3>{t("dbLast")}</h3>}
            {d.ledger.slice(0, 6).map((x, i) => (
              <div class="db-row" key={i}><span>{plain(x.title) || t(`k_${x.kind}` as Key)}<small>{fmt.dayMonthLong(x.date)}</small></span><b>+{x.points}</b></div>
            ))}
          </details>
        )}
      </div>
    </section>
  );
}
