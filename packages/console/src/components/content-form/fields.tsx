import { createContext, useContext, useId, type ReactNode } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { changeList, getIn, LANG_NAME, pathKey, readText, textPath, textProblem, writePlain, writeText, type Item, type Lang, type ListChange, type Path } from "./model.ts";

/**
 * The form view's fields (TP1 L7). Each reads and writes one path of the item through the form's context: a text in
 * the language being edited, or a field that is the same in every language (only changed in the item's own language,
 * shown switched off in the other so the writer still sees it).
 */

export interface FormState {
  readonly item: Item;
  /** The language being edited. */
  readonly lang: Lang;
  /** The item's own language. */
  readonly base: Lang;
  readonly set: (next: Item) => void;
  /** The last check's problems, by path (`hints[1]`). */
  readonly problems: ReadonlyMap<string, readonly string[]>;
}

export const FormContext = createContext<FormState | null>(null);
export const useForm = (): FormState => useContext(FormContext)!;

/** Under a field: what is wrong (the form's own check, then the last check's), else its help. */
function Note({ id, problem, help }: { readonly id: string; readonly problem: string | null; readonly help?: ReactNode }) {
  if (problem !== null) {
    return (
      <span className="cf-problem" id={id}>
        {problem}
      </span>
    );
  }
  return help === undefined ? null : (
    <span className="cf-help" id={id}>
      {help}
    </span>
  );
}

export interface TextRule {
  readonly min?: number;
  readonly max?: number;
  readonly https?: boolean;
  /** The item must have it (in its own language; a translation may leave a text out). */
  readonly required?: boolean;
  /** Removed from the item when emptied (an optional field), rather than kept empty for the gates to name. */
  readonly optional?: boolean;
}

/** A learner-visible text in the language being edited. Writing the other language shows the item's own words under it. */
export function TextField({ label, path, rows = 1, help, ...rule }: { readonly label: string; readonly path: Path; readonly rows?: number; readonly help?: ReactNode } & TextRule) {
  const { item, lang, base, set, problems } = useForm();
  const id = useId();
  const value = readText(item, lang, path);
  const own = lang === base;
  const problem = textProblem(value, own ? rule : { ...rule, required: false }) ?? problems.get(pathKey(textPath(item, lang, path)))?.[0] ?? null;
  const original = own ? "" : readText(item, base, path);
  const common = {
    id: `${id}-f`,
    value,
    lang,
    "aria-invalid": problem === null ? undefined : true,
    "aria-describedby": problem === null && help === undefined ? undefined : `${id}-n`,
    onChange: (event: { target: { value: string } }) => set(writeText(item, lang, path, event.target.value, rule.optional === true)),
  };
  return (
    <div className="cf-field">
      <label htmlFor={`${id}-f`}>{label}</label>
      {rows > 1 ? <textarea rows={rows} {...common} /> : <input type={rule.https === true ? "url" : "text"} {...common} />}
      {original === "" ? null : (
        <span className="cf-original">
          {LANG_NAME[base]}: <span lang={base}>{original}</span>
        </span>
      )}
      <Note id={`${id}-n`} problem={problem} help={help} />
    </div>
  );
}

