import { useEffect, useState } from "preact/hooks";
import type { JSX } from "preact";
import type { Bootstrap, Dashboard, EventItem, Lang } from "./types";
import { api, cachedBootstrap, login } from "./api";
import { setLang, t } from "./i18n";
import { haptic, openLink, tg } from "./tg";
import { Icon, Wait } from "./ui";
import { later } from "./later";
import { Sky } from "./look/Winter";
import { Wordmark } from "./look/Wordmark";
import { Home } from "./screens/Home";
import { Events, EventSheet } from "./screens/Events";
import { Profile, QR, Top } from "./screens/Others";
import { ProfileSheet } from "./screens/People";
import { WhatsNew } from "./screens/WhatsNew";
import { ImpactSheet } from "./screens/Impact";
import { ProofSheet } from "./screens/Proofs";
import { markWhatsNewSeen, shouldShowWhatsNew } from "./version";
import { DEV_DATA } from "./dev";
import { getSeasonLogo } from "./season";

// Нужны не всем и не сразу, поэтому лежат отдельно и не задерживают первый экран
const Scan = later(() => import("./screens/Scan").then((m) => m.Scan), <Wait />);
const Wrapped = later(() => import("./screens/Wrapped").then((m) => m.Wrapped));

type Tab = "home" | "events" | "qr" | "scan" | "top" | "profile";
type Status = "loading" | "ready" | "unregistered" | "error" | "outside";

