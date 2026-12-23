// «Что нового» — список версий. Открывается сам один раз после обновления и из профиля.
import { getLang, plain, t } from "../i18n";
import { Sheet } from "../ui";
import { CHANGELOG } from "../version";

export function WhatsNew({ open, onClose }: { open: boolean; onClose: () => void }) {
  const lang = getLang();
  return (
    <Sheet open={open} onClose={onClose}>
      <div class="sheet-pad wn">
        <h2 class="sheet-title">{t("whatsNew")}</h2>
        {CHANGELOG.map((r, i) => (
          <section key={r.v} class={`wn-rel ${i === 0 ? "cur" : ""}`}>
            <div class="wn-head">
              <span class="wn-v">{r.v}</span>
              {i === 0 && <span class="st ok">{t("wnNew")}</span>}
              <small>{r.date[lang]}</small>
            </div>
            <ul>{r.items[lang].map((x) => <li key={x}>{plain(x)}</li>)}</ul>
          </section>
        ))}
        <button class="btn btn-primary tap" onClick={onClose}>{t("wnGot")}</button>
      </div>
    </Sheet>
  );
}
