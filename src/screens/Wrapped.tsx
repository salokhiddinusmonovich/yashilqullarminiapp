// Итоги года историями:
// слайды листаются сами, тап слева — назад, справа — вперёд, удержание — пауза.
// Последний слайд — картинка 1080×1920 с сервера и кнопки «в сторис / сохранить / отправить».
import { useEffect, useRef, useState } from "preact/hooks";
import type { WrappedData } from "../types";
import { fmt, getLang, plain, t } from "../i18n";
import { api } from "../api";
import { canStory, haptic, saveFile, share, shareStory, useBackButton } from "../tg";
import { confetti, useCountUp } from "../fx";
import { Icon } from "../ui";
import { Palm } from "../look/Palm";
import { Drift, Firs, Sky, type Fir } from "../look/Winter";

const SLIDE_MS = 5200;
const MONTHS: Record<string, string[]> = {
  uz: ["Yan", "Fev", "Mar", "Apr", "May", "Iyn", "Iyl", "Avg", "Sen", "Okt", "Noy", "Dek"],
  ru: ["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};
const SEASON_ART = { kuz: "autumn", qish: "winter", bahor: "spring", yoz: "summer" } as const;
const WOOD: Fir[] = [{ x: 0.04, h: 0.8, near: 0.8 }, { x: 0.17, h: 0.5, near: 0.3 }, { x: 0.3, h: 0.32, near: 0.05 }, { x: 0.5, h: 0.24, near: 0 }, { x: 0.68, h: 0.38, near: 0.1 }, { x: 0.82, h: 0.6, near: 0.4 }, { x: 0.97, h: 1, near: 1 }];
const num = (v: number) => (v < 10 ? String(Math.round(v * 10) / 10) : Math.round(v).toLocaleString("ru-RU"));

type Kind = "intro" | "events" | "zero" | "impact" | "months" | "season" | "top" | "together" | "share";

function slidesFor(d: WrappedData): Kind[] {
  if (!d.events) return ["intro", "zero", "together", "share"];
  const k: Kind[] = ["intro", "events"];
  if (d.share.events > 0 && (d.share.kg || d.share.trees || d.share.bags)) k.push("impact");
  k.push("months");
  if (d.season) k.push("season");
  if (d.top_pct && (d.region_total ?? 0) >= 5) k.push("top");
  k.push("together", "share");
  return k;
}

export function Wrapped({ onClose, shareLink }: { onClose: () => void; shareLink: string }) {
  const [d, setD] = useState<WrappedData | null>(null);
  const [failed, setFailed] = useState(false);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef(0);
  // 🎵 музыка истории: пробуем сразу (открыли нажатием на кнопку), иначе включится с первого касания
  const audio = useRef<HTMLAudioElement | null>(null);
  const [muted, setMuted] = useState(false);
  const play = () => { const a = audio.current; if (a && a.paused && !a.muted) a.play().catch(() => {}); };
  useEffect(() => {
    const a = new Audio("/audio/yangi-yil.m4a"); a.loop = true; a.volume = 0.8; audio.current = a; play();
    return () => { a.pause(); a.src = ""; };
  }, []);

  useEffect(() => useBackButton(true, onClose), []);
  useEffect(() => {
    document.body.style.overflow = "hidden";
    api.wrapped().then(setD).catch(() => setFailed(true));
    return () => { document.body.style.overflow = ""; };
  }, []);

  const slides = d ? slidesFor(d) : [];
  const last = slides.length - 1;

  useEffect(() => {
    if (!d || paused || i >= last) return;
    timer.current = window.setTimeout(() => setI((x) => Math.min(x + 1, last)), SLIDE_MS);
    return () => clearTimeout(timer.current);
  }, [d, i, paused]);
  useEffect(() => { if (d && i === last) confetti(); }, [i, d]);

  function tap(ev: MouseEvent) {
    play();
    if ((ev.target as HTMLElement).closest("button")) return;
    haptic("light");
    if (ev.clientX < window.innerWidth / 3) setI((x) => Math.max(0, x - 1));
    else if (i < last) setI(i + 1);
  }

  if (failed) {
    return (
      <div class="wr night" onClick={onClose}>
        <div class="wr-body"><p class="wr-sub">{t("errText")}</p></div>
      </div>
    );
  }
  if (!d) return <div class="wr night"><div class="wr-body"><span class="spin" /></div></div>;

  const kind = slides[i];
  return (
    <div class={`wr night wr-k-${kind}`}
      onClick={tap} onPointerDown={() => setPaused(true)} onPointerUp={() => setPaused(false)} onPointerCancel={() => setPaused(false)}>
      <Sky /><Firs firs={WOOD} /><Drift seed={8} />
      <div class="wr-bars">
        {slides.map((_, k) => (
          <i key={k}><b class={k < i ? "done" : k === i ? (paused ? "run paused" : "run") : ""} style={{ animationDuration: `${SLIDE_MS}ms` }} /></i>
        ))}
      </div>
      <button class="wr-x" onClick={onClose} aria-label={t("close")}><Icon.close /></button>
      <button class="wr-x wr-snd" onClick={() => { const a = audio.current; if (!a) return; a.muted = !a.muted; setMuted(a.muted); if (!a.muted) a.play().catch(() => {}); }} aria-label="sound">{muted ? <Icon.mute /> : <Icon.sound />}</button>
      <div class="wr-body" key={i}>
        <Slide kind={kind} d={d} shareLink={shareLink} />
      </div>
      {i === 0 && <div class="wr-hint">{t("wrTap")}</div>}
    </div>
  );
}

function Big({ v, suffix = "" }: { v: number; suffix?: string }) {
  const n = useCountUp(Math.round(v * 10), 1400) / 10;
  return <div class="wr-big">{num(n)}{suffix}</div>;
}

function Slide({ kind, d, shareLink }: { kind: Kind; d: WrappedData; shareLink: string }) {
  const lang = getLang();
  const first = d.name.split(" ")[0];
  switch (kind) {
    case "intro":
      return (
        <>
          <Palm className="wr-palm" />
          <div class="wr-year">{d.year}</div>
          <p class="wr-sub">{t("wrHi", { name: first, y: d.year })}</p>
        </>
      );
    case "events":
      return (
        <>
          <Big v={d.events} />
          <p class="wr-sub">{t("wrEvents")}</p>
          {d.first && <p class="wr-note">{t("wrFirst", { t: plain(d.first.title), d: fmt.dayMonth(d.first.date) })}</p>}
          {d.titles.length > 1 && <div class="wr-tags">{d.titles.slice(-4).map((x) => <span key={x}>{plain(x)}</span>)}</div>}
        </>
      );
    case "zero":
      return (<><Palm className="wr-palm" fill={0.1} /><p class="wr-sub">{t("wrZero")}</p></>);
    case "impact": {
      const rows = ([["kg", t("impKg")], ["trees", t("impTrees")], ["bags", t("impBags")]] as const).filter(([k]) => d.share[k] > 0);
      return (
        <>
          <span class="wr-kicker">{t("wrImpact")}</span>
          {rows.map(([k, label]) => (
            <div key={k} class="wr-row"><Big v={d.share[k]} /><span>{label}</span></div>
          ))}
          <p class="wr-note">{t("impHint", { n: d.share.events })}</p>
        </>
      );
    }
    case "months":
      return (
        <>
          <span class="wr-kicker">{t("wrMonths")}</span>
          <div class="wr-months">
            {MONTHS[lang].map((m, k) => <span key={m} class={d.months.includes(k + 1) ? "on" : ""} style={{ animationDelay: `${k * 70}ms` }}>{m}</span>)}
          </div>
          {d.streak >= 2 && <p class="wr-sub">{t("wrStreak", { n: d.streak })}</p>}
        </>
      );
    case "season":
      return (
        <>
          <span class="wr-kicker">{t("wrSeason")}</span>
          <img class="wr-season" src={`/brand/season-${SEASON_ART[d.season!]}.svg`} alt="" />
          <div class="wr-title">{t(`s_${d.season!}` as "s_kuz")}</div>
        </>
      );
    case "top":
      return (
        <>
          <span class="wr-kicker">{t("wrAmong", { region: d.region_label ?? "" })}</span>
          <div class="wr-big top">TOP {d.top_pct}%</div>
          <p class="wr-sub">{t("wrPlace", { n: d.place ?? 0, total: d.region_total ?? 0 })}</p>
        </>
      );
    case "together":
      return (
        <>
          <span class="wr-kicker">{t("wrTogether", { y: d.year })}</span>
          <div class="wr-row"><Big v={d.community.volunteers} /><span>{t("wrVol")}</span></div>
          <div class="wr-row"><Big v={d.community.events} /><span>{t("impEvents")}</span></div>
          {d.community.kg > 0 && <div class="wr-row"><Big v={d.community.kg} /><span>{t("impKg")}</span></div>}
          {d.community.trees > 0 && <div class="wr-row"><Big v={d.community.trees} /><span>{t("impTrees")}</span></div>}
        </>
      );
    case "share": {
      const text = t("wrShareText", { y: d.year });
      return (
        <div class="wr-share">
          <span class="wr-kicker">{t("wrShareTitle")}</span>
          <img class="wr-img" src={d.image} alt="" />
          {canStory() && <button class="btn btn-primary tap" onClick={() => shareStory(d.image, text)}>{t("wrStory")}</button>}
          <button class="btn btn-line tap" onClick={() => saveFile(d.image, `YashilQollar_${d.year}.jpg`)}><Icon.down />{t("wrSave")}</button>
          <button class="btn btn-line tap" onClick={() => share(shareLink, text)}><Icon.plane />{t("wrSend")}</button>
          <small class="wr-note">{t("wrSaveHint")}</small>
        </div>
      );
    }
  }
}
