import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { CircleCheck, CircleDashed, Eye, RefreshCw } from "lucide-react";
import { longEnough, MAX_NOTE, MIN_NOTE, NotYours } from "./decide-kit.tsx";
import type { Integrity, IntegrityReason, Verdict } from "./hire-api.ts";
import { Area, Ask, Box, Btn, dayTime, Foot, None, Note, plural, Read, Tag, useAct, useHire, wordsOf, type TagTone } from "./hire-kit.tsx";
import { integrityTag } from "./hire-words.ts";

/**
 * One applicant's signs (docs/HIRE-V2.md §6, §10 S14, B34, B36): each with where it comes from, the checks that ran, and
 * a person's verdict. A sign is a reason to look. Nothing here says anyone cheated, and nothing here turns anyone down.
 *
 * `IntegrityPanel` is the applicant's Integrity tab; HireCase.tsx is the same as a page of its own.
 */

/** Where a sign comes from. The first two are certain of what they say; the others only point. */
export const SIGN_SOURCE: Readonly<Record<IntegrityReason["source"], readonly [string, string]>> = {
  record: ["On record", "Our own records show it. There may still be a fair reason."],
  person: ["A person said so", "Someone looked and said this."],
  pattern: ["A pattern", "Only a reason to look. There is often a fair one behind it."],
  ai: ["The AI's word", "Only a reason to look. The AI can be wrong."],
};
const CHECKS: Readonly<Record<string, string>> = {
  identity: "Identity photos taken, and not turned down",
  same_photo: "Identity photos not used by anyone else",
  face: "The same face in the photos",
  browser: "Stayed in the test's window",
  network: "Not the same computer as another applicant",
  typing: "The code was typed, not pasted",
  similar_code: "Code unlike other applicants'",
  viva: "Could explain their own work",
  duplicates: "One person, one application",
  resume: "Nothing hidden in the resume",
  ai_room: "Wrote their own answers in the AI interview",
  ai_interview: "Nothing odd in the AI interview",
  met: "An interviewer knew them from the test's photos",
};
const STATE = {
  passed: ["Checked", CircleCheck, "hd-y"],
  flagged: ["Look", Eye, "hd-w"],
  not_run: ["Did not run", CircleDashed, ""],
} as const;

const strength = (r: IntegrityReason): readonly [string, TagTone] => (r.confirmedBy !== undefined ? ["Confirmed", "bad"] : r.severity === "high" ? ["Strong", "bad"] : r.severity === "warn" ? ["Look", "warn"] : ["Weak", "plain"]);
export const countsOf = (i: Integrity): number => i.reasons.filter((r) => r.counts).length;

/** What the level means, in a sentence. */
function meaning(i: Integrity): string {
  if (i.verdict === "genuine") return "A person looked at the signs and found the applicant genuine. They can move on.";
  if (i.verdict === "not_genuine") return "A person looked and did not find the applicant genuine. That turns nobody down: moving them on, or stopping, is still yours to decide.";
  if (i.level === "clear") return "The checks that matter ran, and found nothing.";
  if (i.level === "not_checked") return "Not enough was checked to say. That is no fault of the applicant's.";
  return i.level === "high" ? "Look at the strong signs before you decide. Moving them on first needs a written reason." : "There is something to look at. It may have a fair reason.";
}

export function useIntegrity(applicationId: string) {
  const { api, can } = useHire();
  return useQuery({ queryKey: ["hire", "integrity", applicationId], queryFn: () => api.integrity(applicationId), enabled: can("hire:decide") });
}

export function IntegrityPanel({ applicationId }: { applicationId: string }) {
  const { can } = useHire();
  const query = useIntegrity(applicationId);
  if (!can("hire:decide")) return <NotYours>Only those who decide on applicants see their signs.</NotYours>;
  return (
    <Read query={query} what="Loading the signs">
      {(i) => <Signs applicationId={applicationId} i={i} />}
    </Read>
  );
}

