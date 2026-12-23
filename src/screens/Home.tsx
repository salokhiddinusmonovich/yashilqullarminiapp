import type { Bootstrap, Dashboard, EventItem } from "../types";
import { fmt, plain, pts, relDay, t } from "../i18n";
import { WrappedBanner } from "./WrappedBanner";
import { ProofCard } from "./Proofs";
import { NextSteps } from "./Dashboard";
import { EventRow, Icon, SecHead } from "../ui";
import { isDark, haptic, openLink, setThemePref } from "../tg";
import { levelOf, sameRegion, useCountUp, useCountdown } from "../fx";
import { Palm } from "../look/Palm";
import { Clearing, Drift, Firs, Garland, type Fir } from "../look/Winter";
import { Wordmark } from "../look/Wordmark";
import { useState } from "preact/hooks";

interface Props {
  data: Bootstrap;
  dash: Dashboard | null;
  onDash: (d: Dashboard) => void;
  onEdit: () => void;
  onOpenEvent: (e: EventItem) => void;
  onGo: (tab: "events" | "qr" | "scan" | "profile") => void;
  onWrapped: () => void;
  onProofs: () => void;
}

const HERO: Fir[] = [{ x: 0.04, h: 0.4, near: 0.35 }, { x: 0.14, h: 0.26, near: 0.05 }, { x: 0.27, h: 0.2, near: 0 }, { x: 0.41, h: 0.3, near: 0.1 }, { x: 0.52, h: 0.44, near: 0.25 }, { x: 0.9, h: 0.6, near: 0.3 }, { x: 1.0, h: 0.95, near: 0.95 }];

export function Home({ data, dash, onDash, onEdit, onOpenEvent, onGo, onWrapped, onProofs }: Props) {
  const { user, events } = data;
  const now = Date.now() - 6 * 3600e3;
  const next = events.find((e) => e.my_status && new Date(e.date).getTime() >= now);
  const open = events.filter((e) => !e.my_status && sameRegion(user.region, e.region)).slice(0, 3);
  const points = useCountUp(user.balance), lv = levelOf(user);

  return (
    <>
      <header class="hero">
        <Garland />
        <div class="hero-top"><Wordmark id="wm-home" /><ThemeButton /></div>
        <Firs firs={HERO} />
        <Palm fill={lv.fill} label={t("palmAria", { n: Math.round(lv.fill * 100) })} />
        <button class="hero-say" onClick={() => onGo("profile")}>
          <span class="hero-hi">{t("hello")}, {user.fullname.split(" ")[0]}</span>
          <b>{points}</b>
          <span class="hero-pts">{pts(user.balance)}</span>
          <span class="hero-left">{lv.left ? t("heroLeft", { n: lv.left, pts: pts(lv.left, true) }) : t("heroFull")}</span>
        </button>
        <Drift />
      </header>

      <div class="sheet-body">
        {next && <NextEvent e={next} onOpen={() => onOpenEvent(next)} onQr={() => onGo("qr")} />}
        {dash && <NextSteps d={dash} onEdit={onEdit} onData={onDash} />}

        <section>
          <SecHead title={t("upcoming")} action={events.length > 0 ? <button class="link tap" onClick={() => onGo("events")}>{t("seeAll")}</button> : undefined} />
          {open.length ? <div class="rows">{open.map((e) => <EventRow key={e.id} e={e} onOpen={() => onOpenEvent(e)} />)}</div>
            : user.region ? <p class="soft">{t("noEvents")}. {t("noEventsHint")}.</p>
            : <><p class="soft">{t("noRegion")}</p><button class="btn btn-line tap" onClick={onEdit}>{t("stRegion")}</button></>}
        </section>

        {data.proofs && <ProofCard proofs={data.proofs} onOpen={onProofs} />}
        {data.wrapped && <WrappedBanner year={data.wrapped.year} preview={data.wrapped.preview} onOpen={onWrapped} />}
        <Clearing />
      </div>
    </>
  );
}

function ThemeButton() {
  const [dark, setDark] = useState(isDark);
  return (
    <button class="theme-btn tap" aria-label={t("themeBtn")} onClick={() => { haptic("light"); setThemePref(dark ? "light" : "dark"); setDark(!dark); }}>
      {dark ? <Icon.moon /> : <Icon.sun />}
    </button>
  );
}

function NextEvent({ e, onOpen, onQr }: { e: EventItem; onOpen: () => void; onQr: () => void }) {
  const cd = useCountdown(e.date);
  const parts = cd && (cd.d > 0 ? [[cd.d, "cdD"], [cd.h, "cdH"], [cd.m, "cdM"]] as const : [[cd.h, "cdH"], [cd.m, "cdM"], [cd.s, "cdS"]] as const);
  return (
    <section class="next">
      <button class="next-main tap" onClick={onOpen}>
        <small>{t("nextEvent")}</small>
        <b>{plain(e.title)}</b>
        <span>{relDay(e.date) ?? fmt.dayMonthLong(e.date)}, {fmt.time(e.date)}. {e.location}</span>
      </button>
      {parts ? <div class="count" aria-label={t("startsIn")}>{parts.map(([v, k]) => <span key={k}><b>{v}</b>{t(k)}</span>)}</div> : <p class="live"><i />{t("live")}</p>}
      <div class="next-act">
        <button class="btn btn-primary tap" onClick={onQr}><Icon.qr />{t("showQr")}</button>
        {e.chat_link && <button class="btn btn-line tap" onClick={() => openLink(e.chat_link!)}>{t("joinGroup")}</button>}
      </div>
    </section>
  );
}
