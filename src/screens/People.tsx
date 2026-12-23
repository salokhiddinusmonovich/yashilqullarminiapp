// Человек: шапка с именем и ладонью (своя и чужая), достижения, шторка чужого профиля. Чужое — только публичное.
import { useEffect, useState } from "preact/hooks";
import type { PublicUser } from "../types";
import { fmt, plain, pts, t } from "../i18n";
import { api } from "../api";
import { Avatar, Empty, Icon, Name, SecHead, Sheet, Wait } from "../ui";
import { badgesFrom, levelOf, useCountUp, type Badge } from "../fx";
import { Palm } from "../look/Palm";

export interface PersonInfo { fullname: string; photo: string | null; role: string; role_label: string; region_label: string | null; rank: string; balance: number; rank_next_at: number | null; attended_count: number }

export function PersonHead({ user }: { user: PersonInfo }) {
  const points = useCountUp(user.balance), lv = levelOf(user);
  return (
    <div class="who">
      <div class="who-top">
        <Avatar src={user.photo} name={user.fullname} size={84} />
        <div><h1><Name name={user.fullname} role={user.role} /></h1><p>{[plain(user.role_label), user.region_label].filter(Boolean).join(", ")}</p></div>
      </div>
      <div class="who-pts">
        <div><b>{points}</b><span>{pts(user.balance)}</span><small>{plain(user.rank)}. {t("attendedN", { n: user.attended_count })}</small></div>
        <Palm fill={lv.fill} label={t("palmAria", { n: Math.round(lv.fill * 100) })} />
      </div>
    </div>
  );
}

/** Достижения: число, до которого надо дойти, и кольцо, которое к нему замыкается. Сразу видны последнее взятое и два следующих. */
export function Badges({ items }: { items: Badge[] }) {
  const [all, setAll] = useState(false);
  const won = items.filter((b) => b.done), todo = items.filter((b) => !b.done).sort((a, b) => (b.progress ? b.progress[0] / b.progress[1] : 0) - (a.progress ? a.progress[0] / a.progress[1] : 0));
  const near = todo.slice(0, won.length ? 2 : 3), shown = all ? items : [...won.slice(near.length - 3), ...near];
  return (
    <section>
      <SecHead title={t("badges")} action={all ? <span class="soft">{won.length}/{items.length}</span> : <button class="link tap" onClick={() => setAll(true)}>{t("seeAll")}, {won.length}/{items.length}</button>} />
      <div class="badges">
        {shown.map((b) => {
          const I = b.mark === "cal" ? Icon.cal : b.mark === "users" ? Icon.users : null;
          return (
            <div key={b.id} class={b.done ? "done" : ""}>
              <span class="badge" style={{ "--p": `${b.done ? 100 : b.progress ? (b.progress[0] / b.progress[1]) * 100 : 0}%` } as Record<string, string>}><i>{I ? <I /> : b.mark}</i></span>
              <b>{t(b.name)}</b><small>{t(b.desc)}</small>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function ProfileSheet({ id, onClose }: { id: number | null; onClose: () => void }) {
  const [u, setU] = useState<PublicUser | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (id === null) return;
    setU(null);
    setFailed(false);
    api.user(id).then(setU).catch(() => setFailed(true));
  }, [id]);

  return (
    <Sheet open={id !== null} onClose={onClose}>
      <div class="sheet-pad">
        {failed && <Empty title={t("notFound")} />}
        {!u && !failed && <Wait />}
        {u && (
          <>
            <PersonHead user={u} />
            <section>
              <SecHead title={t("tabEvents")} action={<span class="soft">{u.history.length}</span>} />
              {u.history.length ? <div class="rows">{u.history.map((h) => <Past key={h.id} title={h.title} date={h.date} />)}</div> : <p class="soft">{t("noHistory")}</p>}
            </section>
            <Badges items={badgesFrom({ attended: u.attended_count, balance: u.balance, staff: u.is_staff })} />
          </>
        )}
      </div>
    </Sheet>
  );
}

/** Прошедшее мероприятие одной строкой. onOpen — если есть итоги и фото. */
export function Past({ title, date, onOpen }: { title: string; date: string; onOpen?: () => void }) {
  const inner = <><time>{fmt.dayMonth(date)}<small>{new Date(date).getFullYear()}</small></time><b>{plain(title)}</b></>;
  return onOpen ? <button class="past tap" onClick={onOpen}>{inner}<span class="link">{t("impOpen")}</span></button> : <div class="past">{inner}</div>;
}
