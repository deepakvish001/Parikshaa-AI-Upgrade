import { useId, useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { PlannerConfig, PlannerQuestion, PlannerSubject, PlanTemplate, SubjectLevel } from "@parikshaa/core/browser";
import { ConsoleError } from "../api.ts";
import { LearnPlannerApi, type PlannerSettingsView, type PlannerSource } from "../learn-planner-api.ts";
import { Gate, NEEDS, TwoStepBanner } from "./content-kit.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";
import "./learn-planner.css";

/**
 * The "Plan templates" page (lane C, TP3; docs/learn/launch/tp-all/SEAM.md): all a learner sees in the plan wizard and
 * its rules (GET and PUT /practice-admin/planner): the page's words, the questions, the subjects with the part of a
 * sheet or a track each level is, the goals learners start from, and the rules for a break. Read by any staff who read
 * Learn's content; saved by one who may publish, as learners see it at once. A save is the whole setting at the version
 * it was read; plans already made do not change. The API checks it whole and names what is wrong.
 */

const KEY = ["practice", "planner"] as const;
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const LANGS = { cpp: "C++", java: "Java", python: "Python" } as const;
const LEVELS = ["easy", "medium", "hard"] as const;

const failure = (error: unknown): string =>
  error instanceof ConsoleError ? (error.code === "stale" ? "Someone else saved this since you opened it. Reload to see theirs, then make your change again." : (error.detail ?? error.problems[0]?.message ?? "Could not save it. Try again.")) : "Could not reach the server. Try again.";

/** An id from words, not one of `taken`: "My first job" is `my-first-job`. */
export function idFrom(words: string, taken: readonly string[]): string {
  const base = words.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 34) || "item";
  let id = base;
  for (let n = 2; taken.includes(id); n++) id = `${base}-${n}`;
  return id;
}

export function PlannerAdmin({ client, can }: LaneTabProps) {
  const id = useId();
  const api = new LearnPlannerApi(client);
  const view = useQuery({ queryKey: KEY, queryFn: api.settings });
  const sources = useQuery({ queryKey: [...KEY, "sources"], queryFn: api.sources });
  return (
    <section className="lc-admin" aria-labelledby={id}>
      <div className="card">
        <h2 id={id}>Plan templates</h2>
        <p className="notice">What the plan wizard asks and offers. Learners see it while "Plan wizard" is on in Learn settings. Plans already made do not change.</p>
        <TwoStepBanner can={can.content} />
        {view.isPending ? <p className="notice">Loading…</p> : null}
        {view.isError ? (
          <p className="error" role="alert">
            {failure(view.error)}{" "}
            <button type="button" onClick={() => void view.refetch()}>
              Try again
            </button>
          </p>
        ) : null}
      </div>
      {view.data === undefined ? null : <Editor key={view.data.version} view={view.data} sources={sources.data} can={can} api={api} />}
    </section>
  );
}

function Editor({ view, sources, can, api }: { readonly view: PlannerSettingsView; readonly sources: readonly PlannerSource[] | undefined; readonly can: LaneTabProps["can"]; readonly api: LearnPlannerApi }) {
  const [config, setConfig] = useState(view.config);
  const queryClient = useQueryClient();
  const save = useMutation({
    mutationFn: () => api.save(config, view.version),
    onSuccess: async (saved) => {
      queryClient.setQueryData(KEY, saved);
      await queryClient.invalidateQueries({ queryKey: [...KEY, "sources"] });
    },
  });
  const changed = JSON.stringify(config) !== JSON.stringify(view.config);
  const set = (part: Partial<PlannerConfig>) => setConfig((c) => ({ ...c, ...part }));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    save.mutate();
  };
  return (
    <form className="lc-admin" onSubmit={submit}>
      <AskWords ask={config.ask} set={(ask) => set({ ask })} />
      <Words config={config} set={set} />
      <Questions questions={config.questions} set={(questions) => set({ questions })} />
      <Subjects subjects={config.subjects} sources={sources} set={(subjects) => set({ subjects })} />
      <Goals config={config} set={(templates) => set({ templates })} />
      <Breaks config={config} set={set} />
      <Extras config={config} set={set} />
      <div className="card lc-save">
        <p className="notice">
          {view.version === 0 ? "Never saved: learners get the built-in setting." : `Saved by ${view.updatedBy ?? "someone"}${view.updatedAt === null ? "" : ` on ${new Date(view.updatedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}`}.`}
        </p>
        {save.isError ? (
          <p className="error" role="alert">
            {failure(save.error)}
          </p>
        ) : null}
        <p role="status" className="notice">
          {save.isPending ? "Saving…" : changed ? "Not saved yet." : ""}
        </p>
        <Gate type="submit" className="primary" allowed={can.content.publish} needs={NEEDS.publish} disabled={!changed || save.isPending}>
          Save plan templates
        </Gate>
      </div>
    </form>
  );
}

