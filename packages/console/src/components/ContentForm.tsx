import { useMemo, useState } from "react";
import { Seg } from "@parikshaa/brand/kit";
import type { ConsoleClient } from "../api.ts";
import type { ContentGateProblem } from "../learn-admin-api.ts";
import type { ContentRef } from "./Content.tsx";
import { FormContext, type FormState } from "./content-form/fields.tsx";
import { formKindOf } from "./content-form/kind.ts";
import { LessonForm } from "./content-form/LessonForm.tsx";
import { McqForm } from "./content-form/McqForm.tsx";
import { baseOf, LANG_NAME, normalPath, type Item, type Lang } from "./content-form/model.ts";
import { ProblemForm } from "./content-form/ProblemForm.tsx";
import "./ContentForm.css";

export interface ContentFormProps {
  readonly item: ContentRef | null;
  /**
   * The item as the editor holds it, parsed from its JSON. Absent, or not an object (JSON that does not parse yet):
   * the form draws nothing, and the editor keeps its JSON view.
   */
  readonly value?: unknown;
  /** The item after one change in the form: every field it does not show kept as it was. */
  readonly onChange?: (next: Item) => void;
  /** The language being written, when the editor has its own English / Hinglish switch; absent, the form shows one. */
  readonly lang?: Lang;
  /** The last check's or save's problems, shown at the fields they are about. */
  readonly problems?: readonly ContentGateProblem[];
  /** For suggestions of similar problems (the content list). */
  readonly client?: ConsoleClient;
}

/**
 * The editor's form view (TP1 L7; NEXT-UI P29b-lite): a DSA or SQL problem's extras, a whole lesson, an MCQ, in English
 * and Hinglish, without JSON. It edits the item the editor holds (ContentEditor.tsx: one item, two views), so saving
 * is the editor's draft save with its version check and gates. Loaded by ContentEditor only when it is opened; the
 * editor asks `formKindOf` (content-form/kind.ts, outside this chunk) whether an item has a form.
 */
export function ContentForm({ item, value, onChange, lang, problems = [], client }: ContentFormProps) {
  const [chosen, setChosen] = useState<Lang | null>(null);
  const byPath = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const p of problems) if (p.path !== null) map.set(normalPath(p.path), [...(map.get(normalPath(p.path)) ?? []), p.message]);
    return map;
  }, [problems]);
  if (value === null || typeof value !== "object" || Array.isArray(value) || onChange === undefined) return null;
  const kind = formKindOf(value);
  if (kind === null) return <p className="notice">This kind of item has no form yet: edit its JSON.</p>;
  const base = baseOf(value as Item);
  const editing = lang ?? chosen ?? base;
  const state: FormState = { item: value as Item, lang: editing, base, set: onChange, problems: byPath };
  return (
    <div className="content-form" role="group" aria-label={`Form: ${item?.slug ?? "new item"}`}>
      {lang === undefined ? (
        <Seg
          label="Language being written"
          value={editing}
          onChange={setChosen}
          items={(["en", "hi-Latn"] as const).map((id) => ({ id, label: id === base ? `${LANG_NAME[id]} (original)` : LANG_NAME[id] }))}
        />
      ) : null}
      {editing === base ? null : (
        <p className="notice">
          Writing the {LANG_NAME[editing]} words. Each field shows the {LANG_NAME[base]} under it. Lists, links and right answers follow the {LANG_NAME[base]} item: add, move or remove entries there.
        </p>
      )}
      <FormContext.Provider value={state}>{kind === "problem" ? <ProblemForm client={client} /> : kind === "lesson" ? <LessonForm /> : <McqForm />}</FormContext.Provider>
    </div>
  );
}
