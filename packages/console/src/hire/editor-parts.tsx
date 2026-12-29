import { useId, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { Btn, Field } from "./hire-kit.tsx";

/** The job editor's small fields: a number that may be empty, and a list written one at a time. */

/** `empty`: what an empty field stands for, when it cannot be nothing. */
export function Num({ label, value, onNum, hint, whole = true, placeholder, empty = null }: { label: string; value: number | null; onNum: (n: number | null) => void; hint?: ReactNode; whole?: boolean; placeholder?: string; empty?: number | null }) {
  const [text, setText] = useState(value === null ? "" : String(value));
  const fits = whole ? /^\d+$/ : /^\d+(\.\d+)?$/;
  const bad = text.trim() !== "" && !fits.test(text.trim());
  // The value changed from outside (a description was read): what is typed follows it.
  const typed = text.trim() === "" ? empty : Number(text);
  if (!bad && typed !== value) setText(value === null ? "" : String(value));
  return (
    <Field
      label={label}
      inputMode={whole ? "numeric" : "decimal"}
      value={text}
      aria-invalid={bad || undefined}
      hint={bad ? "Write a number." : hint}
      {...(placeholder === undefined && empty === null ? {} : { placeholder: placeholder ?? String(empty) })}
      onText={(t) => {
        setText(t);
        if (t.trim() === "") onNum(empty);
        else if (fits.test(t.trim())) onNum(Number(t));
      }}
    />
  );
}

/** Words added one by one, each with a way to take it off: Enter or a comma adds. */
export function Words({ label, hint, words, onWords, most = 30, longest = 40 }: { label: string; hint?: string; words: readonly string[]; onWords: (words: readonly string[]) => void; most?: number; longest?: number }) {
  const id = useId();
  const [text, setText] = useState("");
  const add = (given: string) => {
    const fresh = given.split(",").map((w) => w.trim().slice(0, longest)).filter((w, i, all) => w !== "" && all.indexOf(w) === i && !words.some((had) => had.toLowerCase() === w.toLowerCase()));
    if (fresh.length > 0) onWords([...words, ...fresh].slice(0, most));
    setText("");
  };
  return (
    <div className="hr-field">
      <label htmlFor={id}>{label}</label>
      {words.length === 0 ? null : (
        <ul className="hr-pills" aria-label={label}>
          {words.map((w) => (
            <li key={w}>
              <button type="button" className="hr-pill" aria-label={`Remove ${w}`} onClick={() => onWords(words.filter((x) => x !== w))}>
                {w}
                <X aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="hr-row">
        <input
          id={id}
          value={text}
          autoComplete="off"
          aria-describedby={hint === undefined ? undefined : `${id}-hint`}
          onChange={(e) => (e.target.value.includes(",") ? add(e.target.value) : setText(e.target.value))}
          onBlur={() => text.trim() !== "" && add(text)}
          onKeyDown={(e) => {
            if (e.key !== "Enter") return;
            e.preventDefault();
            add(text);
          }}
        />
        <Btn disabled={text.trim() === ""} onClick={() => add(text)}>
          Add
        </Btn>
      </div>
      {hint === undefined ? null : (
        <p id={`${id}-hint`} className="hr-hint">
          {hint}
        </p>
      )}
    </div>
  );
}
