import { useEffect, useState } from "preact/hooks";
import type { Bootstrap, Dashboard, Lang, RegionRow, TeamMember, Top as TopData } from "../types";
import { fmt, LANG_LABELS, plain, pts, t, type Key } from "../i18n";
import { api } from "../api";
import { Avatar, Empty, Head, Icon, Name, Seg, SecHead, Wait } from "../ui";
import { getThemePref, haptic, openLink, setThemePref, share, type ThemePref } from "../tg";
import { badgesFor, isFounder } from "../fx";
import { ImpactCard } from "./Impact";
import { Months } from "./Months";
import { Clearing } from "../look/Winter";
import { Badges, Past, PersonHead } from "./People";
import { PointsCard } from "./Dashboard";
import { APP_VERSION } from "../version";
import { EditProfile, PasswordSheet } from "./ProfileEdit";

const QR_KEY = "yq_qr_v1";

// ─────────────────── QR ───────────────────

export function QR({ data }: { data: Bootstrap }) {
  // QR у человека не меняется — кэшируем SVG, чтобы на мероприятии
  // (где интернет часто плохой) код открывался мгновенно и офлайн.
  const cacheKey = `${QR_KEY}:${data.user.tg_id}`;
  const [svg, setSvg] = useState<string | null>(() => localStorage.getItem(cacheKey));
  const next = data.events.find((e) => e.my_status === "approved");

  useEffect(() => {
    if (svg) return;
    api.qrSvg().then((s) => {
      setSvg(s);
      try { localStorage.setItem(cacheKey, s); } catch { /* */ }
    }).catch(() => {});
  }, []);

  return (
    <>
      <Head title={t("qrTitle")}><p>{t("qrHint")}</p></Head>
      <div class="sheet-body">
        <div class="pass">
          <div class="pass-qr">{svg ? <div dangerouslySetInnerHTML={{ __html: svg }} /> : <div class="qr-wait" />}</div>
          <div class="pass-who"><Avatar src={data.user.photo} name={data.user.fullname} size={48} /><div><b>{data.user.fullname}</b><span>№ {data.user.id}, {data.user.balance} {pts(data.user.balance)}</span></div></div>
        </div>
        {next && <p class="pass-next"><b>{plain(next.title)}</b>{fmt.dayMonthLong(next.date)}, {fmt.time(next.date)}. {next.location}</p>}
        <p class="soft">{t("qrTip")}</p>
      </div>
    </>
  );
}

// ─────────────────── Рейтинг и команда ───────────────────

type TopTab = "rating" | "team" | "regions";