// --- the form's parts -------------------------------------------------------------------------------------

function Card({ title, note, children }: { readonly title: string; readonly note?: string; readonly children: ReactNode }) {
  const id = useId();
  return (
    <section className="card" aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      {note === undefined ? null : <p className="notice">{note}</p>}
      {children}
    </section>
  );
}

function Text({ label, value, max, onChange, required = false }: { readonly label: string; readonly value: string; readonly max: number; readonly onChange: (v: string) => void; readonly required?: boolean }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} value={value} maxLength={max} required={required} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

/** A whole number, or null where the field may be left empty. */
function Num({ label, value, min, max, onChange, empty }: { readonly label: string; readonly value: number | null; readonly min: number; readonly max: number; readonly onChange: (v: number | null) => void; readonly empty?: string }) {
  const id = useId();
  return (
    <div className="field lc-num">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="number"
        min={min}
        max={max}
        required={empty === undefined}
        placeholder={empty}
        value={value === null || Number.isNaN(value) ? "" : value}
        onChange={(e) => onChange(e.target.value === "" ? (empty === undefined ? Number.NaN : null) : Math.round(Number(e.target.value)))}
      />
    </div>
  );
}

function Box({ label, on, onChange }: { readonly label: string; readonly on: boolean; readonly onChange: (on: boolean) => void }) {
  return (
    <label className="check">
      <input type="checkbox" checked={on} onChange={(e) => onChange(e.target.checked)} /> {label}
    </label>
  );
}

/** Up, down and remove, for the row of a list learners see in this order. */
function RowTools({ name, at, list, set }: { readonly name: string; readonly at: number; readonly list: readonly unknown[]; readonly set: (next: readonly never[]) => void }) {
  const move = (to: number) => {
    const next = [...list];
    const [row] = next.splice(at, 1);
    next.splice(to, 0, row);
    set(next as never[]);
  };
  return (
    <span className="lc-tools">
      <button type="button" className="quiet" disabled={at === 0} aria-label={`Move ${name} up`} onClick={() => move(at - 1)}>
        ↑
      </button>
      <button type="button" className="quiet" disabled={at === list.length - 1} aria-label={`Move ${name} down`} onClick={() => move(at + 1)}>
        ↓
      </button>
      <button type="button" className="quiet" aria-label={`Remove ${name}`} onClick={() => set(list.filter((_, i) => i !== at) as never[])}>
        Remove
      </button>
    </span>
  );
}

const swap = <T,>(list: readonly T[], at: number, part: Partial<T>): readonly T[] => list.map((x, i) => (i === at ? { ...x, ...part } : x));