export default function App() {
  // Мгновенный старт: показываем прошлые данные из кэша, свежие подменят их через ~300 мс
  const [data, setData] = useState<Bootstrap | null>(() => {
    const c = cachedBootstrap();
    if (c) setLang(c.user.lang);
    return c;
  });
  const [status, setStatus] = useState<Status>(data ? "ready" : "loading");
  const [tab, setTab] = useState<Tab>("home");
  const [sheet, setSheet] = useState<EventItem | null>(null);
  const [bot, setBot] = useState("yashilqollarbot");
  const [profileId, setProfileId] = useState<number | null>(null);
  const [wnOpen, setWnOpen] = useState(false);
  const [impactId, setImpactId] = useState<number | null>(null);
  const [wrOpen, setWrOpen] = useState(false);
  const [proofsOpen, setProofsOpen] = useState(false);
  const [dash, setDash] = useState<Dashboard | null>(null);   // личный кабинет: грузится после главного экрана
  const [editing, setEditing] = useState(false);

  async function load() {
    if (!tg) {
      if (import.meta.env.DEV) { apply(DEV_DATA); return; }
      setStatus("outside");
      return;
    }
    const r = await login();
    if (r.kind === "ok") apply(r.data, true);
    else if (r.kind === "unregistered") { setBot(r.bot); setStatus("unregistered"); }
    else if (!data) setStatus("error");
  }

  function apply(d: Bootstrap, fresh = false) {
    setLang(d.user.lang);
    setData(d);
    setStatus("ready");
    api.dashboard().then(setDash).catch(() => { /* сервер старый или нет сети — блоков просто не будет */ });
    // После обновления приложения — один раз показать «Что нового»
    if (fresh && shouldShowWhatsNew()) setTimeout(() => setWnOpen(true), 700);
    // Ссылка из бота «открыть мероприятие»: ...?event=42
    if (fresh) {
      const raw = new URLSearchParams(location.search).get("event") || tg?.initDataUnsafe.start_param?.replace("event_", "");
      const ev = raw ? d.events.find((e) => e.id === Number(raw)) : undefined;
      if (ev) setSheet(ev);
      // из бота: «📸 Rasmlarni ko'rish» (?impact=42) и «🎁 Hikoyani ochish» (?wrapped=1)
      const qs = new URLSearchParams(location.search);
      const sp = tg?.initDataUnsafe.start_param || "";
      const imp = qs.get("impact") || (sp.startsWith("impact_") ? sp.slice(7) : null);
      if (imp) setImpactId(Number(imp));
      if ((qs.get("wrapped") || sp === "wrapped") && d.wrapped) setWrOpen(true);
      if (qs.get("proofs") || sp === "proofs") setProofsOpen(true);
    }
  }

  useEffect(() => { load(); }, []);

  function go(next: Tab) {
    if (next === tab) return;
    haptic("light");
    setTab(next);
    window.scrollTo({ top: 0 });
  }

  function onJoined(ev: EventItem) {
    setData((d) => d && { ...d, events: d.events.map((e) => (e.id === ev.id ? ev : e)) });
    setSheet(ev);
    api.bootstrap().then((d) => apply(d)).catch(() => {});
  }

  async function changeLang(l: Lang) {
    setLang(l);
    setData((d) => d && { ...d, user: { ...d.user, lang: l } });
    try { apply(await api.setLang(l)); } catch { /* */ }
  }

  if (status === "loading") return <Splash />;
  if (status === "outside") return <Message title={t("onlyTelegram")} />;
  if (status === "error") {
    return <Message title={t("errTitle")} text={t("errText")} action={[t("retry"), () => { setStatus("loading"); load(); }]} />;
  }
  if (status === "unregistered" || !data) {
    return <Message title={t("unregTitle")} text={t("unregText")} action={[t("openBot"), () => openLink(`https://t.me/${bot}?start=`)]} />;
  }

  const staff = data.user.is_staff;
  // Сканер: основатель — все регионы, остальные — только свой (сервер проверяет так же)
  // 👑 is_admin — все регионы и прошедшие мероприятия (сервер проверяет так же)
  const scanRegion = data.user.role !== "Founder" && !data.user.is_admin && data.user.region ? data.user.region_label : null;
  const closeWn = () => { setWnOpen(false); markWhatsNewSeen(); };

  const tabs: { id: Tab; label: string; icon: () => JSX.Element; center?: boolean }[] = [
    { id: "home", label: t("tabHome"), icon: Icon.home },
    { id: "events", label: t("tabEvents"), icon: Icon.cal },
    staff
      ? { id: "scan", label: t("tabScan"), icon: Icon.scan, center: true }
      : { id: "qr", label: t("tabQr"), icon: Icon.qr, center: true },
    { id: "top", label: t("tabTop"), icon: Icon.trophy },
    { id: "profile", label: t("tabProfile"), icon: Icon.user },
  ];

  return (
    <div class="app">
      <Sky />
      <main key={tab} class="fade">
        {tab === "home" && <Home data={data} dash={dash} onDash={setDash} onEdit={() => { go("profile"); setEditing(true); }} onOpenEvent={setSheet} onGo={go} onWrapped={() => { haptic("medium"); setWrOpen(true); }} onProofs={() => { haptic("light"); setProofsOpen(true); }} />}
        {tab === "events" && <Events events={data.events} userRegion={data.user.region} onOpen={setSheet} />}
        {tab === "qr" && <QR data={data} />}
        {tab === "scan" && staff && <Scan regionLabel={scanRegion} admin={data.user.is_admin} />}
        {tab === "top" && <Top onOpenProfile={setProfileId} />}
        {tab === "profile" && <Profile data={data} dash={dash} editing={editing} setEditing={setEditing} onLang={changeLang} onData={(d) => apply(d)} onWhatsNew={() => setWnOpen(true)} onImpact={setImpactId} />}
      </main>

      <nav class="tabbar">
        {tabs.map((x) => (
          <button key={x.id} class={`tab tap ${tab === x.id ? "on" : ""} ${x.center ? "center" : ""}`} onClick={() => go(x.id)}>
            <span class="tab-ico"><x.icon /></span>
            <span class="tab-label">{x.label}</span>
          </button>
        ))}
      </nav>

      <ProfileSheet id={profileId} onClose={() => setProfileId(null)} />
      <ProofSheet open={proofsOpen} onClose={() => setProofsOpen(false)} onSent={() => { api.bootstrap().then((d) => apply(d)).catch(() => {}); }} />
      <ImpactSheet id={impactId} onClose={() => setImpactId(null)} />
      {wrOpen && <Wrapped onClose={() => setWrOpen(false)} shareLink={data.referral?.link ?? `https://t.me/${data.bot_username}`} />}
      <WhatsNew open={wnOpen} onClose={closeWn} />
      <EventSheet key={sheet?.id} e={sheet} bot={data.bot_username} userRegion={data.user.region} onClose={() => setSheet(null)} onJoined={onJoined} onShowQr={() => go("qr")} />
    </div>
  );
}

function Splash() {
  return <div class="splash"><Sky /><img src={getSeasonLogo()} alt="" /></div>;
}

function Message({ title, text, action }: { title: string; text?: string; action?: [string, () => void] }) {
  return (
    <div class="splash">
      <Sky />
      <img src={getSeasonLogo()} alt="" />
      <Wordmark id="wm-msg" />
      <h1>{title}</h1>
      {text && <p>{text}</p>}
      {action && <button class="btn btn-primary tap" onClick={action[1]}>{action[0]}</button>}
    </div>
  );
}