export function Top({ onOpenProfile }: { onOpenProfile: (id: number) => void }) {
  const [tab, setTab] = useState<TopTab>("rating");
  const [d, setD] = useState<TopData | null>(null);
  const [failed, setFailed] = useState(false);
  const loadTop = () => { setFailed(false); api.top().then(setD).catch(() => setFailed(true)); };
  const [team, setTeam] = useState<TeamMember[] | null>(null);
  const [regs, setRegs] = useState<{ regions: RegionRow[]; mine: string | null } | null>(null);

  useEffect(loadTop, []);
  useEffect(() => {
    if (tab === "team" && !team) api.team().then((r) => setTeam(r.team)).catch(() => setTeam([]));
    if (tab === "regions" && !regs) api.regions().then(setRegs).catch(() => setRegs({ regions: [], mine: null }));
  }, [tab]);

  const open = (id: number) => { haptic("light"); onOpenProfile(id); };

  return (
    <>
      <Head title={tab === "rating" ? t("tabRating") : tab === "team" ? t("tabTeam") : t("tabRegions")} />
      <div class="sheet-body">
      <Seg<TopTab> value={tab} onChange={(v) => { haptic("light"); setTab(v); }}
        options={[["rating", t("tabRating")], ["regions", t("tabRegions")], ["team", t("tabTeam")]]} />

      {tab === "rating" && (!d ? (failed ? (
        <div class="err-box">
          <Empty title={t("errTitle")} text={t("errText")} />
          <button class="btn btn-line tap" onClick={() => { haptic("light"); loadTop(); }}>{t("retry")}</button>
        </div>
      ) : <Wait />) : (
        <>
          <div class="podium">
            {[d.top[1], d.top[0], d.top[2]].map((p, i) => p && (
              <button class={`pod pod-${[2, 1, 3][i]} tap`} key={p.id} onClick={() => open(p.id)}>
                <Avatar src={p.photo} name={p.fullname} size={[60, 76, 60][i]} />
                <b><Name name={p.me ? t("you") : p.fullname.split(" ")[0]} role={p.role} /></b>
                <span class="pod-hill"><b>{[2, 1, 3][i]}</b><small>{p.balance}</small></span>
              </button>
            ))}
          </div>
          <div class="board-list">
            {d.top.slice(3).map((p, i) => (
              <button class={`board-row tap ${p.me ? "me" : ""}`} key={p.id} onClick={() => open(p.id)}>
                <span class="board-place">{i + 4}</span>
                <Avatar src={p.photo} name={p.fullname} size={40} />
                <span class="lname"><Name name={p.me ? `${p.fullname} · ${t("you")}` : p.fullname} role={p.role} /></span>
                <b>{p.balance}</b>
              </button>
            ))}
          </div>
          <div class="myplace">
            <span>{t("myPlace")}</span><b>{d.my_place}</b><span>{d.my_balance} {pts(d.my_balance)}</span>
          </div>
        </>
      ))}

      {tab === "regions" && (!regs ? <Wait /> : regs.regions.length === 0 ? <Empty title={t("notFound")} /> : (
        <>
          <p class="soft">{t("regHint")}</p>
          <div class="regions">
            {regs.regions.map((r, i) => {
              const max = Math.max(1, regs.regions[0].month);
              return (
                <div key={r.key} class={`region-row ${r.key === regs.mine ? "me" : ""}`}>
                  <span class="board-place">{i + 1}</span>
                  <div class="region-main">
                    <b>{r.label}{r.key === regs.mine && <span class="region-mine">{t("regMine")}</span>}</b>
                    <div class="bar"><i style={{ width: `${Math.round((r.month / max) * 100)}%` }} /></div>
                    <small>{t("regTotal")} {r.total}, {t("regVols")} {r.volunteers}</small>
                  </div>
                  <div class="region-num"><b>{r.month}</b><small>{t("regMonth")}</small></div>
                </div>
              );
            })}
          </div>
        </>
      ))}

      {tab === "team" && (!team ? <Wait /> : team.length === 0 ? <Empty title={t("teamEmpty")} /> : (
        <>
          <p class="soft">{t("teamHint")}</p>
          <div class="rows">
            {team.map((m) => (
              <button key={m.id} class={`member tap ${isFounder(m.role) ? "founder" : ""}`} onClick={() => open(m.id)}>
                <Avatar src={m.photo} name={m.fullname} size={52} />
                <div class="member-text">
                  <b><Name name={m.fullname} role={m.role} /></b>
                  <span>{isFounder(m.role) ? t("founder") : plain(m.role_label)}</span>
                </div>
                <Icon.chevron />
              </button>
            ))}
          </div>
        </>
      ))}
      </div>
    </>
  );
}

// ─────────────────── Профиль ───────────────────