/** The plan page: its question, the words in the empty box, and up to four examples whose text fills the box. */
function AskWords({ ask, set }: { readonly ask: PlannerConfig["ask"]; readonly set: (ask: PlannerConfig["ask"]) => void }) {
  const { examples } = ask;
  return (
    <Card title="The plan page" note="The first page of the planner: a learner writes what they are preparing for and checks what was understood. Pressing an example puts its text in the box.">
      <Text label="Question at the top" value={ask.heading} max={120} required onChange={(heading) => set({ ...ask, heading })} />
      <Text label="Words in the empty box" value={ask.placeholder} max={160} required onChange={(placeholder) => set({ ...ask, placeholder })} />
      <ol className="lc-options" aria-label="Examples">
        {examples.map((e, i) => (
          <li key={i}>
            <Text label={`Example ${i + 1}`} value={e.title} max={60} required onChange={(title) => set({ ...ask, examples: swap(examples, i, { title }) })} />
            <Text label={`Text of example ${i + 1}`} value={e.text} max={300} required onChange={(text) => set({ ...ask, examples: swap(examples, i, { text }) })} />
            <RowTools name={`example ${i + 1}`} at={i} list={examples} set={(next) => set({ ...ask, examples: next })} />
          </li>
        ))}
      </ol>
      <Adder label="New example" disabled={examples.length >= 4} onAdd={(title) => set({ ...ask, examples: [...examples, { title: title.slice(0, 60), text: title }] })} />
    </Card>
  );
}

function Words({ config, set }: { readonly config: PlannerConfig; readonly set: (part: Partial<PlannerConfig>) => void }) {
  const { landing } = config;
  return (
    <Card title="The planner's older page" note="Shown to a learner with no plan while Plan page is off in Learn settings. The headline's last word is in the accent colour.">
      <Text label="Headline" value={landing.headline} max={120} required onChange={(headline) => set({ landing: { ...landing, headline } })} />
      <Text label="Line under it" value={landing.line} max={300} onChange={(line) => set({ landing: { ...landing, line } })} />
      <Text label="Button" value={landing.cta} max={40} required onChange={(cta) => set({ landing: { ...landing, cta } })} />
      <Box label="Show the demo" on={landing.demo} onChange={(demo) => set({ landing: { ...landing, demo } })} />
      {!landing.demo ? null : (
        <ol className="lc-options" aria-label="The demo's screens">
          {landing.steps.map((step, i) => (
            <li key={i}>
              <Text label={`Screen ${i + 1}`} value={step.title} max={40} required onChange={(title) => set({ landing: { ...landing, steps: swap(landing.steps, i, { title }) } })} />
              <Text label={`Line of screen ${i + 1}`} value={step.line} max={120} onChange={(line) => set({ landing: { ...landing, steps: swap(landing.steps, i, { line }) } })} />
            </li>
          ))}
        </ol>
      )}
      <Text label="Note under the subjects (what is not covered yet)" value={config.note} max={400} onChange={(note) => set({ note })} />
      <fieldset className="lc-row">
        <legend>Code languages a plan may be in</legend>
        {(Object.keys(LANGS) as (keyof typeof LANGS)[]).map((l) => (
          <Box key={l} label={LANGS[l]} on={config.codeLangs.includes(l)} onChange={(on) => set({ codeLangs: on ? [...config.codeLangs, l] : config.codeLangs.filter((x) => x !== l) })} />
        ))}
      </fieldset>
    </Card>
  );
}

function Questions({ questions, set }: { readonly questions: readonly PlannerQuestion[]; readonly set: (next: readonly PlannerQuestion[]) => void }) {
  return (
    <Card title="Questions" note="Step 1 of the wizard. The answers choose which goal is marked as the best match.">
      {questions.map((q, i) => (
        <div key={q.id} className="lc-item">
          <div className="lc-item-head">
            <Text label={`Question ${i + 1}`} value={q.text} max={160} required onChange={(text) => set(swap(questions, i, { text }))} />
            <RowTools name={`question ${i + 1}`} at={i} list={questions} set={set} />
          </div>
          <ul className="lc-options">
            {q.options.map((o, k) => (
              <li key={o.id}>
                <Text label={`Answer ${k + 1}`} value={o.label} max={60} required onChange={(label) => set(swap(questions, i, { options: swap(q.options, k, { label }) }))} />
                <RowTools name={`answer ${k + 1} of question ${i + 1}`} at={k} list={q.options} set={(options) => set(swap(questions, i, { options }))} />
              </li>
            ))}
          </ul>
          <Adder label={`New answer to question ${i + 1}`} disabled={q.options.length >= 8} onAdd={(label) => set(swap(questions, i, { options: [...q.options, { id: idFrom(label, q.options.map((o) => o.id)), label }] }))} />
        </div>
      ))}
      <Adder label="New question" disabled={questions.length >= 8} onAdd={(text) => set([...questions, { id: idFrom(text, questions.map((q) => q.id)), text, options: [] }])} />
    </Card>
  );
}