function Signs({ applicationId, i }: { applicationId: string; i: Integrity }) {
  const { api } = useHire();
  const [confirming, setConfirming] = useState<IntegrityReason | null>(null);
  const again = useAct(() => api.refreshIntegrity(applicationId), { said: "Read again" });
  const [words, tone, icon] = integrityTag(i);
  const checks = Object.entries(i.coverage);
  return (
    <div className="hr-two">
      <div className="hr-stack hr-stack-l">
        <Note tone="info">
          <b>Signs are reasons to look, never a finding.</b> {meaning(i)}
        </Note>
        <Box
          title="Signs"
          sub={countsOf(i) === 0 ? "Nothing to look at" : `${plural(countsOf(i), "sign")}${i.verdict === null ? " to look at" : ", looked at"}`}
          right={
            <Tag tone={tone} icon={icon}>
              {words}
            </Tag>
          }
        >
          {i.reasons.length === 0 ? (
            <None>No signs.</None>
          ) : (
            <ul className="hr-lines">
              {i.reasons.map((r, n) => {
                const [from, why] = SIGN_SOURCE[r.source];
                const [say, how] = strength(r);
                return (
                  <li key={`${r.code}-${n}`} className="hd-sign">
                    <div className="hr-grow">
                      <b>{r.detail}</b>
                      <p>
                        {from}. {why}
                      </p>
                      {r.confirmedBy === undefined ? null : (
                        <p>
                          Confirmed by {r.confirmedBy}
                          {r.confirmedAt === undefined ? null : `, ${dayTime(r.confirmedAt)}`}
                          {r.note === undefined || r.note === "" ? "." : `: "${r.note}"`}
                        </p>
                      )}
                    </div>
                    <Tag tone={how}>{say}</Tag>
                    {r.confirmedBy === undefined && r.severity === "warn" ? (
                      <Btn small onClick={() => setConfirming(r)} aria-label={`Confirm: ${r.detail}`}>
                        Confirm
                      </Btn>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          )}
          <Foot>
            <span className="hr-grow hr-mut hr-sm">Read {dayTime(i.computedAt)}. The applicant is not shown any of this.</span>
            <Btn small icon={RefreshCw} busy={again.isPending} onClick={() => again.mutate(undefined)}>
              Read again
            </Btn>
          </Foot>
        </Box>
        {checks.length === 0 ? null : (
          <Box title="Checks" sub="One that did not run is no fault of the applicant's">
            <ul className="hd-checks">
              {checks.map(([check, state]) => {
                const [say, Icon, look] = STATE[state];
                return (
                  <li key={check} className={look}>
                    <Icon aria-hidden="true" />
                    <span className="hr-grow">{CHECKS[check] ?? check.replace(/_/g, " ")}</span>
                    <span className="hr-mut hr-sm">{say}</span>
                  </li>
                );
              })}
            </ul>
          </Box>
        )}
      </div>
      <div className="hr-stack hr-stack-l">
        <Decision key={i.reviewedAt ?? "none"} applicationId={applicationId} i={i} />
      </div>
      {confirming === null ? null : <Confirm applicationId={applicationId} sign={confirming} alike={i.reasons.filter((r) => r.code === confirming.code).length} onClose={() => setConfirming(null)} />}
    </div>
  );
}

function Decision({ applicationId, i }: { applicationId: string; i: Integrity }) {
  const { api } = useHire();
  const [changing, setChanging] = useState(false);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [note, setNote] = useState("");
  const save = useAct(() => api.reviewIntegrity(applicationId, verdict!, note.trim()), { said: "Saved. It is in the timeline.", quiet: true });
  if (i.verdict !== null && !changing) {
    return (
      <Box title="Decided">
        <div className="hr-pad hr-stack">
          <p>{i.verdict === "genuine" ? "Found genuine." : "Found not genuine."}</p>
          {i.note === null || i.note === "" ? null : <p className="hr-sub hd-quote">"{i.note}"</p>}
          <p className="hr-mut hr-sm">
            {i.reviewedBy ?? "Someone on your team"}
            {i.reviewedAt === null ? null : `, ${dayTime(i.reviewedAt)}`}. Kept in the record.
          </p>
          <div>
            <Btn small onClick={() => setChanging(true)}>
              Change
            </Btn>
          </div>
        </div>
      </Box>
    );
  }
  const ready = verdict !== null && longEnough(note);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (ready) save.mutate(undefined);
      }}
    >
      <Box title="What do you think?">
        <div className="hr-pad hr-stack">
          <fieldset className="hd-verdicts">
            <legend className="visually-hidden">Is the applicant genuine?</legend>
            {(
              [
                ["genuine", "Genuine", "There is a fair reason, or nothing is wrong"],
                ["not_genuine", "Not genuine", "The rules were broken"],
              ] as const
            ).map(([v, name, what]) => (
              <label key={v} className="hr-check">
                <input type="radio" name={`verdict-${applicationId}`} checked={verdict === v} onChange={() => setVerdict(v)} />
                <span>
                  <b>{name}</b>
                  <small>{what}</small>
                </span>
              </label>
            ))}
          </fieldset>
          <Area label="Why: what you saw" hint={`At least ${MIN_NOTE} characters. Your team reads it, the applicant does not.`} rows={3} maxLength={MAX_NOTE} value={note} onText={setNote} />
          {save.error === null ? null : <Note tone="bad">{wordsOf(save.error)}</Note>}
        </div>
        <Foot>
          <Btn type="submit" kind="main" disabled={!ready} busy={save.isPending}>
            Save
          </Btn>
          {changing ? <Btn onClick={() => setChanging(false)}>Keep it as it was</Btn> : null}
          <span className="hr-mut hr-sm">This does not reject anyone.</span>
        </Foot>
      </Box>
    </form>
  );
}

function Confirm({ applicationId, sign, alike, onClose }: { applicationId: string; sign: IntegrityReason; alike: number; onClose: () => void }) {
  const { api } = useHire();
  const [note, setNote] = useState("");
  const confirm = useAct(() => api.confirmSign(applicationId, sign.code, note.trim()), { said: "Confirmed", quiet: true, then: onClose });
  return (
    <Ask
      title="Confirm this sign?"
      onClose={onClose}
      onSubmit={() => longEnough(note) && confirm.mutate(undefined)}
      foot={
        <>
          <span className="hr-grow" />
          <Btn onClick={onClose}>Cancel</Btn>
          <Btn type="submit" kind="main" disabled={!longEnough(note)} busy={confirm.isPending}>
            Confirm
          </Btn>
        </>
      }
    >
      <p>
        <b>{sign.detail}</b>
      </p>
      <p className="hr-sub">
        Only if you looked and saw it yourself. It then counts as strong: moving the applicant on needs a written reason, unless someone finds them genuine. It cannot be taken back.
        {alike > 1 ? ` All ${alike} signs of this kind are confirmed together.` : null}
      </p>
      <Area label="What you saw" hint={`At least ${MIN_NOTE} characters.`} rows={3} maxLength={MAX_NOTE} value={note} onText={setNote} />
      {confirm.error === null ? null : <Note tone="bad">{wordsOf(confirm.error)}</Note>}
    </Ask>
  );
}