export function Profile({ data, dash, editing, setEditing, onLang, onData, onWhatsNew, onImpact }: {
  data: Bootstrap; dash: Dashboard | null; editing: boolean; setEditing: (v: boolean) => void; onLang: (l: Lang) => void; onData: (d: Bootstrap) => void; onWhatsNew: () => void; onImpact?: (id: number) => void;
}) {
  const { user, history } = data;
  const [theme, setTheme] = useState<ThemePref>(getThemePref());
  const [all, setAll] = useState(false);
  const [pwOpen, setPwOpen] = useState(false);
  const site = "https://yashilqollar.uz";

  return (
    <>
      <Head><PersonHead user={user} /></Head>
      <div class="sheet-body">
      <button class="btn btn-line tap" onClick={() => setEditing(true)}><Icon.edit />{t("edit")}</button>

      {dash && <PointsCard d={dash} />}

      {data.impact && data.impact.events > 0 && <ImpactCard impact={data.impact} />}
      <Months history={history} />

      <section>
        <SecHead title={t("stamps")} action={<span class="soft">{history.length}</span>} />
        {history.length ? <div class="rows">{(all ? history : history.slice(0, 4)).map((h) => <Past key={h.id} title={h.title} date={h.date} onOpen={h.has_impact && onImpact ? () => onImpact(h.id) : undefined} />)}
          {!all && history.length > 4 && <button class="link tap" onClick={() => setAll(true)}>{t("seeAll")}</button>}</div>
          : <p class="soft">{t("stampsEmpty")}</p>}
      </section>

      <Certificates history={history} />
      {data.cv_url && (
        <button class="cvbtn tap" onClick={() => openLink(data.cv_url!)}>
          <Icon.file />
          <span class="cvbtn-text"><b>{t("cvBtn")}</b><small>{t("cvHint")}</small></span>
          <Icon.chevron />
        </button>
      )}

      <Badges items={badgesFor(data)} />

      <details class="settings">
        <summary>{t("settings")}</summary>

      <section>
      <SecHead title={t("accounts")} />
      <div class="accounts">
        <div class="acc">
          <span class="acc-ico tg"><Icon.send /></span>
          <div class="acc-text">
            <b>Telegram</b>
            <small>{user.username ? `@${user.username}` : `ID ${user.tg_id}`}</small>
          </div>
          <span class="st ok"><Icon.check />{t("connected")}</span>
        </div>

        <div class="acc">
          <span class="acc-ico site"><Icon.globe /></span>
          <div class="acc-text">
            <b>{t("accSite")}</b>
            <small>
              {user.email && user.has_password ? t("accSiteOn", { email: user.email })
                : user.email ? t("accSiteNoPw") : t("accSiteNoEmail")}
            </small>
            <small>{t("accSiteTg")}</small>
          </div>
          {user.email && user.has_password
            ? <span class="st ok"><Icon.check />{t("connected")}</span>
            : <span class="st">{t("notConnected")}</span>}
        </div>
        <div class="acc-actions">
          {!user.email && <button class="btn btn-line tap" onClick={() => setEditing(true)}>{t("addEmail")}</button>}
          {user.email && (
            <button class="btn btn-line tap" onClick={() => setPwOpen(true)}>
              <Icon.lock />{user.has_password ? t("changePw") : t("setPw")}
            </button>
          )}
          <button class="btn btn-line tap" onClick={() => openLink(site)}><Icon.globe />{t("openSite")}</button>
        </div>

        {user.auth_provider === "google" && (
          <div class="acc">
            <span class="acc-ico google">G</span>
            <div class="acc-text"><b>Google</b><small>{user.email}</small></div>
            <span class="st ok"><Icon.check />{t("connected")}</span>
          </div>
        )}
      </div>

      </section>
      <section>
      <SecHead title={t("theme")} />
      <Seg<ThemePref>
        value={theme}
        onChange={(v) => { haptic("light"); setTheme(v); setThemePref(v); }}
        options={[["light", t("themeLight")], ["dark", t("themeDark")], ["auto", t("themeAuto")]]}
      />

      </section>
      <section>
      <SecHead title={t("language")} />
      <Seg<Lang>
        value={user.lang}
        onChange={(l) => { haptic("light"); onLang(l); }}
        options={(Object.keys(LANG_LABELS) as Lang[]).map((l) => [l, LANG_LABELS[l]])}
      />
      </section>
      </details>

      <section>
        <SecHead title={t("refTitle")} />
        {data.referral && <><p>{t("refStats", { invited: data.referral.invited, joined: data.referral.joined, earned: data.referral.joined * data.referral.bonus })}</p>
          <p class="soft">{t("refHint", { bonus: data.referral.bonus })}</p></>}
        <div class="pair">
          <button class="btn btn-line tap" onClick={() => share(data.referral?.link ?? `https://t.me/${data.bot_username}`, t("inviteMsg"))}><Icon.plane />{t("inviteBtn")}</button>
          <button class="btn btn-line tap" onClick={() => openLink(`https://t.me/${data.bot_username}`)}>{t("openBot")}</button>
        </div>
      </section>

      <div class="credit">
        <span>Made by <b>Salokhiddin Usmonov</b>, Yashil Qo'llar, {new Date().getFullYear()}</span>
        <button class="link tap" onClick={onWhatsNew}>{t("whatsNew")}, {APP_VERSION}</button>
      </div>
      <Clearing />
      </div>

      <EditProfile key={String(editing)} data={data} open={editing} onClose={() => setEditing(false)} onSaved={onData} />
      <PasswordSheet data={data} open={pwOpen} onClose={() => setPwOpen(false)} onSaved={onData} />
    </>
  );
}