/** Words and "Add": the new row's id is made from them. */
function Adder({ label, disabled = false, onAdd }: { readonly label: string; readonly disabled?: boolean; readonly onAdd: (words: string) => void }) {
  const [words, setWords] = useState("");
  const add = () => {
    if (words.trim() === "") return;
    onAdd(words.trim());
    setWords("");
  };
  const id = useId();
  return (
    <div className="lc-adder">
      <div className="field">
        <label htmlFor={id}>{label}</label>
        <input
          id={id}
          value={words}
          maxLength={80}
          disabled={disabled}
          onChange={(e) => setWords(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== "Enter") return;
            e.preventDefault();
            add();
          }}
        />
      </div>
      <button type="button" disabled={disabled || words.trim() === ""} onClick={add} aria-label={`Add: ${label}`}>
        Add
      </button>
    </div>
  );
}

const NEW_LEVEL: Omit<SubjectLevel, "id" | "label"> = { hint: "", from: 1, to: null, difficulties: LEVELS, lessons: true, perModule: null, pace: 100 };
const hours = (minutes: number) => `${Math.round(minutes / 6) / 10} hours`;

function Subjects({ subjects, sources, set }: { readonly subjects: readonly PlannerSubject[]; readonly sources: readonly PlannerSource[] | undefined; readonly set: (next: readonly PlannerSubject[]) => void }) {
  return (
    <Card title="Subjects and levels" note="A subject is one of the site's sheets or tracks, and a level is a part of it. One without published content is not offered to learners.">
      {subjects.map((s, i) => {
        const source = sources?.find((x) => x.subject === s.id);
        const change = (part: Partial<PlannerSubject>) => set(swap(subjects, i, part));
        return (
          <details key={s.id} className="lc-item">
            <summary>
              {s.name} <span className="pill">{s.on ? "On" : "Off"}</span> {source === undefined ? null : source.found ? null : <span className="pill tone-warn">No content yet</span>}
            </summary>
            <div className="lc-item-head">
              <Text label="Name" value={s.name} max={80} required onChange={(name) => change({ name })} />
              <RowTools name={s.name} at={i} list={subjects} set={set} />
            </div>
            <Text label="One line about it" value={s.blurb} max={200} onChange={(blurb) => change({ blurb })} />
            <div className="lc-row">
              <Box label="Offered" on={s.on} onChange={(on) => change({ on })} />
              <Box label="Recommended (ticked from the start)" on={s.recommended} onChange={(recommended) => change({ recommended })} />
            </div>
            <div className="lc-row">
              <div className="field">
                <label htmlFor={`src-${s.id}`}>Its content is</label>
                <select id={`src-${s.id}`} value={s.source.type} onChange={(e) => change({ source: { ...s.source, type: e.target.value as "sheet" | "track" } })}>
                  <option value="sheet">a sheet of the catalog</option>
                  <option value="track">a track</option>
                </select>
              </div>
              <Text label="Its address (the last part)" value={s.source.slug} max={80} required onChange={(slug) => change({ source: { ...s.source, slug } })} />
            </div>
            {source === undefined ? null : source.found ? (
              <details>
                <summary>Its {source.sections.length} sections, as saved</summary>
                <ol>
                  {source.sections.map((title, k) => (
                    <li key={k}>{title}</li>
                  ))}
                </ol>
              </details>
            ) : (
              <p className="notice">Nothing is published at that address, so learners are not offered this subject.</p>
            )}
            {s.levels.map((l, k) => {
              const size = source?.levels.find((x) => x.id === l.id);
              const level = (part: Partial<SubjectLevel>) => change({ levels: swap(s.levels, k, part) });
              return (
                <fieldset key={l.id} className="lc-level">
                  <legend>
                    {l.label}
                    {size === undefined ? "" : `: ${size.tasks} tasks, ${hours(size.minutes)}`}
                  </legend>
                  <div className="lc-item-head">
                    <Text label="Level" value={l.label} max={60} required onChange={(label) => level({ label })} />
                    <RowTools name={`${l.label} of ${s.name}`} at={k} list={s.levels} set={(levels) => change({ levels })} />
                  </div>
                  <Text label="What it means" value={l.hint} max={160} onChange={(hint) => level({ hint })} />
                  <div className="lc-row">
                    <Num label="From section" value={l.from} min={1} max={500} onChange={(from) => level({ from: from ?? 1 })} />
                    <Num label="To section" value={l.to} min={1} max={500} empty="the last" onChange={(to) => level({ to })} />
                    <Num label="Problems a topic, at most" value={l.perModule} min={1} max={200} empty="all" onChange={(perModule) => level({ perModule })} />
                    <Num label="Problem time, % of usual" value={l.pace} min={50} max={200} onChange={(pace) => level({ pace: pace ?? 100 })} />
                  </div>
                  <div className="lc-row">
                    <Box label="Lessons" on={l.lessons} onChange={(lessons) => level({ lessons })} />
                    {LEVELS.map((d) => (
                      <Box key={d} label={`${d[0]!.toUpperCase()}${d.slice(1)} problems`} on={l.difficulties.includes(d)} onChange={(on) => level({ difficulties: LEVELS.filter((x) => (x === d ? on : l.difficulties.includes(x))) })} />
                    ))}
                  </div>
                </fieldset>
              );
            })}
            <Adder label={`New level of ${s.name}`} disabled={s.levels.length >= 5} onAdd={(label) => change({ levels: [...s.levels, { ...NEW_LEVEL, id: idFrom(label, s.levels.map((l) => l.id)), label }] })} />
          </details>
        );
      })}
      <Adder
        label="New subject"
        disabled={subjects.length >= 12}
        onAdd={(name) => {
          const id = idFrom(name, subjects.map((s) => s.id));
          set([...subjects, { id, name, blurb: "", on: false, recommended: false, source: { type: "track", slug: id }, levels: [{ ...NEW_LEVEL, id: "full", label: "Start from the beginning" }] }]);
        }}
      />
    </Card>
  );
}

