import { useId, useState, type ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BadgeMark, ENGAGE_ARTS, type EngageArt, type EngageTone } from "@parikshaa/brand/engage";
import type { EngageTranslations } from "@parikshaa/core/browser";
import { isStale, problemsOf } from "../learn-badges-api.ts";
import type { Allowed } from "./content-kit.tsx";
import { SkeletonRows } from "./kit.tsx";
import type { PracticeCan } from "./Practice.tsx";
import "@parikshaa/brand/engage.css";
import "./learn-badges.css";

/** What lane A's console pages share: reading states, the save with its refusals, the words in two languages, the drawings. */

/** Badges, milestones and corrections (`engage:manage`): the owner's, with the same two-step sign-in as sending rewards. */
export const engageOf = (can: PracticeCan): Allowed => (can.manage ? (can.desk?.fulfil ?? "no") : "no");

/** Reading, failed with a way to try again, or the page. */
export function Read<T>({ query, label, children }: { readonly query: { readonly data: T | undefined; readonly isError: boolean; readonly isFetching: boolean; readonly refetch: () => unknown }; readonly label: string; readonly children: (data: T) => ReactNode }) {
  if (query.data !== undefined) return <>{children(query.data)}</>;
  if (!query.isError) return <SkeletonRows rows={4} columns={4} label={`Loading ${label}…`} />;
  return (
    <div className="la-stack">
      <p className="error" role="alert">
        The {label} could not be read.
      </p>
      <button type="button" className="secondary la-fit" disabled={query.isFetching} onClick={() => void query.refetch()}>
        Try again
      </button>
    </div>
  );
}

const STALE = "Someone else saved this since you opened it. Close this and open it again to see their version.";

/** A write that reads everything of lane A's again, and says in words why it was refused. */
export function useSave<V, R = unknown>(run: (value: V) => Promise<R>, onDone: (result: R) => void) {
  const queryClient = useQueryClient();
  const save = useMutation({
    mutationFn: run,
    onSuccess: async (result) => {
      await queryClient.invalidateQueries({ queryKey: ["engage"] });
      onDone(result);
    },
  });
  const problems = !save.isError ? [] : isStale(save.error) ? [STALE] : problemsOf(save.error, "It was not saved. Check your connection and try again.");
  return { save, problems };
}

export const Problems = ({ of }: { readonly of: readonly string[] }) =>
  of.length === 0 ? null : (
    <ul className="error la-problems" role="alert">
      {of.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
  );

export const wholeOf = (value: string): number => (value.trim() === "" ? Number.NaN : Number(value));

export function NumberField({ label, value, min, max, onChange, hint, disabled = false }: { readonly label: string; readonly value: number; readonly min: number; readonly max: number; readonly onChange: (value: number) => void; readonly hint?: string; readonly disabled?: boolean }) {
  const id = useId();
  return (
    <label>
      {label}
      <input type="number" inputMode="numeric" min={min} max={max} value={Number.isNaN(value) ? "" : value} disabled={disabled} onChange={(e) => onChange(wholeOf(e.target.value))} aria-describedby={hint === undefined ? undefined : id} />
      {hint === undefined ? null : <small id={id}>{hint}</small>}
    </label>
  );
}

export interface Words {
  readonly title: string;
  readonly line: string;
  readonly translations: EngageTranslations;
}

/** A title and a line in English and, if there is one, in Hinglish: both of it or neither. */
export function WordsFields({ value, onChange, lineLabel = "Line", titleMax = 60, lineMax = 200 }: { readonly value: Words; readonly onChange: (next: Words) => void; readonly lineLabel?: string; readonly titleMax?: number; readonly lineMax?: number }) {
  const hg = value.translations["hi-Latn"] ?? { title: "", line: "" };
  const setHg = (next: { title: string; line: string }) => onChange({ ...value, translations: next.title === "" && next.line === "" ? {} : { "hi-Latn": next } });
  return (
    <>
      <div className="la-pair">
        <label>
          Title
          <input value={value.title} maxLength={titleMax} onChange={(e) => onChange({ ...value, title: e.target.value })} required />
        </label>
        <label>
          {lineLabel}
          <input value={value.line} maxLength={lineMax} onChange={(e) => onChange({ ...value, line: e.target.value })} />
        </label>
      </div>
      <div className="la-pair">
        <label>
          Title in Hinglish
          <input lang="en-IN" value={hg.title} maxLength={titleMax} onChange={(e) => setHg({ ...hg, title: e.target.value })} />
        </label>
        <label>
          {lineLabel} in Hinglish
          <input lang="en-IN" value={hg.line} maxLength={lineMax} onChange={(e) => setHg({ ...hg, line: e.target.value })} />
        </label>
      </div>
      {value.translations["hi-Latn"] === undefined ? <p className="notice">Hinglish missing: learners who read in Hinglish see the English.</p> : null}
    </>
  );
}
/** As the server takes them: without spaces at the ends. */
export const trimmed = <T extends Words>(w: T): T => {
  const hg = w.translations["hi-Latn"];
  return { ...w, title: w.title.trim(), line: w.line.trim(), translations: hg === undefined ? {} : { "hi-Latn": { title: hg.title.trim(), line: hg.line.trim() } } };
};

const ART_NAMES: Partial<Record<EngageArt, string>> = { snow: "snowflake", tick: "check mark" };

/** One of our own drawings, by name. */
export function ArtPicker({ value, tone = "pen", onChange }: { readonly value: EngageArt; readonly tone?: EngageTone; readonly onChange: (art: EngageArt) => void }) {
  const name = useId();
  return (
    <fieldset className="la-arts">
      <legend>Drawing</legend>
      {ENGAGE_ARTS.map((art) => (
        <label key={art} className={art === value ? "la-chosen" : undefined}>
          <input type="radio" className="visually-hidden" name={name} checked={art === value} onChange={() => onChange(art)} />
          <BadgeMark art={art} tone={tone} earned size={40} />
          <span className="visually-hidden">{ART_NAMES[art] ?? art}</span>
        </label>
      ))}
    </fieldset>
  );
}

/** A step with a reason the learner is shown. */
export function ReasonForm({ title, note, action, busy, problems, onCancel, onSubmit, children }: { readonly title: string; readonly note?: string; readonly action: string; readonly busy: boolean; readonly problems: readonly string[]; readonly onCancel: () => void; readonly onSubmit: (reason: string) => void; readonly children?: ReactNode }) {
  const [reason, setReason] = useState("");
  const short = reason.trim().length < 10;
  return (
    <form
      className="la-stack la-ask"
      aria-label={title}
      onSubmit={(e) => {
        e.preventDefault();
        if (!short) onSubmit(reason.trim());
      }}
    >
      <strong>{title}</strong>
      {note === undefined ? null : <p className="notice">{note}</p>}
      {children}
      <label>
        Reason, shown to the learner
        <textarea rows={2} maxLength={300} value={reason} onChange={(e) => setReason(e.target.value)} />
        <small>At least 10 characters. It is kept in the audit log.</small>
      </label>
      <Problems of={problems} />
      <div className="row">
        <button type="submit" disabled={short || busy}>
          {action}
        </button>
        <button type="button" className="secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