/** Сезон по дате: «Kuz 2025», «Qish 2025–26» (декабрь — начало зимы следующего года). Как на сервере. */
function seasonOf(iso: string): { key: number; label: string } {
  const d = new Date(iso); const m = d.getMonth() + 1; const y = d.getFullYear();
  const s = m >= 3 && m <= 5 ? "bahor" : m >= 6 && m <= 8 ? "yoz" : m >= 9 && m <= 11 ? "kuz" : "qish";
  if (s === "qish") { const start = m === 12 ? y : y - 1; return { key: start * 10 + 4, label: `${t("s_qish")} ${start}–${String(start + 1).slice(2)}` }; }
  return { key: y * 10 + { bahor: 1, yoz: 2, kuz: 3 }[s], label: `${t(`s_${s}` as Key)} ${y}` };
}

/** Мои сертификаты: по сезонам, миниатюры, «Открыть» (PDF) и «Прислать в бот». */
function Certificates({ history }: { history: Bootstrap["history"] }) {
  const items = history.filter((h) => h.cert);
  const groups: { key: number; label: string; items: typeof items }[] = [];
  for (const h of [...items].sort((a, b) => +new Date(b.date) - +new Date(a.date))) {
    const s = seasonOf(h.date);
    const g = groups.find((x) => x.key === s.key);
    if (g) g.items.push(h); else groups.push({ ...s, items: [h] });
  }
  const [sent, setSent] = useState<Record<number, boolean>>({});
  async function send(pid: number) {
    haptic("light");
    try { await api.certSend(pid); setSent((x) => ({ ...x, [pid]: true })); haptic("success"); } catch { haptic("error"); }
  }
  return (
    <section>
      <SecHead title={t("certs")} action={<span class="soft">{items.length}</span>} />
      {items.length === 0 ? <p class="soft">{t("certNone")}</p> : (
        <>
          {groups.map((g) => (
          <div key={g.key}>
          <h3>{g.label}</h3>
          <div class="certs">
            {g.items.map((h) => (
              <div class="cert-card" key={h.cert!.pid}>
                <button class="cert-thumb tap" onClick={() => openLink(h.cert!.pdf)}>
                  <img src={h.cert!.jpg} alt="" loading="lazy" />
                </button>
                <b class="cert-title">{plain(h.title)}</b>
                <small>{fmt.dayMonthLong(h.date)}, № {h.cert!.number}</small>
                <div class="cert-actions">
                  <button class="link tap" onClick={() => openLink(h.cert!.pdf)}>{t("certOpen")}</button>
                  <button class="link tap" disabled={sent[h.cert!.pid]} onClick={() => send(h.cert!.pid)}>
                    {sent[h.cert!.pid] ? t("certSent") : t("certSend")}
                  </button>
                </div>
              </div>
            ))}
          </div>
          </div>
          ))}
          <p class="soft">{t("certHint")}</p>
        </>
      )}
    </section>
  );
}
