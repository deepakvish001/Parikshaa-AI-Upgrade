import type { ReactNode } from "react";
import type { Recommendation } from "../api.ts";
import { Bar, count, None, To, useHire } from "./hire-kit.tsx";
import "./decide.css";

/** What the deciding screens share (lane L2): compare, reports, integrity, interviews, offers, settings. */

/** What the server asks of a reason or a note (`MIN_REASON`, `MAX_TEXT` in the API's hire-pipeline.ts). */
export const MIN_NOTE = 10;
export const MAX_NOTE = 2000;
export const longEnough = (note: string): boolean => note.trim().length >= MIN_NOTE;

export const Nums = ({ of }: { of: readonly (readonly [ReactNode, string] | false)[] }) => (
  <dl className="hr-box hd-nums">
    {of
      .filter((n) => n !== false)
      .map(([n, what]) => (
        <div key={what}>
          <dt>{what}</dt>
          <dd className="num">{n}</dd>
        </div>
      ))}
  </dl>
);

export interface BarLine {
  readonly key: string;
  readonly name: string;
  readonly n: number;
  readonly beside?: string | undefined;
}
/** Lines with a bar each, longest possible `of`. */
export const Bars = ({ lines, of }: { lines: readonly BarLine[]; of: number }) => (
  <ul className="hd-bars">
    {lines.map((l) => (
      <li key={l.key}>
        <span>{l.name}</span>
        <Bar value={l.n} of={of} />
        <b className="num">{count(l.n)}</b>
        <em className="num hr-mut">{l.beside}</em>
      </li>
    ))}
  </ul>
);

/** An applicant's name, as a link once their page is there. */
export function Applicant({ jobId, id, name }: { jobId: string; id: string; name: string }) {
  const { has } = useHire();
  return has("applicant") ? (
    <To to={{ page: "applicant", jobId, applicationId: id }} className="hr-name">
      {name}
    </To>
  ) : (
    <b>{name}</b>
  );
}

/** For whoever may see Hiring but not this page of it. */
export const NotYours = ({ children }: { children: ReactNode }) => (
  <section className="hr-box">
    <None>{children}</None>
  </section>
);

export const RECOMMENDED: Readonly<Record<Recommendation, string>> = { strong_yes: "Strong yes", yes: "Yes", no: "No", strong_no: "Strong no" };
/** One of a few, as buttons under their question. `says`: what each is called aloud, where its own word is only a number. */
export function Choose<T extends string | number>({ label, hint, options, value, onPick, says }: { label: string; hint?: string; options: readonly (readonly [T, string])[]; value: T | undefined; onPick: (value: T) => void; says?: (value: T) => string }) {
  return (
    <fieldset className="hd-choose">
      <legend>{label}</legend>
      <div className="hr-pills">
        {options.map(([v, text]) => (
          <button key={v} type="button" className="hr-pill" aria-pressed={value === v} aria-label={says === undefined ? undefined : `${label}: ${says(v)}`} onClick={() => onPick(v)}>
            {text}
          </button>
        ))}
      </div>
      {hint === undefined ? null : <p className="hr-hint">{hint}</p>}
    </fieldset>
  );
}
