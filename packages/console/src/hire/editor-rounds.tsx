import { lazy, Suspense, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowDown, ArrowUp, Plus, Settings2, WandSparkles, X } from "lucide-react";
import { createPortal } from "../components/kit.tsx";
import type { RoundKind } from "./hire-api.ts";
import { addRound, HAS_MARKS, isFixed, moveRound, newRound, roundLine, WATCHING, watchingOf, WEIGHTS, weightOf, type DraftRound } from "./job-draft.ts";
import { Num, Words } from "./editor-parts.tsx";
import { Btn, Check, Field, IconBtn, Note, Pick, Tile, useHire, wordsOf } from "./hire-kit.tsx";
import { ROUND_LOOK, within } from "./hire-words.ts";

/** The rounds of a job in their order: each with its AI rule beside it, and the rest of its settings a press away. */

const JobTestDrawer = lazy(() => import("../components/JobTest.tsx").then((m) => ({ default: m.JobTestDrawer })));
const AI_RULES = [
  ["off", "Off"],
  ["limited", "Limited"],
  ["allowed", "Allowed"],
] as const;
const WITH_AI: readonly RoundKind[] = ["assessment", "ai_interview", "interview", "final_check"];
const ADDABLE: readonly RoundKind[] = ["screen", "assessment", "ai_interview", "interview", "final_check", "review"];

