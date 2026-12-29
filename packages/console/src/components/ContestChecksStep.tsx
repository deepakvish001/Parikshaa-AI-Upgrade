import { useQuery } from "@tanstack/react-query";
import type { ContestApi, ContestChecks, StaffProblem } from "../contest-api.ts";
import { plural } from "./ContestKit.tsx";

/**
 * The contest's own checks in the wizard (docs/learn/PROOF-BUILD.md, P3): a switch each, off unless turned on, offered
 * while Learn settings has them on for the site (a contest that has one keeps showing it). Each says what the candidate
 * meets and what staff get of it; none decides anything by itself.
 */

export const NO_CHECKS: ContestChecks = { order: false, watermark: false, hiddenNumbers: false, codeQuestions: false };

/** Each check, as the wizard and the contest's page name it. */
export const CHECK_WORDS: Readonly<Record<keyof ContestChecks, { readonly name: string; readonly what: string }>> = {
  order: { name: "An order of their own", what: "Each candidate sees the problems, and each problem's examples, in a different order. Letters, points, judging and the board are the same for everyone." },
  watermark: { name: "A faint code on the page", what: "Each candidate's page carries a code of their own, too light to get in the way of reading. From a photo of the page, a reviewer finds whose it was." },
  hiddenNumbers: { name: "Different hidden tests", what: "Where a problem has a test generator, candidates are judged on different hidden tests of the same number, kind and size. They are made and checked before the lobby opens; any other problem keeps one set for everyone." },
  codeQuestions: { name: "Two questions on their own code", what: "Once they finish, each candidate answers two short questions about code of theirs that was accepted. A reviewer reads the answers; no score changes." },
};

const STATE_WORDS = { waiting: "waiting", making: "being made", ready: "ready", none: "one set for everyone" } as const;

export function ChecksStep({ api, checks, problems, onChange }: { api: ContestApi; checks: ContestChecks; problems: readonly StaffProblem[]; onChange: (next: ContestChecks) => void }) {
  const allowed = useQuery({ queryKey: ["contest-checks-allowed"], queryFn: () => api.checksAllowed(), staleTime: 60_000, retry: false });
  const some = Object.values(checks).some(Boolean);
  if (allowed.data?.on !== true && !some) return null;
  const may = (id: keyof ContestChecks) => checks[id] || (allowed.data?.on === true && (id !== "codeQuestions" || allowed.data.codeQuestions));
  const made = checks.hiddenNumbers ? problems.filter((p) => p.ownTests != null) : [];
  return (
    <fieldset className="field" aria-describedby="ct-own-note">
      <legend>Checks of this contest&apos;s own</legend>
      <p id="ct-own-note" className="notice small">
        They make copying harder and give a reviewer more to go by. None of them changes a score or decides anything about a candidate. The rules tell candidates of each one.
      </p>
      {(Object.keys(CHECK_WORDS) as (keyof ContestChecks)[]).map((id) => (
        <div key={id} className="ct-toggle">
          <label className="inline" htmlFor={`ct-own-${id}`}>
            <input id={`ct-own-${id}`} type="checkbox" checked={checks[id]} disabled={!may(id)} aria-describedby={`ct-own-${id}-note`} onChange={(e) => onChange({ ...checks, [id]: e.target.checked })} /> {CHECK_WORDS[id].name}
          </label>
          <p id={`ct-own-${id}-note`} className="notice small">
            {CHECK_WORDS[id].what}
            {id === "codeQuestions" && allowed.data?.codeQuestions === false ? " This server cannot ask them yet." : ""}
          </p>
          {id === "hiddenNumbers" && made.length > 0 ? (
            <ul className="ct-list-plain" aria-label="Hidden tests by problem">
              {made.map((p) => (
                <li key={p.letter} className="notice small">
                  {p.letter}: {STATE_WORDS[p.ownTests!.state]}
                  {p.ownTests!.sets > 0 ? `, ${plural(p.ownTests!.sets, "more set")} beside the problem's own` : ""}
                  {p.ownTests!.reason === null ? "" : `. ${p.ownTests!.reason}.`}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ))}
    </fieldset>
  );
}
