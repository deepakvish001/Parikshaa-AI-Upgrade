import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Dialog } from "@parikshaa/brand/ui";
import type { ClaimAddress } from "./api-badges.ts";

const FIELDS = [
  ["name", "Name on the parcel", "name", 80, 2],
  ["lines", "House, street, area", "street-address", 300, 5],
  ["city", "City", "address-level2", 60, 2],
  ["state", "State", "address-level1", 60, 2],
  ["pin", "PIN code", "postal-code", 6, 6],
  ["phone", "Phone for the courier (optional)", "tel", 16, 0],
] as const;
type Field = (typeof FIELDS)[number][0];
const EMPTY: Record<Field, string> = { name: "", lines: "", city: "", state: "", pin: "", phone: "" };

function wrong(values: Record<Field, string>): Partial<Record<Field, string>> {
  const out: Partial<Record<Field, string>> = {};
  for (const [id, label, , , min] of FIELDS) if (values[id].trim().length < min) out[id] = `${label.replace(" (optional)", "")} is needed`;
  if (values.pin.trim() !== "" && !/^[1-9]\d{5}$/.test(values.pin.trim())) out.pin = "A PIN code has six digits";
  if (values.phone.trim() !== "" && !/^\+?[0-9][0-9 -]{7,15}$/.test(values.phone.trim())) out.phone = "Digits only, or leave it empty";
  return out;
}

/** Where to send something: what is typed is kept when sending fails, and never stored on the device. */
export function AddressDialog({
  title,
  item,
  children,
  submit,
  busy,
  problem,
  onSend,
  onClose,
}: {
  readonly title: string;
  readonly item: string;
  /** What it costs, under the item's name. */
  readonly children?: ReactNode;
  readonly submit: string;
  readonly busy: boolean;
  /** Why the last try did not go through; null for none. */
  readonly problem: string | null;
  readonly onSend: (address: ClaimAddress) => void;
  readonly onClose: () => void;
}) {
  const id = useId();
  const [values, setValues] = useState(EMPTY);
  const [agrees, setAgrees] = useState(false);
  const [tried, setTried] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const problems = tried ? wrong(values) : {};
  const send = (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
    const bad = Object.keys(wrong(values))[0] ?? (agrees ? undefined : "agrees");
    if (bad !== undefined) {
      form.current?.querySelector<HTMLElement>(`[name="${bad}"]`)?.focus();
      return;
    }
    const v = Object.fromEntries(Object.entries(values).map(([k, x]) => [k, x.trim()])) as Record<Field, string>;
    onSend({ ...v, agrees: true });
  };
  return (
    <Dialog label={title} onClose={onClose} dismissable={values === EMPTY} className="la-address">
      <form ref={form} className="la-ask" onSubmit={send} noValidate>
        <h2>{title}</h2>
        <p>
          <b data-content="">{item}</b>
        </p>
        {children}
        <p className="la-quiet">Only the people who pack and send it see this address. We delete it soon after the parcel goes.</p>
        {FIELDS.map(([name, label, autoComplete, max]) => (
          <label key={name} className="ln-field">
            <span>{label}</span>
            {name === "lines" ? (
              <textarea className="ln-input" name={name} rows={3} maxLength={max} autoComplete={autoComplete} value={values.lines} onChange={(e) => setValues({ ...values, lines: e.target.value })} aria-invalid={problems[name] !== undefined} aria-describedby={problems[name] === undefined ? undefined : `${id}-${name}`} />
            ) : (
              <input
                className="ln-input"
                name={name}
                maxLength={max}
                autoComplete={autoComplete}
                inputMode={name === "pin" ? "numeric" : name === "phone" ? "tel" : undefined}
                value={values[name]}
                onChange={(e) => setValues({ ...values, [name]: e.target.value })}
                aria-invalid={problems[name] !== undefined}
                aria-describedby={problems[name] === undefined ? undefined : `${id}-${name}`}
              />
            )}
            {problems[name] === undefined ? null : (
              <small id={`${id}-${name}`} className="la-wrong">
                {problems[name]}
              </small>
            )}
          </label>
        ))}
        <label className="la-check">
          <input type="checkbox" name="agrees" checked={agrees} onChange={(e) => setAgrees(e.target.checked)} aria-invalid={tried && !agrees} />
          <span>I am 18 or older, or my parent or guardian agrees to this delivery.</span>
        </label>
        {tried && !agrees ? <p className="la-wrong">Tick this to go on</p> : null}
        {problem === null ? null : (
          <p className="la-wrong" role="alert">
            {problem}
          </p>
        )}
        <div className="la-form-acts">
          <button type="button" className="ln-btn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="ln-btn ln-btn-pri" disabled={busy}>
            {submit}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
