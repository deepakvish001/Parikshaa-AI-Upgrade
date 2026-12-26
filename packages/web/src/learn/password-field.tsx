import { useId, useState } from "react";
import { useLearn } from "./context.tsx";
import { icon } from "./icons.tsx";
import type { Tri } from "./screens.ts";
import { fill } from "./text.ts";
import "./password-field.css";

/** A password's field, wherever one is written: signing in and up, a forgotten one, and Settings. */

export const PW = {
  // Not "the password": a label with that word would answer for the field too.
  peek: ["Show what you type"],
  hint: ["12 characters or more. A short sentence is easy to remember."],
  short: ["{n} more characters"],
  oneShort: ["1 more character"],
  good: ["Good. A few more words make it stronger."],
  strong: ["Strong"],
} as const satisfies Record<string, Tri>;

const Eye = icon(
  "eye",
  <>
    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
    <circle cx="12" cy="12" r="3" />
    <path className="la-eye-off" d="m3 3 18 18" />
  </>,
);

/** How far a new password has come: bars filled (0 to 4) and what to say. Length first, as the server asks for 12. */
export function strength(password: string): readonly [bars: 0 | 1 | 2 | 3 | 4, says: Tri, missing: number] {
  const n = password.length;
  if (n === 0) return [0, PW.hint, 0];
  if (n < 12) return [n > 7 ? 2 : 1, n === 11 ? PW.oneShort : PW.short, 12 - n];
  const kinds = [/\s/, /\d/, /[^\w\s]/].filter((kind) => kind.test(password)).length;
  return n > 17 || kinds > 1 ? [4, PW.strong, 0] : [3, PW.good, 0];
}

/** A password's field with its eye; a new one (`fresh`) also shows how strong it is, which the field is described by. */
export function PasswordField({ label, value, onChange, fresh = false }: { readonly label: Tri; readonly value: string; readonly onChange: (value: string) => void; readonly fresh?: boolean }) {
  const { t } = useLearn();
  const id = useId();
  const [shown, setShown] = useState(false);
  const [bars, says, missing] = strength(value);
  return (
    <div className="ln-field">
      <label htmlFor={id}>{t(label)}</label>
      <span className="la-pass">
        <input
          id={id}
          className="ln-input"
          type={shown ? "text" : "password"}
          autoComplete={fresh ? "new-password" : "current-password"}
          autoCapitalize="none"
          spellCheck={false}
          required
          minLength={fresh ? 12 : 1}
          maxLength={200}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          {...(fresh ? { "aria-describedby": `${id}-hint` } : {})}
        />
        <button type="button" className="ln-icon-btn la-peek" aria-pressed={shown} aria-label={t(PW.peek)} title={t(PW.peek)} onClick={() => setShown(!shown)}>
          <Eye aria-hidden="true" />
        </button>
      </span>
      {fresh ? (
        <span className="la-strong">
          <span className={`la-bars la-s${bars}`} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span id={`${id}-hint`}>{fill(t(says), { n: missing })}</span>
        </span>
      ) : null}
    </div>
  );
}
