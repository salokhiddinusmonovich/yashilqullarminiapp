import { months, t } from "../i18n";
import { SecHead } from "../ui";
import { CHALLENGE_GOAL, streakOf } from "../fx";

/** Последние полгода: одна точка — одно мероприятие, пустой кружок — месяц без выезда. Оранжевый — текущий. */
export function Months({ history }: { history: { date: string }[] }) {
  const s = streakOf(history), now = new Date(), names = months();
  const cols = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
    return { name: names[d.getMonth()], n: history.filter((h) => { const x = new Date(h.date); return x.getMonth() === d.getMonth() && x.getFullYear() === d.getFullYear(); }).length };
  });
  return (
    <section>
      <SecHead title={t("mTitle")} action={s.months > 1 ? <span class="soft">{t("mStreak", { n: s.months })}</span> : undefined} />
      <div class="months">
        {cols.map((c, i) => (
          <div key={i} class={i === 5 ? "now" : ""}>
            <span>{c.n ? Array.from({ length: Math.min(5, c.n) }, (_, k) => <i key={k} />) : <i class="no" />}</span>{c.name}
          </div>
        ))}
      </div>
      <p class="soft">{s.thisMonth ? t("mGoal", { n: Math.min(s.thisMonth, CHALLENGE_GOAL), goal: CHALLENGE_GOAL }) : t("mNone")}</p>
    </section>
  );
}
