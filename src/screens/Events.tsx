import { useEffect, useState } from "preact/hooks";
import type { EventItem } from "../types";
import { fmt, plain, t } from "../i18n";
import { Empty, EventRow, Head, Icon, Seg, Sheet, Status, Wait, seatsInfo } from "../ui";
import { api } from "../api";
import { haptic, openLink, share } from "../tg";
import { confetti, sameRegion } from "../fx";

type Filter = "mine" | "all" | "joined";

export function Events({ events, userRegion, onOpen }: {
  events: EventItem[]; userRegion: string | null; onOpen: (e: EventItem) => void;
}) {
  const [filter, setFilter] = useState<Filter>("mine");
  const [all, setAll] = useState<EventItem[] | null>(null);

  // «Все регионы» грузим только когда их действительно открыли
  useEffect(() => {
    if (filter === "all" && !all) api.allEvents().then((r) => setAll(r.events)).catch(() => setAll([]));
  }, [filter]);

  const list =
    // «Мой регион» — строго свой регион. Записи в других регионах (бывают
    // у координаторов/основателей) — только во вкладке «Мои записи».
    filter === "mine" ? events.filter((e) => sameRegion(userRegion, e.region))
    : filter === "joined" ? events.filter((e) => e.my_status)
    : all;

  return (
    <>
      <Head title={t("tabEvents")} />
      <div class="sheet-body">
      <Seg<Filter>
        value={filter}
        onChange={(v) => { haptic("light"); setFilter(v); }}
        options={[["mine", t("filterMine")], ["all", t("filterAll")], ["joined", t("filterJoined")]]}
      />
      {list === null ? (
        <Wait />
      ) : list.length ? (
        <div class="rows">
          {list.map((e) => (
            <EventRow key={e.id} e={e} showRegion={filter === "all"} foreign={!sameRegion(userRegion, e.region)} onOpen={() => onOpen(e)} />
          ))}
        </div>
      ) : (
        <Empty
          title={filter === "joined" ? t("noJoined") : !userRegion && filter === "mine" ? t("noRegion") : t("noEvents")}
          text={filter === "joined" ? t("noNextHint") : userRegion || filter !== "mine" ? t("noEventsHint") : undefined}
        />
      )}
      </div>
    </>
  );
}

type JoinState = "idle" | "loading" | "done" | "subscribe" | "gone" | "full" | "region" | "noshow";

export function EventSheet({ e, bot, userRegion, onClose, onJoined, onShowQr }: {
  e: EventItem | null;
  bot: string;
  userRegion: string | null;
  onClose: () => void;
  onJoined: (e: EventItem) => void;
  onShowQr: () => void;
}) {
  const [state, setState] = useState<JoinState>("idle");
  const [channel, setChannel] = useState("yashilqollar");
  const [waitPos, setWaitPos] = useState<number | null>(e?.my_wait ?? null);
  const [waitBusy, setWaitBusy] = useState(false);

  if (!e) return <Sheet open={false} onClose={onClose}>{null}</Sheet>;
  const s = seatsInfo(e);

  async function join() {
    if (!e) return;
    setState("loading");
    haptic("medium");
    try {
      const r = await api.join(e.id);
      if (r.result === "ok" || r.result === "already") {
        haptic("success");
        confetti();
        setState("done");
        if (r.event) onJoined(r.event);
      } else {
        haptic("warning");
        if (r.channel) setChannel(r.channel);
        setState(r.result);
      }
    } catch {
      haptic("error");
      setState("idle");
    }
  }

  async function toggleWait() {
    if (!e) return;
    setWaitBusy(true);
    haptic("light");
    try {
      const r = await api.wait(e.id, !!waitPos);
      if (r.event) { setWaitPos(r.event.my_wait ?? null); onJoined(r.event); }
      if (r.result === "waiting") haptic("success");
      if (r.result === "region") setState("region");
      if (r.result === "noshow") setState("noshow");
    } catch {
      haptic("error");
    }
    setWaitBusy(false);
  }

  const close = () => { setState("idle"); onClose(); };
  const joined = !!e.my_status || state === "done";
  const foreign = !joined && (state === "region" || !sameRegion(userRegion, e.region));
  const link = `https://t.me/${bot}?startapp=event_${e.id}`;

  return (
    <Sheet open onClose={close}>
      {e.photo && <div class="sheet-photo capped"><img src={e.photo} alt="" /></div>}
      <div class="sheet-pad">
        <Status e={e} />
        <h2 class="sheet-title">{plain(e.title)}</h2>
        <div class="facts">
          <div><Icon.cal /><span>{fmt.full(e.date)}, {fmt.time(e.date)}</span></div>
          <div><Icon.pin /><span>{[e.location, e.region_label].filter(Boolean).join(", ")}</span></div>
          <div>
            <Icon.users />
            <span>{t("spots", { n: s.reg, max: e.max })}<div class="bar"><i style={{ width: `${s.pct}%` }} /></div></span>
          </div>
        </div>

        {e.description && <p class="desc">{e.description}</p>}
        <button class="link tap" onClick={() => share(link, t("shareText", { title: e.title }))}>{t("share")}</button>

        {state === "done" && (
          <div class="notice ok"><b>{t("joinedOk")}</b><div>{t("joinedHint")}</div></div>
        )}
        {state === "subscribe" && (
          <div class="notice warn">
            <b>{t("subscribeFirst")}</b>
            <button class="btn btn-line tap" onClick={() => { openLink(`https://t.me/${channel}`); setState("idle"); }}>
              {t("openChannel")}
            </button>
          </div>
        )}
        {foreign && <div class="notice warn"><b>{t("otherRegion")}</b><div>{t("otherRegionHint", { region: e.region_label })}</div></div>}
        {state === "gone" && <div class="notice warn">{t("gone")}</div>}
        {state === "noshow" && <div class="notice warn"><b>{t("noShow")}</b><div>{t("noShowHint")}</div></div>}
        {(state === "full" || s.full) && !joined && !foreign && (
          <div class="notice warn">
            <b>{waitPos ? t("waitYou", { pos: waitPos }) : t("fullErr")}</b>
            <div>{t("waitHint")}{e.waitlist ? ` · ${t("waitCount", { n: e.waitlist })}` : ""}</div>
          </div>
        )}

        {joined && <p class="soft">{t("certHint")}</p>}
      </div>

      <div class="sheet-actions">
        {joined ? (
          <>
            <button class="btn btn-primary tap" onClick={() => { close(); onShowQr(); }}><Icon.qr />{t("showQr")}</button>
            {e.chat_link && (
              <button class="btn btn-line tap" onClick={() => openLink(e.chat_link!)}><Icon.send />{t("joinGroup")}</button>
            )}
          </>
        ) : (s.full || state === "full") && !foreign ? (
          <button class={`btn ${waitPos ? "btn-line" : "btn-primary"} tap`} disabled={waitBusy} onClick={toggleWait}>
            {waitBusy ? <span class="spin" /> : <Icon.clock />}
            {waitPos ? t("waitLeave") : t("waitJoin")}
          </button>
        ) : (
          <button class="btn btn-primary tap" disabled={foreign || s.full || state === "loading" || state === "noshow"} onClick={join}>
            {state === "loading" ? <span class="spin" /> : foreign ? <Icon.pin /> : <Icon.check />}
            {state === "loading" ? t("registering") : foreign ? t("otherRegion") : s.full ? t("full") : t("register")}
          </button>
        )}
      </div>
    </Sheet>
  );
}