export function RoundsEditor({ rounds, onRounds }: { rounds: readonly DraftRound[]; onRounds: (rounds: readonly DraftRound[]) => void }) {
  const { client } = useHire();
  const [open, setOpen] = useState<string | null>(null);
  const exams = useQuery({ queryKey: ["exams"], queryFn: () => client.listExams() });
  const nameOf = (id: unknown) => exams.data?.find((e) => e.id === id)?.title;
  const change = (key: string, patch: Partial<DraftRound>) => onRounds(rounds.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  const total = rounds.reduce((n, r) => n + weightOf(r), 0);
  const move = (from: number, by: -1 | 1) => onRounds(moveRound(rounds, from, by));
  return (
    <>
      <ol className="hr-rounds">
        {rounds.map((r, i) => {
          const look = ROUND_LOOK[r.kind];
          const rule = AI_RULES.find(([v]) => v === r.config["aiRule"])?.[0];
          const fixed = isFixed(r);
          const shown = open === r.key;
          const weight = weightOf(r);
          return (
            <li key={r.key}>
              <div className="hr-round">
                <span className="num hr-mut">{i + 1}</span>
                <Tile small icon={look.icon} tone={look.tone} />
                <div className="hr-grow">
                  <b>{r.title.trim() === "" ? look.name : r.title}</b>
                  <p>
                    {roundLine(r, nameOf(r.config["examId"]))}
                    {weight === 0 ? "" : `. Counts ${Math.round((100 * weight) / total)}%`}
                  </p>
                </div>
                {WITH_AI.includes(r.kind) ? (
                  <Pick label="AI help" className="hr-rule" value={rule ?? ""} aria-label={`AI help in ${r.title}`} options={rule === undefined ? [["", "Not said"], ...AI_RULES] : AI_RULES} onPick={(v) => change(r.key, { config: { ...r.config, aiRule: v } })} />
                ) : null}
                {r.kind === "assessment" ? (
                  <Pick
                    label="Watching"
                    className="hr-rule hr-watching"
                    aria-label={`Watching in ${r.title}`}
                    value={watchingOf(r)[0]}
                    options={WATCHING.map(([level, name]) => [level, name] as const)}
                    onPick={(level) => {
                      const { proctoring: _gone, ...rest } = r.config;
                      change(r.key, { config: level === "" ? rest : { ...rest, proctoring: level } });
                    }}
                  />
                ) : null}
                <span className="hr-round-tools">
                  {r.kind === "offer" ? null : <IconBtn label={`Settings of ${r.title}`} icon={Settings2} aria-expanded={shown} onClick={() => setOpen(shown ? null : r.key)} />}
                  {fixed ? null : (
                    <>
                      <IconBtn label={`Move ${r.title} up`} icon={ArrowUp} disabled={i === 0 || isFixed(rounds[i - 1]!)} onClick={() => move(i, -1)} />
                      <IconBtn label={`Move ${r.title} down`} icon={ArrowDown} disabled={i === rounds.length - 1 || isFixed(rounds[i + 1]!)} onClick={() => move(i, 1)} />
                    </>
                  )}
                  {r.kind === "offer" ? null : <IconBtn label={`Remove ${r.title}`} icon={X} onClick={() => onRounds(rounds.filter((x) => x.key !== r.key))} />}
                </span>
              </div>
              {typeof r.config["examId"] === "string" && r.kind === "assessment" ? <SafeBrowserNote examId={r.config["examId"]} watched={watchingOf(r)[0] !== ""} /> : null}
              {shown ? (
                <div className="hr-round-more" role="group" aria-label={`Settings of ${r.title}`}>
                  <RoundSettings round={r} exams={exams.data?.filter((e) => e.archivedAt == null)} examsError={exams.error} onChange={(patch) => change(r.key, patch)} />
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
      <div className="hr-pad hr-pills hr-line-top">
        {ADDABLE.filter((k) => k !== "screen" || !rounds.some((r) => r.kind === "screen")).map((k) => (
          <Btn
            key={k}
            small
            icon={Plus}
            disabled={rounds.length >= 10}
            onClick={() => {
              const made = newRound(k);
              onRounds(addRound(rounds, made));
              if (k !== "screen") setOpen(made.key);
            }}
          >
            Add {within(ROUND_LOOK[k].name)}
          </Btn>
        ))}
      </div>
      {rounds.some((r) => r.kind === "assessment") ? (
        <div className="hr-pad hr-line-top hr-levels" role="group" aria-label="How a test is watched">
          {WATCHING.map(([level, name, does]) => (
            <p key={level}>
              <b>{name}</b> {does}
            </p>
          ))}
          <p>
            <b>Changing it</b> counts for tests sent from then on. Every candidate reads what their test does before it starts, and nothing here turns anyone down.
          </p>
        </div>
      ) : null}
      <div className="hr-pad hr-line-top hr-mut hr-sm">
        <p>
          <b>AI help</b> is what the candidate may use. Off: none. Limited: only where a question says so. Allowed: any. It is on the job page before they apply.
        </p>
      </div>
    </>
  );
}

/**
 * Safe Exam Browser belongs to the test, not to the job (`PUT /exams/{id}/safe-browser`): said here because it cannot
 * stand with a watching level. Each level has the candidate share the whole screen, which that browser does not let.
 */
function SafeBrowserNote({ examId, watched }: { examId: string; watched: boolean }) {
  const { client } = useHire();
  const setting = useQuery({ queryKey: ["safe-browser", examId], queryFn: () => client.safeBrowser(examId) });
  if (setting.data?.required !== true) return null;
  return (
    <div className="hr-round-more">
      {watched ? (
        <Note tone="warn">This test opens only in Safe Exam Browser, which does not let a candidate share their screen, and this watching asks for it. Choose "As the test says", or turn Safe Exam Browser off in the test itself, under Exams.</Note>
      ) : (
        <Note>This test opens only in Safe Exam Browser. Candidates install it first, on a laptop. It is set in the test itself, under Exams.</Note>
      )}
    </div>
  );
}

function RoundSettings({ round: r, exams, examsError, onChange }: { round: DraftRound; exams: readonly { readonly id: string; readonly title: string }[] | undefined; examsError: unknown; onChange: (patch: Partial<DraftRound>) => void }) {
  const set = (key: string, value: unknown) => {
    const { [key]: _gone, ...rest } = r.config;
    onChange({ config: value === null || value === undefined || value === "" ? rest : { ...rest, [key]: value } });
  };
  const n = (key: string) => (typeof r.config[key] === "number" ? (r.config[key] as number) : null);
  const list = (key: string) => (Array.isArray(r.config[key]) ? (r.config[key] as string[]) : []);
  const live = r.kind === "interview" || r.kind === "final_check";
  const rating = (
    <Pick
      label="Enough to move on"
      value={String(n("passRating") ?? 3)}
      options={[1, 2, 3, 4, 5].map((x) => [String(x), `${x} of 5`] as const)}
      onPick={(v) => set("passRating", Number(v))}
      hint="Shown beside the marks. A person still decides."
    />
  );
  return (
    <div className="hr-stack">
      {r.kind === "assessment" ? <TestOf examId={typeof r.config["examId"] === "string" ? r.config["examId"] : ""} exams={exams} error={examsError} onExam={(id) => set("examId", id)} /> : null}
      <div className="hr-g2">
        <Field label="Name candidates see" value={r.title} maxLength={120} onText={(title) => onChange({ title })} />
        {r.kind === "assessment" ? (
          <>
            <Num label="Days to take it" value={n("daysToComplete")} placeholder="3" hint="From when it is sent, 1 to 14" onNum={(v) => set("daysToComplete", v)} />
            <Num label="Pass mark, %" value={n("passPercent")} placeholder="The test's own" hint="Only a mark beside the result" onNum={(v) => set("passPercent", v)} />
          </>
        ) : null}
        {r.kind === "ai_interview" ? (
          <>
            <Num label="Questions" value={n("questions")} placeholder="4" hint="2 to 8" onNum={(v) => set("questions", v)} />
            <Num label="Minutes" value={n("minutes")} placeholder="20" hint="10 to 90" onNum={(v) => set("minutes", v)} />
            <Num label="Days to begin it" value={n("daysToComplete")} placeholder="3" hint="1 to 14" onNum={(v) => set("daysToComplete", v)} />
            <Pick
              label="Level"
              value={typeof r.config["seniority"] === "string" ? r.config["seniority"] : ""}
              options={[
                ["", "By the job's experience"],
                ["fresher", "Fresher"],
                ["junior", "Junior"],
                ["mid", "Mid"],
                ["senior", "Senior"],
              ]}
              onPick={(v) => set("seniority", v)}
            />
            {rating}
          </>
        ) : null}
        {live ? <Num label="Minutes" value={n("minutes")} placeholder={r.kind === "interview" ? "45" : "15"} onNum={(v) => set("minutes", v)} /> : null}
        {r.kind === "interview" ? rating : null}
        {HAS_MARKS.includes(r.kind) ? <Num label="Weight in the overall marks" value={weightOf(r)} empty={WEIGHTS[r.kind]} hint="0 leaves it out" onNum={(v) => set("weight", v)} /> : null}
      </div>
      {live ? (
        <>
          <Words label="What everyone scores" hint="Each interviewer marks these from 1 to 5" words={list("criteria")} most={12} longest={100} onWords={(v) => set("criteria", v)} />
          <Panel chosen={list("panel")} onChosen={(v) => set("panel", v)} />
        </>
      ) : null}
      {r.kind === "screen" ? null : (
        <Check checked={r.config["sendOnMove"] === true} onCheck={(on) => set("sendOnMove", on ? true : null)} hint={r.kind === "assessment" || r.kind === "ai_interview" ? "This is only news. Sending it is a step of yours." : undefined}>
          Tell the candidate by mail when they reach this round
        </Check>
      )}
    </div>
  );
}

/** The round's test: one the company has, or one made now from the job. */
function TestOf({ examId, exams, error, onExam }: { examId: string; exams: readonly { readonly id: string; readonly title: string }[] | undefined; error: unknown; onExam: (id: string) => void }) {
  const { client, can } = useHire();
  const cache = useQueryClient();
  const [making, setMaking] = useState(false);
  if (error !== null) return <Note tone="bad">{wordsOf(error)}</Note>;
  const known = exams?.some((e) => e.id === examId) === true;
  return (
    <div className="hr-stack hr-tight">
      <Pick
        label="Test"
        value={examId}
        options={[["", exams === undefined ? "Loading your tests…" : "Choose a test"], ...(examId !== "" && !known ? [[examId, "The test chosen before"] as const] : []), ...(exams ?? []).map((e) => [e.id, e.title] as const)]}
        onPick={onExam}
        hint="Its questions, time and cutoff are set in the test itself, under Exams."
      />
      {can("exam:write") ? (
        <div>
          <Btn small icon={WandSparkles} onClick={() => setMaking(true)}>
            Make a test for this job
          </Btn>
        </div>
      ) : null}
      {making
        ? createPortal(
            // It has forms of its own, and a form cannot stand in the editor's: drawn at the document's end, its submit kept from ours.
            <div onSubmit={(event) => event.stopPropagation()}>
              <Suspense fallback={null}>
                <JobTestDrawer
                  client={client}
                  onClose={() => setMaking(false)}
                  onCreated={(id) => {
                    setMaking(false);
                    onExam(id);
                    void cache.invalidateQueries({ queryKey: ["exams"] });
                  }}
                />
              </Suspense>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}

/** Who sits in it. Left empty, whoever books the interview chooses. */
function Panel({ chosen, onChosen }: { chosen: readonly string[]; onChosen: (ids: readonly string[]) => void }) {
  return <People label="Who interviews" hint="Leave it empty to choose when you book." chosen={chosen} most={8} onChosen={onChosen} />;
}
export function People({ label, hint, chosen, most, onChosen }: { label: string; hint: string; chosen: readonly string[]; most: number; onChosen: (ids: readonly string[]) => void }) {
  const { client, can } = useHire();
  const allowed = can("staff:manage");
  const staff = useQuery({ queryKey: ["staff"], queryFn: () => client.listStaff(), enabled: allowed });
  // Only an owner may read the staff list: the others see how many are chosen and leave it as it is.
  if (!allowed) return <p className="hr-mut hr-sm">{`${label}: ${chosen.length === 0 ? "nobody chosen yet" : `${chosen.length} chosen`}. An owner can change this.`}</p>;
  if (staff.error !== null) return <Note tone="bad">{wordsOf(staff.error)}</Note>;
  const people = (staff.data ?? []).filter((s) => !s.disabled && s.role !== "invigilator");
  return (
    <fieldset>
      <legend>{label}</legend>
      <p className="hr-hint">{hint}</p>
      <div className="hr-people">
        {people.map((s) => {
          const on = chosen.includes(s.id);
          return (
            <Check key={s.id} checked={on} disabled={!on && chosen.length >= most} hint={s.role.replace(/_/g, " ")} onCheck={(now) => onChosen(now ? [...chosen, s.id] : chosen.filter((id) => id !== s.id))}>
              {s.name}
            </Check>
          );
        })}
      </div>
    </fieldset>
  );
}