/** A field the same in every language: a string, a number or one of a few choices. */
export function PlainField({
  label,
  path,
  choices,
  number,
  rows = 1,
  help,
}: {
  readonly label: string;
  readonly path: Path;
  readonly choices?: readonly (readonly [string, string])[];
  readonly number?: { readonly min: number; readonly max: number };
  readonly rows?: number;
  readonly help?: ReactNode;
}) {
  const { item, lang, base, set, problems } = useForm();
  const id = useId();
  const raw = getIn(item, path);
  const value = raw === undefined || raw === null ? "" : String(raw);
  const outOfRange = number !== undefined && value !== "" && (Number(value) < number.min || Number(value) > number.max) ? `From ${number.min} to ${number.max}.` : null;
  const problem = outOfRange ?? problems.get(pathKey(path))?.[0] ?? null;
  const write = (next: string) => set(writePlain(item, path, number === undefined ? next : next === "" ? undefined : Number(next)));
  const common = {
    id: `${id}-f`,
    disabled: lang !== base,
    "aria-invalid": problem === null ? undefined : true,
    "aria-describedby": problem === null && help === undefined ? undefined : `${id}-n`,
  };
  return (
    <div className="cf-field">
      <label htmlFor={`${id}-f`}>{label}</label>
      {choices !== undefined ? (
        <select {...common} value={value} onChange={(e) => write(e.target.value)}>
          {choices.some(([v]) => v === value) ? null : <option value="">Choose…</option>}
          {choices.map(([v, name]) => (
            <option key={v} value={v}>
              {name}
            </option>
          ))}
        </select>
      ) : rows > 1 ? (
        <textarea {...common} className="mono" rows={rows} value={value} onChange={(e) => write(e.target.value)} />
      ) : (
        <input {...common} type={number === undefined ? "text" : "number"} min={number?.min} max={number?.max} value={value} onChange={(e) => write(e.target.value)} />
      )}
      <Note id={`${id}-n`} problem={problem} help={help} />
    </div>
  );
}

/**
 * A list of entries (hints, doubts, sections…). In the item's own language entries are added, moved and removed, and
 * a translation follows by position; writing the other language edits the entries' words only.
 */
export function ListField({
  label,
  noun,
  path,
  min = 0,
  max,
  optional = false,
  make,
  after,
  children,
}: {
  readonly label: string;
  /** One entry's name: "hint", "doubt". */
  readonly noun: string;
  readonly path: Path;
  readonly min?: number;
  readonly max: number;
  readonly optional?: boolean;
  /** A new entry, empty; absent: entries are added elsewhere (similar problems, by slug). */
  readonly make?: (() => unknown) | undefined;
  /** Further changes a list change needs (an MCQ's right option follows its option). */
  readonly after?: (item: Item, change: ListChange) => Item;
  readonly children: (path: Path, index: number) => ReactNode;
}) {
  const { item, lang, base, set, problems } = useForm();
  const id = useId();
  const raw = getIn(item, path);
  const list = Array.isArray(raw) ? raw : [];
  const own = lang === base;
  const change = (c: ListChange) => {
    const next = changeList(item, path, c, optional);
    set(after === undefined ? next : after(next, c));
    // Focus goes with the entry that moved, or to the entry now in the removed one's place (else the Add button).
    const last = list.length - ("remove" in c ? 2 : 1);
    const to = "move" in c ? c.to : "remove" in c ? Math.min(c.remove, last) : -1;
    const button = "move" in c ? (c.to < c.move ? (to === 0 ? "d" : "u") : to === last ? "u" : "d") : "r";
    if (!("add" in c)) {
      requestAnimationFrame(() =>
        [document.getElementById(`${id}-${button}${to}`), document.getElementById(`${id}-add`)].find((el): el is HTMLButtonElement => el instanceof HTMLButtonElement && !el.disabled)?.focus(),
      );
    }
  };
  const count = list.length < min && !(optional && list.length === 0) ? `Needs at least ${min}.` : null;
  const problem = count ?? problems.get(pathKey(path))?.[0] ?? null;
  const Noun = noun.charAt(0).toUpperCase() + noun.slice(1);
  return (
    <fieldset className="cf-list" aria-describedby={problem === null ? undefined : `${id}-n`}>
      <legend>
        {label} <span className="cf-count">{max === 1 ? null : `${list.length} of at most ${max}`}</span>
      </legend>
      {list.length === 0 ? null : (
        <ol className="cf-entries">
          {list.map((_, i) => (
            <li key={i} className="cf-entry">
              <div className="cf-entry-head">
                <strong>
                  {Noun} {i + 1}
                </strong>
                {own ? (
                  <span className="cf-entry-tools">
                    <button type="button" id={`${id}-u${i}`} className="quiet icon" aria-label={`Move ${noun} ${i + 1} up`} disabled={i === 0} onClick={() => change({ move: i, to: i - 1 })}>
                      <ArrowUp aria-hidden="true" />
                    </button>
                    <button type="button" id={`${id}-d${i}`} className="quiet icon" aria-label={`Move ${noun} ${i + 1} down`} disabled={i === list.length - 1} onClick={() => change({ move: i, to: i + 1 })}>
                      <ArrowDown aria-hidden="true" />
                    </button>
                    <button type="button" id={`${id}-r${i}`} className="quiet icon danger-quiet" aria-label={`Remove ${noun} ${i + 1}`} disabled={list.length <= min && !optional} onClick={() => change({ remove: i })}>
                      <Trash2 aria-hidden="true" />
                    </button>
                  </span>
                ) : null}
              </div>
              {children([...path, i], i)}
            </li>
          ))}
        </ol>
      )}
      <Note id={`${id}-n`} problem={problem} />
      {own && make !== undefined ? (
        <button type="button" id={`${id}-add`} className="secondary" disabled={list.length >= max} onClick={() => change({ add: make() })}>
          <Plus aria-hidden="true" className="inline-icon" /> Add {list.length === 0 ? "a" : "another"} {noun}
        </button>
      ) : null}
    </fieldset>
  );
}