function Goals({ config, set }: { readonly config: PlannerConfig; readonly set: (next: readonly PlanTemplate[]) => void }) {
  const goals = config.templates;
  return (
    <Card title="Goals" note="Step 2 of the wizard: a goal fills in the subjects, the hours and the finish date, and the learner changes what they like.">
      {goals.map((t, i) => {
        const change = (part: Partial<PlanTemplate>) => set(swap(goals, i, part));
        return (
          <details key={t.id} className="lc-item">
            <summary>
              {t.name} <span className="pill">{t.on ? "On" : "Off"}</span>
            </summary>
            <div className="lc-item-head">
              <Text label="Name (the plan's name too)" value={t.name} max={80} required onChange={(name) => change({ name })} />
              <RowTools name={t.name} at={i} list={goals} set={set} />
            </div>
            <Text label="One line about it" value={t.blurb} max={200} onChange={(blurb) => change({ blurb })} />
            <Box label="Offered" on={t.on} onChange={(on) => change({ on })} />
            <div className="lc-row">
              <Num label="Days" value={t.days} min={7} max={1095} onChange={(days) => change({ days: days ?? 90 })} />
              <Num label="Minutes a day" value={t.dailyMinutes} min={15} max={720} onChange={(m) => change({ dailyMinutes: m ?? 60 })} />
              <Num label="Minutes on a weekend day" value={t.weekendMinutes} min={15} max={720} empty="the same" onChange={(weekendMinutes) => change({ weekendMinutes })} />
            </div>
            <fieldset className="lc-row">
              <legend>Days off</legend>
              {DAYS.map((d, k) => (
                <Box key={d} label={d} on={t.offDays.includes(k)} onChange={(on) => change({ offDays: on ? [...t.offDays, k].sort() : t.offDays.filter((x) => x !== k) })} />
              ))}
            </fieldset>
            <fieldset className="lc-row">
              <legend>Subjects</legend>
              {config.subjects.map((s) => {
                const id = `goal-${t.id}-${s.id}`;
                return (
                  <div key={s.id} className="field">
                    <label htmlFor={id}>{s.name}</label>
                    <select
                      id={id}
                      value={t.subjects.find((p) => p.subject === s.id)?.level ?? ""}
                      onChange={(e) => change({ subjects: [...t.subjects.filter((p) => p.subject !== s.id), ...(e.target.value === "" ? [] : [{ subject: s.id, level: e.target.value }])] })}
                    >
                      <option value="">Not in it</option>
                      {s.levels.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.label}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              })}
            </fieldset>
            {config.questions.map((q) => (
              <fieldset key={q.id} className="lc-row">
                <legend>Suits who answers "{q.text}" with</legend>
                {q.options.map((o) => {
                  const key = `${q.id}:${o.id}`;
                  return <Box key={o.id} label={o.label} on={t.fits.includes(key)} onChange={(on) => change({ fits: on ? [...t.fits, key] : t.fits.filter((f) => f !== key) })} />;
                })}
              </fieldset>
            ))}
          </details>
        );
      })}
      <Adder
        label="New goal"
        disabled={goals.length >= 12 || config.subjects.length === 0}
        onAdd={(name) => {
          const s = config.subjects[0]!;
          set([...goals, { id: idFrom(name, goals.map((t) => t.id)), name, blurb: "", on: false, fits: [], days: 90, dailyMinutes: 120, weekendMinutes: null, offDays: [], subjects: [{ subject: s.id, level: s.levels[0]!.id }] }]);
        }}
      />
    </Card>
  );
}

function Breaks({ config, set }: { readonly config: PlannerConfig; readonly set: (part: Partial<PlannerConfig>) => void }) {
  const { breaks } = config;
  const change = (part: Partial<PlannerConfig["breaks"]>) => set({ breaks: { ...breaks, ...part } });
  return (
    <Card title="Breaks" note="A learner on a break has nothing due, and the plan ends that much later. Adjusting a plan after a missed day is always open.">
      <Box label="Learners may take a break" on={breaks.on} onChange={(on) => change({ on })} />
      <div className="lc-row">
        <Num label="Longest break, in days" value={breaks.maxDays} min={1} max={60} onChange={(maxDays) => change({ maxDays: maxDays ?? 7 })} />
        <Num label="Breaks in one plan" value={breaks.perPlan} min={1} max={20} onChange={(perPlan) => change({ perPlan: perPlan ?? 1 })} />
      </div>
    </Card>
  );
}

function Extras({ config, set }: { readonly config: PlannerConfig; readonly set: (part: Partial<PlannerConfig>) => void }) {
  const { companies } = config;
  return (
    <Card title="Company problems and the sprint quiz" note="A plan takes in code problems reported from the companies its learner aims at, in its last part and only while it still ends by the finish date. A plan made before does not change until its learner adjusts it.">
      <Box label="Add problems of the learner's target companies" on={companies.on} onChange={(on) => set({ companies: { ...companies, on } })} />
      <div className="lc-row">
        <Num label="Company problems in one plan, at most" value={companies.max} min={1} max={40} onChange={(max) => set({ companies: { ...companies, max: max ?? 10 } })} />
      </div>
      <Box label="Offer a quiz when a sprint is closed" on={config.sprintQuiz} onChange={(sprintQuiz) => set({ sprintQuiz })} />
    </Card>
  );
}
