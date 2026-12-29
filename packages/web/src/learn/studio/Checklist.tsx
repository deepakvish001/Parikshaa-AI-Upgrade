import { useState } from "react";
import type { WebCheck, WebRuns } from "@parikshaa/core/web";
import { useLearn } from "../context.tsx";
import { fill } from "../text.ts";
import type { Words } from "./Results.tsx";
import type { CheckResult } from "./run.ts";
import { SW } from "./words.ts";

/** What is worth trying by hand before Submit, whatever the problem: by what the project is. */
const TRY: Readonly<Record<"page" | "server" | "program", readonly (readonly [string, string])[]>> = {
  page: [
    ["keys", "Everything works with the keyboard alone: Tab, Enter, Space."],
    ["phone", "It fits a phone: nothing runs off the side at 375 px."],
    ["names", "Every field and button has a name you can read or hear."],
    ["words", "Very long words, no words and many rows do not break it."],
    ["console", "The console shows no errors."],
  ],
  server: [
    ["status", "Each answer has the status that says what happened."],
    ["bad", "A missing field or a wrong type is refused, and the answer says why."],
    ["none", "Something that is not there gives 404, not an empty 200."],
    ["alive", "An error in one request does not stop the server."],
    ["secret", "No password, token or stack trace leaves the server."],
  ],
  program: [
    ["none", "It says how to use it when an argument is missing."],
    ["bad", "A file that is not there gives a clear error, and an exit code that is not 0."],
    ["empty", "Empty input does not break it."],
    ["out", "Results go to the output, errors to the error output."],
  ],
};

const read = (key: string): readonly string[] => {
  try {
    const kept: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(kept) ? kept.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
};

/** The tab "Checklist": the shown checks, ticked by a Run that passes them, and what to try by hand. Ticks stay on this device. */
export function Checklist({ store, checks, results, runs, words }: { readonly store: string; readonly checks: readonly WebCheck[]; /** The last Run's, of the code as it stands; none once it has changed. */ readonly results: readonly (CheckResult | undefined)[]; readonly runs: WebRuns | undefined; readonly words: Words }) {
  const { t } = useLearn();
  const [ticked, setTicked] = useState(() => read(store));
  const tick = (id: string, on: boolean) => {
    const next = on ? [...ticked, id] : ticked.filter((x) => x !== id);
    setTicked(next);
    try {
      localStorage.setItem(store, JSON.stringify(next));
    } catch {
      // A private window: the ticks last this page.
    }
  };
  const must = checks.map((c, i) => ({ id: `c${i}`, text: words(c.title), passed: results[i]?.state === "passed", content: true }));
  const by = TRY[runs === "server" ? "server" : runs === "program" ? "program" : "page"].map(([id, text]) => ({ id, text, passed: false, content: false }));
  const all = [...must, ...by];
  const done = all.filter((x) => x.passed || ticked.includes(x.id)).length;
  const group = (name: string, items: typeof all) => (
    <fieldset className="sto-list">
      <legend>{name}</legend>
      {items.map((x) => (
        <label key={x.id}>
          <input type="checkbox" checked={x.passed || ticked.includes(x.id)} disabled={x.passed} onChange={(event) => tick(x.id, event.target.checked)} />
          <span {...(x.content ? { "data-content": true } : {})}>{x.text}</span>
        </label>
      ))}
    </fieldset>
  );
  return (
    <div className="sto-page">
      <p className="sto-sum" role="status">
        {fill(t(SW.doneOf), { n: done, m: all.length })}
      </p>
      <div className="sto-meter" aria-hidden="true">
        <span style={{ width: `${(100 * done) / all.length}%` }} />
      </div>
      <p className="ln-faint lw-small">{t(SW.checklistNote)}</p>
      {must.length === 0 ? null : group(t(runs === "server" || runs === "program" ? SW.requiredRuns : SW.required), must)}
      {group(t(SW.beforeSubmit), by)}
    </div>
  );
}