/** An MCQ's right option follows its option when options move or go (an option removed before it moves it up one). */
export const followCorrect =
  (correctPath: Path) =>
  (item: Item, change: ListChange): Item => {
    const correct = getIn(item, correctPath);
    if (typeof correct !== "number" || "add" in change) return item;
    let next = correct;
    if ("remove" in change) next = change.remove === correct ? 0 : change.remove < correct ? correct - 1 : correct;
    else if (change.move === correct) next = change.to;
    else if (change.move < correct && change.to >= correct) next = correct - 1;
    else if (change.move > correct && change.to <= correct) next = correct + 1;
    return writePlain(item, correctPath, next);
  };

/**
 * An inline multiple-choice question (CONTENT-FORMAT `mcq_inline`): its question, options with the right one marked,
 * and why. `fixed` options (a problem's predict question has exactly four) cannot be added or removed.
 */
export function McqFields({ path, options, stemLabel = "Question" }: { readonly path: Path; readonly options: { readonly min: number; readonly max: number }; readonly stemLabel?: string }) {
  const { item, lang, base, set } = useForm();
  const correct = getIn(item, [...path, "correct"]);
  const name = useId();
  const texts = (Array.isArray(getIn(item, [...path, "options"])) ? (getIn(item, [...path, "options"]) as unknown[]) : []).map((_, i) => readText(item, lang, [...path, "options", i]).trim());
  const same = texts.some((t, i) => t !== "" && texts.indexOf(t) !== i);
  return (
    <>
      <TextField label={stemLabel} path={[...path, "stem"]} rows={3} required />
      <ListField label="Options" noun="option" path={[...path, "options"]} min={options.min} max={options.max} make={options.min === options.max ? undefined : () => ""} after={followCorrect([...path, "correct"])}>
        {(at, i) => (
          <>
            <TextField label={`Option ${i + 1}`} path={at} required />
            <label className="check">
              <input
                type="radio"
                name={name}
                aria-label={`Right answer: option ${i + 1}`}
                checked={correct === i}
                disabled={lang !== base}
                onChange={() => set(writePlain(item, [...path, "correct"], i))}
              />{" "}
              Right answer
            </label>
          </>
        )}
      </ListField>
      {same ? <p className="cf-problem">Two options say the same thing: make each one different.</p> : null}
      <TextField label="Why (shown after the answer)" path={[...path, "explanation"]} rows={3} required />
    </>
  );
}
