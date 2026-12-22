// 📸 Skrinshot → ball: выбрал скриншот → он сразу ушёл → основатель одобрил → баллы в паспорте.
import { useEffect, useRef, useState } from "preact/hooks";
import type { ProofState } from "../types";
import { api } from "../api";
import { fmt, t } from "../i18n";
import { shrink } from "../img";
import { haptic } from "../tg";
import { Sheet } from "../ui";

type Key = Parameters<typeof t>[0];

/** Карточка на главной. */
export function ProofCard({ proofs, onOpen }: { proofs: { earned: number; pending: number; max: number }; onOpen: () => void }) {
  return (
    <button class="mapcard tap" onClick={onOpen}>
      <div class="proof-art" aria-hidden="true">📸</div>
      <div class="mapcard-text">
        <b class="display">{t("pfTitle")}</b>
        <small>{t("pfCard", { n: proofs.max })}</small>
        {(proofs.earned > 0 || proofs.pending > 0) && (
          <small class="mapcard-mine">{[proofs.earned > 0 && t("pfEarned", { n: proofs.earned }), proofs.pending > 0 && t("pfPending", { n: proofs.pending })].filter(Boolean).join(" · ")}</small>
        )}
      </div>
    </button>
  );
}

export function ProofSheet({ open, onClose, onSent }: { open: boolean; onClose: () => void; onSent: () => void }) {
  const [state, setState] = useState<ProofState | null>(null);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const input = useRef<HTMLInputElement>(null);

  function load() {
    setFailed(false);
    api.proofs().then(setState).catch(() => setFailed(true));
  }
  useEffect(() => { if (open) { setMsg(null); load(); } }, [open]);

  // выбрал картинку — она сразу ушла на проверку, без лишних шагов
  async function send(file: File) {
    if (busy) return;
    setBusy(true); setMsg(null);
    try {
      const r = await api.proofSend(await shrink(file));
      setState(r);
      if (r.result === "ok") haptic("success");
      setMsg({ ok: r.result === "ok", text: r.result === "ok" ? t("pfOk") : t(`pf_${r.result}` as Key, { n: r.per_day }) });
      if (r.result === "ok") onSent();
    } catch {
      setMsg({ ok: false, text: t("pfError") });
    }
    setBusy(false);
  }

  return (
    <Sheet open={open} onClose={onClose}>
      <div class="sheet-pad proof">
        <h2 class="sheet-title plain">📸 {t("pfTitle")}</h2>
        <p class="muted">{t("pfHint")}</p>
        {failed && <button class="btn btn-ghost tap" onClick={load}>{t("rpRetry")}</button>}
        {!state && !failed && <div class="skel-list" />}
        {state && (
          <>
            {msg && <div class={`proof-msg ${msg.ok ? "ok" : "bad"}`} role="status">{msg.text}</div>}
            <button class="btn btn-primary tap" disabled={busy || state.left === 0} onClick={() => input.current?.click()}>
              {busy ? t("rpSending") : t("pfPick", { n: state.points })}
            </button>
            <input ref={input} type="file" accept="image/*" hidden onChange={(e) => {
              const el = e.target as HTMLInputElement;
              if (el.files?.[0]) send(el.files[0]);
              el.value = "";
            }} />
            {state.per_day > 0 && <small class="muted center">{state.left > 0 ? t("pfLeft", { n: state.left }) : t("pf_limit", { n: state.per_day })}</small>}
            {state.items.length > 0 && (
              <div class="proof-list">
                <b>{t("pfMine")}</b>
                {state.items.map((p) => (
                  <div key={p.id} class="proof-row">
                    <img src={p.photo} alt="" loading="lazy" />
                    <div>
                      <b>#{p.id}</b>
                      <small class="muted">{fmt.dayMonth(new Date(p.created * 1000).toISOString())}</small>
                    </div>
                    <span class={`proof-st s-${p.status}`}>{p.status === "approved" ? `+${p.points}` : t(`ps_${p.status}` as Key)}</span>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </Sheet>
  );
}
