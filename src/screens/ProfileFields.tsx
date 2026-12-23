// 🎂 Поля анкеты, которые спрашивает и бот: дата рождения, занятие, регион и район.
import { useEffect, useState } from "preact/hooks";
import type { ProfileOptions, ProfilePatch } from "../types";
import { t, type Key } from "../i18n";
import { api } from "../api";

const yearsAgo = (n: number) => { const d = new Date(); return `${d.getFullYear() - n}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

export function ProfileFields({ f, regions, errors, onChange }: {
  f: ProfilePatch; regions: [string, string][]; errors: Partial<Record<keyof ProfilePatch, string>>; onChange: (patch: ProfilePatch) => void;
}) {
  const region = f.region ?? "";
  const [options, setOptions] = useState<(ProfileOptions & { region: string }) | null>(null);
  const [failed, setFailed] = useState(false);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let live = true;
    setFailed(false);
    api.profileOptions(region).then((o) => live && setOptions({ ...o, region })).catch(() => live && setFailed(true));
    return () => { live = false; };
  }, [region, reload]);

  const val = (e: Event) => (e.target as HTMLInputElement).value;
  const err = (k: keyof ProfilePatch) => errors[k] && <span class="field-err">{t(`err_${errors[k]}` as Key)}</span>;
  const districts = options?.region === region ? options.districts : [];
  const occupations = options?.occupations ?? [];
  // список ещё грузится, а значение уже есть: показываем его, чтобы поле не выглядело пустым
  const current = (v: string | null | undefined, list: [string, string][], label: string) => v && !list.some(([x]) => x === v) && <option value={v}>{label}</option>;

  return (
    <>
      <label class="field">
        <span>{t("fBirth")}</span>
        <input type="date" value={f.birth_date ?? ""} min={yearsAgo(100)} max={yearsAgo(5)} onInput={(e) => onChange({ birth_date: val(e) })} />
        {err("birth_date") || <small class="muted">{t("fBirthHint")}</small>}
      </label>
      <label class="field">
        <span>{t("fOccupation")}</span>
        <select value={f.occupation ?? ""} onChange={(e) => onChange({ occupation: val(e) })}>
          <option value="">—</option>
          {current(f.occupation, occupations, "…")}
          {occupations.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
        </select>
        {err("occupation")}
      </label>
      <label class="field">
        <span>{t("fRegion")}</span>
        <select value={region} onChange={(e) => onChange({ region: val(e), district: "" })}>
          <option value="" disabled>—</option>
          {regions.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
        </select>
        {err("region")}
      </label>
      <label class="field">
        <span>{t("fDistrict")}</span>
        <select value={f.district ?? ""} disabled={!region} onChange={(e) => onChange({ district: val(e) })}>
          <option value="">{region ? "—" : t("fDistrictFirst")}</option>
          {current(f.district, districts, f.district ?? "")}
          {districts.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
        </select>
        {err("district")}
      </label>
      {failed && <button type="button" class="chip-btn tap" onClick={() => setReload(reload + 1)}>{t("fOptionsRetry")}</button>}
    </>
  );
}
