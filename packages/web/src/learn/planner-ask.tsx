import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Empty, useMedia } from "@parikshaa/brand/kit";
import { MarkP } from "@parikshaa/brand/react";
import type { PlanDraft, PlanField, PlanNote, PlannerSetup, PlanPicks, PlanUnderstanding } from "@parikshaa/core/browser";
import { PlannerApi, usePlannerDraft, usePlannerSetup, type DraftState } from "./api-planner.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, learnKey, Loading, Offline, useDebounced, useLearnData, useLearnQuery, useOnline, waitingForNetwork } from "./data.tsx";
import { icon, Sparkles, Target } from "./icons.tsx";
import { art } from "./page-head.tsx";
import { MinutesPick } from "./planner-fields.tsx";
import { Close, daysFrom, duration, fullDay, plural, plusDays, saidBy, shortDay, today, useRefresh } from "./planner-parts.tsx";
import { useTextLang } from "./text-lang.ts";
import "./planner-pages.css";
import "./planner-ask.css";

/**
 * The planner's first page (owner, 24 Dec 2026), at `plan` while there is no plan and at `plan/ask` for a new one: the
 * learner writes what they are preparing for, or sets the chips under the box; the API says what it understood
 * (`POST /planner/ask`), shown as rows to change, each part nobody said marked as a suggestion; a preview says when the
 * plan would end and what it covers; and "Create my plan" makes it with the planner's own draft and plan. Open signed
 * out: only creating asks to sign in, and what was written waits in this tab. The words and the examples are the site's.
 */

const ArrowUp = icon("arrow-up", <path d="M12 19V5m-7 7 7-7 7 7" />);
const Day = icon("day", <path d="M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />);
const Hours = icon("hours", <path d="M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />);
const Again = icon("again", <path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4m14-1v2a3 3 0 0 1-3 3H3" />);
const Down = icon("down", <path d="m6 9 6 6 6-6" />);
const CHIP_ICON = { goal: Target, date: Day, time: Hours, days: Again } as const;
/** What a chip shows on its button while nothing is chosen; its whole name is its label. */
const CHIP_WORD = { goal: "Goal", date: "Date", time: "Time", days: "Days" } as const;
const DAYS = [
  [1, "Mon", "Monday"],
  [2, "Tue", "Tuesday"],
  [3, "Wed", "Wednesday"],
  [4, "Thu", "Thursday"],
  [5, "Fri", "Friday"],
  [6, "Sat", "Saturday"],
  [0, "Sun", "Sunday"],
] as const;
const LANG_WORD = { c: "C", cpp: "C++", java: "Java", python: "Python", javascript: "JavaScript" } as const;
const MINUTES = [15, 30, 45, 60, 75, 90, 120, 150, 180, 240, 300, 360] as const;
const LETTERS = 2_000;
const FIRST = 6;
const LAST = 1_095;

const daysWord = (off: readonly number[]): string => {
  const key = [...off].sort().join("");
  if (key === "") return "Every day";
  if (key === "06") return "Monday to Friday";
  if (key === "12345") return "Weekends";
  return DAYS.filter(([d]) => !off.includes(d))
    .map(([, short]) => short)
    .join(", ");
};
const dateOk = (day: string | null, now: string): boolean => day !== null && day >= plusDays(now, FIRST) && day <= plusDays(now, LAST);

/** What a visitor wrote, kept in this tab while they sign in, and only then: a learner's words stay on the page. */
interface Kept {
  readonly text: string;
  readonly picks: PlanPicks;
  readonly got: PlanUnderstanding;
  readonly draft: PlanDraft;
  readonly open: readonly PlanField[];
  /** The companies unticked, by address. */
  readonly leftOut: readonly string[];
}
const keptKey = (site: string) => `parikshaa.learn.${site}.plan-ask`;
function readKept(site: string): Kept | null {
  try {
    const kept = JSON.parse(sessionStorage.getItem(keptKey(site)) ?? "null") as Kept | null;
    return kept !== null && typeof kept.text === "string" && Array.isArray(kept.draft.subjects) && Array.isArray(kept.open) && Array.isArray(kept.got.missing) && Array.isArray(kept.got.companies) && Array.isArray(kept.leftOut) ? kept : null;
  } catch {
    return null;
  }
}
function writeKept(site: string, kept: Kept | null) {
  try {
    if (kept === null) sessionStorage.removeItem(keptKey(site));
    else sessionStorage.setItem(keptKey(site), JSON.stringify(kept));
  } catch {
    // A browser that keeps nothing: the learner writes it again.
  }
}

/** What was understood, and what the learner made of it. */
type Checked = Pick<Kept, "got" | "draft" | "open" | "leftOut">;

/** The plan a new one would take the place of. */
export interface Running {
  readonly name: string | null;
  readonly done: number | null;
  readonly total: number | null;
}

export function PlanAskPage({ running }: { readonly running: Running | null }) {
  const setup = usePlannerSetup();
  const online = useOnline();
  if (waitingForNetwork(setup)) return <Offline waiting />;
  if (setup.isPending) return <Loading shape="cards" />;
  if (setup.isError) return <Failed error={setup.error} onRetry={() => void setup.refetch()} retrying={setup.isFetching} />;
  if (setup.data.subjects.length === 0) {
    return <Empty title="Plans are on their way" body="A plan needs published content, and this site has none for it yet." action={<ScreenLink to="courses" className="ln-btn">Browse the courses</ScreenLink>} />;
  }
  return (
    <div className="pa-page">
      {online ? null : <Offline />}
      {running === null ? null : (
        <p className="ln-notice ln-notice-info">
          <span>
            <b>{running.name === null ? "You have a plan running." : `You have a plan running: ${running.name}${running.total === null ? "" : `, ${running.done} of ${plural(running.total, "task")} done`}.`}</b> It goes on until you press Create my plan. The new plan then takes its place, and what you finished stays finished.
          </span>
        </p>
      )}
      <Ask setup={setup.data} />
    </div>
  );
}

function Ask({ setup }: { readonly setup: PlannerSetup }) {
  const { site, client, signedIn } = useLearnData();
  const [kept] = useState(() => readKept(site));
  const [text, setText] = useState(kept?.text ?? "");
  const [picks, setPicks] = useState<PlanPicks>(kept?.picks ?? {});
  const [withAi, setWithAi] = useState(true);
  const [got, setGot] = useState<Checked | null>(kept);
  // Signed in: what waited is on the page again, so the tab keeps it no more.
  useEffect(() => {
    if (signedIn) writeKept(site, null);
  }, [signedIn, site]);
  const who = useLearnQuery(["planner", "ask-who"], (c) => new PlannerApi(c).askWho());
  const ai = who.data?.ai ?? null;
  const send = useMutation({
    mutationFn: () => new PlannerApi(client).ask(text.trim(), picks, ai !== null && withAi),
    onSuccess: (answer) => setGot({ got: answer, draft: answer.draft, open: answer.missing, leftOut: [] }),
  });
  if (got !== null) return <Check setup={setup} text={text} picks={picks} start={got} back={() => setGot(null)} />;
  return <Write setup={setup} text={text} setText={setText} picks={picks} setPicks={setPicks} ai={ai} withAi={withAi} setWithAi={setWithAi} busy={send.isPending} error={send.isError ? saidBy(send.error) : null} send={() => send.mutate()} />;
}

// --- the box --------------------------------------------------------------------------------------------------

type Chip = "goal" | "date" | "time" | "days";

function Write({
  setup,
  text,
  setText,
  picks,
  setPicks,
  ai,
  withAi,
  setWithAi,
  busy,
  error,
  send,
}: {
  readonly setup: PlannerSetup;
  readonly text: string;
  readonly setText: (text: string) => void;
  readonly picks: PlanPicks;
  readonly setPicks: (picks: PlanPicks) => void;
  readonly ai: { readonly credits: number } | null;
  readonly withAi: boolean;
  readonly setWithAi: (on: boolean) => void;
  readonly busy: boolean;
  readonly error: string | null;
  readonly send: () => void;
}) {
  const id = useId();
  const { signedIn } = useLearnData();
  const saved = usePlannerDraft(signedIn).data?.draft ?? null;
  const now = today();
  const box = useRef<HTMLTextAreaElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Chip | null>(null);
  const [empty, setEmpty] = useState(false);
  // A phone's keyboard would cover the page: there the box waits for a touch, with a caret of its own drawn in it.
  const mouse = useMedia("(hover: hover) and (pointer: fine)");
  useEffect(() => {
    if (mouse) box.current?.focus();
  }, [mouse]);
  // A press outside the box closes its picker.
  useEffect(() => {
    if (open === null) return;
    const away = (event: PointerEvent) => {
      if (!(event.target instanceof Node) || frame.current?.contains(event.target) !== true) setOpen(null);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const pick = (part: { readonly [K in keyof PlanPicks]: PlanPicks[K] }) => {
    setEmpty(false);
    setPicks({ ...picks, ...part });
  };
  const goal = setup.templates.find((t) => t.id === picks.template);
  const badDate = picks.deadline !== undefined && !dateOk(picks.deadline, now);
  const submit = (event?: FormEvent) => {
    event?.preventDefault();
    if (busy) return;
    if (badDate) return setOpen("date");
    if (text.trim() === "" && Object.values(picks).every((p) => p === undefined)) {
      setEmpty(true);
      box.current?.focus();
      return;
    }
    setOpen(null);
    send();
  };
  const onKey = (event: KeyboardEvent) => {
    // Enter sends; Shift and Enter is a new line; Enter that ends a word of an input method is only that.
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    submit();
  };
  const said = empty ? "Write what you are preparing for, or choose something below the box." : error;
  const chips: readonly { readonly id: Chip; readonly label: string; readonly value: string | null }[] = [
    { id: "goal", label: "Goal", value: goal?.name ?? null },
    { id: "date", label: "Date", value: picks.deadline === undefined ? null : `By ${shortDay(picks.deadline)}` },
    { id: "time", label: "Time a day", value: picks.dailyMinutes === undefined ? null : `${duration(picks.dailyMinutes)} a day` },
    { id: "days", label: "Days of the week", value: picks.offDays === undefined ? null : daysWord(picks.offDays) },
  ];
  const close = (chip: Chip) => {
    setOpen(null);
    document.getElementById(`${id}-${chip}`)?.focus();
  };
  return (
    <div className="pa-write">
      <div className="pa-say">
        <h1 className="pa-h" id={`${id}-h`}>
          {setup.ask.heading}
        </h1>
        <p className="pa-lead">Write it the way you would tell a friend, or set the options under the box.</p>
        <form className="pa-form" onSubmit={submit}>
          <div
            className="pa-frame"
            ref={frame}
            onBlur={(event) => {
              // The keyboard went on past the box: its picker closes behind it.
              if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) setOpen(null);
            }}
          >
            <div className={text === "" ? "pa-box pa-empty" : "pa-box"}>
              <textarea
                ref={box}
                className="pa-text"
                rows={4}
                maxLength={LETTERS}
                value={text}
                placeholder={setup.ask.placeholder}
                aria-labelledby={`${id}-h`}
                aria-describedby={said === null ? undefined : `${id}-said`}
                aria-invalid={empty}
                onChange={(event) => {
                  setEmpty(false);
                  setText(event.target.value);
                }}
                onKeyDown={onKey}
              />
              <div className="pa-foot">
                <div className="pa-chips" role="group" aria-label="Choose instead of writing">
                  {chips.map((c) => {
                    const Mark = CHIP_ICON[c.id];
                    return (
                      <button key={c.id} type="button" id={`${id}-${c.id}`} className={c.value === null ? "pa-chip" : "pa-chip pa-on"} aria-haspopup="dialog" aria-expanded={open === c.id} aria-label={c.value === null ? c.label : `${c.label}: ${c.value}`} onClick={() => setOpen(open === c.id ? null : c.id)}>
                        <Mark aria-hidden="true" />
                        <span>{c.value ?? CHIP_WORD[c.id]}</span>
                        <Down className="pa-down" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
                <button type="submit" className="pa-send" aria-label={busy ? "Reading what you wrote" : "Send"} disabled={busy}>
                  <ArrowUp aria-hidden="true" />
                </button>
              </div>
            </div>
            {open === null ? null : (
              <Picker label={chips.find((c) => c.id === open)!.label} onClose={() => close(open)} onDone={() => {
                // Every day is ticked from the start: Done takes it as chosen.
                if (open === "days" && picks.offDays === undefined) pick({ offDays: [] });
                close(open);
              }} onClear={open === "goal" ? () => pick({ template: undefined }) : open === "date" ? () => pick({ deadline: undefined }) : open === "time" ? () => pick({ dailyMinutes: undefined }) : () => pick({ offDays: undefined })}>
                {open === "goal" ? (
                  <fieldset className="lc-pills">
                    <legend>Your goal</legend>
                    {setup.templates.map((t) => (
                      <label key={t.id} className="lc-pill">
                        <input type="radio" name={`${id}-pick-goal`} checked={picks.template === t.id} onChange={() => pick({ template: t.id })} />
                        <span>{t.name}</span>
                      </label>
                    ))}
                  </fieldset>
                ) : open === "date" ? (
                  <>
                    <fieldset className="lc-pills">
                      <legend>Ready by</legend>
                      {[30, 60, 90, 180].map((d) => (
                        <label key={d} className="lc-pill">
                          <input type="radio" name={`${id}-pick-date`} checked={picks.deadline === plusDays(now, d)} onChange={() => pick({ deadline: plusDays(now, d) })} />
                          <span>In {d} days</span>
                        </label>
                      ))}
                    </fieldset>
                    <label className="ln-field">
                      <span>Or a date</span>
                      <input className="ln-input" type="date" min={plusDays(now, FIRST)} max={plusDays(now, LAST)} value={picks.deadline ?? ""} onChange={(e) => pick({ deadline: e.target.value === "" ? undefined : e.target.value })} />
                    </label>
                    {badDate ? <p role="alert" className="pa-wrong">Pick a date at least a week from now, and within three years.</p> : null}
                  </>
                ) : open === "time" ? (
                  <MinutesPick label="Time on a study day" value={picks.dailyMinutes ?? null} onChange={(dailyMinutes) => pick({ dailyMinutes })} />
                ) : (
                  <StudyDays off={picks.offDays ?? []} onChange={(offDays) => pick({ offDays })} />
                )}
              </Picker>
            )}
          </div>
          {ai === null ? null : (
            <label className="pa-ai">
              <input type="checkbox" checked={withAi} onChange={(e) => setWithAi(e.target.checked)} />
              <Sparkles aria-hidden="true" />
              <span>
                Let the AI tutor read this, for {plural(ai.credits, "credit")}. If it cannot, no credits are used.
              </span>
            </label>
          )}
          <div className="pa-under">
            <span className="pa-bars" aria-hidden="true">
              {chips.map((c) => (
                <i key={c.id} className={c.value === null ? undefined : "pa-on"} />
              ))}
            </span>
            <p className={said === null ? "pa-said" : "pa-said pa-wrong"} id={`${id}-said`} role="status">
              {busy ? "Reading what you wrote…" : (said ?? (text.length >= LETTERS - 200 ? `${text.length.toLocaleString("en-IN")} of ${LETTERS.toLocaleString("en-IN")} letters` : "Next you see what was understood, and can change it."))}
            </p>
          </div>
        </form>
        {setup.ask.examples.length === 0 ? null : (
          <section className="pa-starts" aria-labelledby={`${id}-starts`}>
            <h2 id={`${id}-starts`}>Or start from one of these</h2>
            <ul className="pa-examples">
              {setup.ask.examples.map((e, i) => (
                <li key={e.title}>
                  <button
                    type="button"
                    className={`ln-card pa-example ln-tone ln-t-${EXAMPLE_TONES[i % EXAMPLE_TONES.length]}`}
                    onClick={() => {
                      setEmpty(false);
                      setText(e.text);
                      box.current?.focus();
                    }}
                  >
                    <img src={art(EXAMPLE_ART[i % EXAMPLE_ART.length]!)} alt="" width="64" height="64" />
                    <span>
                      <b>{e.title}</b> <span>{e.text}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
        <p className="pa-other">
          <ScreenLink to={signedIn ? "plan/new" : `signin?next=${encodeURIComponent("plan/new")}`} className="lc-link">
            {saved === null ? "Set it up step by step" : "Continue your unfinished plan"}
          </ScreenLink>
        </p>
      </div>
      <Shape setup={setup} picks={badDate ? { ...picks, deadline: undefined } : picks} now={now} chosen={chips.filter((c) => c.value !== null).length} of={chips.length} />
    </div>
  );
}

/** The examples' colours, in their order (learn-look.css, `.ln-tone`). */
const EXAMPLE_TONES = ["orange", "blue", "green", "violet"] as const;
const EXAMPLE_ART = ["idcard", "bag", "first", "icpc"] as const;

const WEEKS = 12;

/**
 * "Your prep", beside the box (the mock's `.shp`): what the chosen options come to, worked out here. What is written is
 * read when it is sent, so nothing of it is guessed at; the plan itself comes from the server on the next page.
 */
function Shape({ setup, picks, now, chosen, of }: { readonly setup: PlannerSetup; readonly picks: PlanPicks; readonly now: string; readonly chosen: number; readonly of: number }) {
  const goal = setup.templates.find((t) => t.id === picks.template);
  const until = picks.deadline;
  const off = picks.offDays ?? [];
  const left = until === undefined ? null : daysFrom(now, until);
  const weekday = (day: string) => new Date(`${day}T00:00:00Z`).getUTCDay();
  const studies = (day: string) => until !== undefined && day >= now && day < until && !off.includes(weekday(day));
  const study = left === null ? null : Array.from({ length: left }, (_, i) => plusDays(now, i)).filter(studies).length;
  const minutes = study === null || picks.dailyMinutes === undefined ? null : study * picks.dailyMinutes;
  // From this week's Monday, a column a week.
  const first = plusDays(now, -((weekday(now) + 6) % 7));
  const subjects = goal === undefined ? [] : setup.subjects.filter((s) => goal.subjects.some((g) => g.subject === s.id));
  const facts = [
    [left, "days left"],
    [study, "study days"],
    [minutes === null ? null : Math.round(minutes / 60), "hours"],
  ] as const;
  return (
    <section className="ln-card pa-shape" aria-label="Your prep">
      <div className="pa-shape-h">
        <span className="ln-tone pa-shape-mark">
          <img src={art("prompt")} alt="" width="60" height="60" />
        </span>
        <div>
          <h2>{goal?.name ?? "Your prep"}</h2>
          <p>{chosen === 0 ? "Takes shape as you set the options" : until === undefined ? "Set a date to see the days" : `Ready by ${fullDay(until)}`}</p>
        </div>
        <p className="pa-shape-n">
          <b>{chosen}</b>/{of}
        </p>
      </div>
      <dl>
        {facts.map(([value, says]) => (
          <div key={says}>
            <dt>{says}</dt>
            <dd>{value === null ? "–" : value.toLocaleString("en-IN")}</dd>
          </div>
        ))}
      </dl>
      <div className="pa-cal" aria-hidden="true">
        {Array.from({ length: WEEKS * 7 }, (_, i) => {
          const day = plusDays(first, i);
          return <i key={day} className={`${day === until ? "pa-end" : studies(day) ? "pa-on" : day < now ? "pa-gone" : ""}${day === now ? " pa-now" : ""}`} />;
        })}
      </div>
      <p className="pa-key" aria-hidden="true">
        <span>
          <i className="pa-now" />
          Today
        </span>
        <span>
          <i className="pa-on" />
          Study day
        </span>
        <span>
          <i className="pa-end" />
          Your date
        </span>
      </p>
      <ul className="pa-has" {...(subjects.length === 0 ? { "aria-hidden": true } : { "aria-label": "Subjects" })}>
        {subjects.length === 0 ? [88, 120, 70, 104, 92].map((w) => <li key={w} style={{ width: w }} />) : subjects.map((s) => <li key={s.id}>{s.name}</li>)}
      </ul>
    </section>
  );
}

/** A chip's small picker, under the box: Escape, Done, a press outside or leaving it with the keyboard closes it. */
function Picker({ label, onClose, onDone, onClear, children }: { readonly label: string; readonly onClose: () => void; readonly onDone: () => void; readonly onClear: () => void; readonly children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const inputs = panel.current?.querySelectorAll<HTMLElement>("input");
    ([...(inputs ?? [])].find((i) => (i as HTMLInputElement).checked) ?? inputs?.[0])?.focus();
  }, [label]);
  return (
    <div
      ref={panel}
      className="pa-picker"
      role="dialog"
      aria-label={label}
      onKeyDown={(event) => {
        if (event.key === "Escape" || (event.key === "Enter" && event.target instanceof HTMLInputElement)) {
          event.preventDefault();
          event.stopPropagation();
          onClose();
        }
      }}
    >
      {children}
      <div className="pa-picker-foot">
        <button type="button" className="ln-btn ln-btn-ghost ln-btn-sm" onClick={() => (onClear(), onClose())}>
          Clear
        </button>
        <button type="button" className="ln-btn ln-btn-sm" onClick={onDone}>
          Done
        </button>
      </div>
    </div>
  );
}

/** The days of study, one always left. */
function StudyDays({ off, onChange, legend = "Days you study" }: { readonly off: readonly number[]; readonly onChange: (off: readonly number[]) => void; readonly legend?: string }) {
  return (
    <fieldset className="lc-pills">
      <legend>{legend}</legend>
      {DAYS.map(([day, short, long]) => {
        const on = !off.includes(day);
        return (
          <label key={day} className="lc-pill">
            <input type="checkbox" checked={on} disabled={on && off.length >= 6} aria-label={long} onChange={() => onChange(on ? [...off, day].sort() : off.filter((d) => d !== day))} />
            <span aria-hidden="true">{short}</span>
          </label>
        );
      })}
    </fieldset>
  );
}

// --- what was understood --------------------------------------------------------------------------------------

const NOTE: Record<PlanNote, string> = {
  past_date: "The date you wrote has passed.",
  date_too_soon: "The date you wrote is less than a week away, and a plan needs at least a week.",
  date_too_far: "The date you wrote is more than three years away, and a plan ends within three.",
  no_such_date: "The date you wrote is not in the calendar.",
  minutes_out_of_range: "A study day in a plan is between 15 minutes and 12 hours.",
};

function Check({ setup, text, picks, start, back }: { readonly setup: PlannerSetup; readonly text: string; readonly picks: PlanPicks; readonly start: Checked; readonly back: () => void }) {
  const { go, notify } = useLearn();
  const { site, client, token, signedIn } = useLearnData();
  const { got } = start;
  const id = useId();
  const now = today();
  const [draft, setDraft] = useState(start.draft);
  const [open, setOpen] = useState<readonly PlanField[]>(start.open);
  const queryClient = useQueryClient();
  const refresh = useRefresh();
  const mine = usePlannerDraft(signedIn);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);

  /** A change of a row: it is the learner's own now, no suggestion. */
  const set = (part: Partial<PlanDraft>, ...fields: PlanField[]) => {
    setDraft((d) => ({ ...d, ...part, onlyFits: part.onlyFits ?? false }));
    setOpen((o) => o.filter((f) => !fields.includes(f)));
  };
  /** Another goal: its own hours, days and subjects take the place of what is still a suggestion, never of what was said. */
  const setGoal = (templateId: string) => {
    const t = setup.templates.find((x) => x.id === templateId);
    set(
      t === undefined
        ? { template: null }
        : {
            template: t.id,
            ...(open.includes("date") ? { deadline: plusDays(now, t.days) } : {}),
            ...(open.includes("minutes") ? { dailyMinutes: t.dailyMinutes, weekendMinutes: t.weekendMinutes } : {}),
            ...(open.includes("days") ? { offDays: t.offDays } : {}),
            ...(open.includes("subjects") ? { subjects: t.subjects } : {}),
          },
      "goal",
    );
  };
  const setSubject = (subject: string, level: string | null) => {
    const others = draft.subjects.filter((p) => p.subject !== subject);
    const next = level === null ? others : [...others, { subject, level }];
    set({ subjects: setup.subjects.flatMap((s) => next.filter((p) => p.subject === s.id)) }, "subjects", "level");
  };

  const [leftOut, setLeftOut] = useState(start.leftOut);
  const aims = setup.companies ? got.companies.filter((c) => !leftOut.includes(c.slug)) : [];
  const save = async () => {
    const answer = await new PlannerApi(client).saveDraft("review", draft);
    queryClient.setQueryData<DraftState>(learnKey(site, "planner", "draft", token), { allowed: true, best: answer.best, draft: { id: answer.id, step: "review", draft, savedAt: answer.savedAt } });
    return answer.id;
  };
  /** The companies ticked join those the learner aims for: a plan takes its company problems from there. Returns what to say of those that could not be added. */
  const aim = async () => {
    const missed: string[] = [];
    for (const c of aims) {
      try {
        await client.setTarget(c.slug, true);
      } catch {
        missed.push(c.name);
      }
    }
    return missed.length === 0 ? "" : `${missed.join(", ")} could not be added to the companies you aim for. You can add them in Companies.`;
  };
  const wait = () => {
    writeKept(site, { text, picks, got, draft, open, leftOut });
    go(`signin?next=${encodeURIComponent("plan/ask")}`);
  };
  const create = useMutation({
    mutationFn: async () => {
      const missed = await aim();
      await new PlannerApi(client).create(await save());
      return missed;
    },
    onSuccess: async (missed) => {
      queryClient.setQueryData<DraftState>(learnKey(site, "planner", "draft", token), { allowed: true, best: null, draft: null });
      await refresh();
      go("plan");
      notify(missed === "" ? { tone: "ok", text: "Your plan is made. Day 1 is today." } : { tone: "info", text: `Your plan is made. ${missed}` });
    },
  });
  const steps = useMutation({
    mutationFn: async () => {
      const missed = await aim();
      await save();
      return missed;
    },
    onSuccess: (missed) => {
      go("plan/new");
      if (missed !== "") notify({ tone: "info", text: missed });
    },
  });

  const ready = dateOk(draft.deadline, now) && draft.subjects.length > 0;
  const busy = create.isPending || steps.isPending;
  const failed = create.error ?? steps.error;
  const allowed = mine.data?.allowed !== false;
  const minutes = (value: number) => [...new Set([...MINUTES, value])].sort((a, b) => a - b);
  return (
    <div className="pa-check">
      <header className="pa-check-head">
        <div className="pa-wrote">
          {text.trim() === "" ? <p className="ln-faint">You chose below the box and wrote nothing.</p> : <blockquote>{text}</blockquote>}
          <button type="button" className="ln-btn ln-btn-sm" onClick={back}>
            Change what I wrote
          </button>
        </div>
        <p className="pa-us" aria-hidden="true">
          <MarkP size={28} />
          Parikshaa
        </p>
        <h1 className="ln-page-h1" ref={heading} tabIndex={-1}>
          {got.understood ? "Here is what I understood" : "Tell me a little more"}
        </h1>
        <p className="lc-sub">
          {got.understood
            ? open.length === 0
              ? "Change anything that is not right."
              : "Change anything that is not right. What you did not say is marked, with a suggestion in its place."
            : "I found no goal, date or time in what you wrote. Every row below is a suggestion: change what does not fit, or write it another way."}
        </p>
        {got.readBy === "ai" ? (
          <p className="pa-by">
            <Sparkles aria-hidden="true" />
            Read by the AI tutor, for {plural(got.credits, "credit")}. It can be wrong: check each row.
          </p>
        ) : got.aiMissed ? (
          <p className="pa-by">The AI tutor could not read this, so the site's own rules did. No credits were used.</p>
        ) : null}
      </header>

      <div className="pa-grid">
        <section className="ln-card pa-rows" aria-label="Your plan's details">
          <Row label="Goal" ask={open.includes("goal") ? "What is it for?" : null}>
            <select className="ln-input" aria-label="Goal" value={draft.template ?? ""} onChange={(e) => setGoal(e.target.value)}>
              {setup.templates.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
              <option value="">My own goal</option>
            </select>
          </Row>
          <Row label="Ready by" ask={open.includes("date") ? "When do you want to be ready?" : null} note={open.includes("date") ? got.notes.filter((n) => n !== "minutes_out_of_range").map((n) => NOTE[n])[0] : undefined}>
            <input className="ln-input" type="date" aria-label="Ready by" min={plusDays(now, FIRST)} max={plusDays(now, LAST)} value={draft.deadline ?? ""} onChange={(e) => set({ deadline: e.target.value === "" ? null : e.target.value }, "date")} />
            {dateOk(draft.deadline, now) ? (
              <span className="ln-faint">{plural(daysFrom(now, draft.deadline!), "day")} from today</span>
            ) : (
              <span role="alert" className="pa-wrong">
                Pick a date at least a week from now, and within three years.
              </span>
            )}
          </Row>
          <Row label="Time a day" ask={open.includes("minutes") ? "How long can you study on a day?" : null} note={open.includes("minutes") && got.notes.includes("minutes_out_of_range") ? NOTE.minutes_out_of_range : undefined}>
            <select className="ln-input" aria-label="Time a day" value={draft.dailyMinutes} onChange={(e) => set({ dailyMinutes: Number(e.target.value) }, "minutes")}>
              {minutes(draft.dailyMinutes).map((m) => (
                <option key={m} value={m}>
                  {duration(m)}
                </option>
              ))}
            </select>
            <select className="ln-input" aria-label="Time on Saturday and Sunday" value={draft.weekendMinutes ?? ""} onChange={(e) => set({ weekendMinutes: e.target.value === "" ? null : Number(e.target.value) }, "minutes")}>
              <option value="">Same at the weekend</option>
              {minutes(draft.weekendMinutes ?? 60).map((m) => (
                <option key={m} value={m}>
                  {duration(m)} at the weekend
                </option>
              ))}
            </select>
          </Row>
          <Row label="Days" ask={open.includes("days") ? "Which days do you study?" : null}>
            <StudyDays off={draft.offDays} onChange={(offDays) => set({ offDays }, "days")} />
          </Row>
          <Row label="Subjects" ask={open.includes("subjects") ? "What do you want to study, and from where?" : open.includes("level") ? "Where do you want to start?" : null}>
            <ul className="pa-subjects">
              {setup.subjects.map((s) => {
                const level = draft.subjects.find((p) => p.subject === s.id)?.level;
                return (
                  <li key={s.id}>
                    <label className="pa-subject">
                      <input type="checkbox" checked={level !== undefined} onChange={() => setSubject(s.id, level === undefined ? s.levels[0]!.id : null)} />
                      {s.name}
                    </label>
                    {level === undefined ? null : (
                      <select className="ln-input" aria-label={`Where to start in ${s.name}`} value={level} onChange={(e) => setSubject(s.id, e.target.value)}>
                        {s.levels.map((l) => (
                          <option key={l.id} value={l.id}>
                            {l.label}
                          </option>
                        ))}
                      </select>
                    )}
                  </li>
                );
              })}
            </ul>
            {draft.subjects.length === 0 ? (
              <span role="alert" className="pa-wrong">
                Choose at least one subject.
              </span>
            ) : null}
          </Row>
          {setup.codeLangs.length < 2 ? null : (
            <Row label="Code language" ask={open.includes("language") ? "Which language will you code in?" : null}>
              <select className="ln-input" aria-label="Code language" value={draft.codeLang ?? ""} onChange={(e) => set({ codeLang: e.target.value as PlanDraft["codeLang"] }, "language")}>
                {setup.codeLangs.map((l) => (
                  <option key={l} value={l}>
                    {LANG_WORD[l]}
                  </option>
                ))}
              </select>
            </Row>
          )}
          {got.companies.length === 0 ? null : (
            <Row label="Companies" ask={null}>
              {setup.companies ? (
                <>
                  {got.companies.map((c) => (
                    <label key={c.slug} className="pa-subject">
                      <input type="checkbox" checked={!leftOut.includes(c.slug)} onChange={(e) => setLeftOut(e.target.checked ? leftOut.filter((x) => x !== c.slug) : [...leftOut, c.slug])} />
                      {c.name}
                    </label>
                  ))}
                  <span className="ln-faint">The last part of your plan takes in problems asked there, where the time allows.</span>
                </>
              ) : (
                <>
                  <span>{got.companies.map((c) => c.name).join(", ")}</span>
                  <span className="ln-faint">The plan does not choose problems by company. Practice lists the problems each one asks.</span>
                </>
              )}
            </Row>
          )}
          {setup.note === "" ? null : <p className="ln-faint pa-note">{setup.note}</p>}
        </section>

        <section className="ln-card pa-preview" aria-labelledby={`${id}-preview`}>
          <h2 className="ln-h3" id={`${id}-preview`}>
            Your plan would be
          </h2>
          {ready ? <Preview draft={draft} companies={aims.map((c) => c.slug)} now={now} change={(part) => set(part, ...("deadline" in part ? (["date"] as const) : "dailyMinutes" in part ? (["minutes"] as const) : []))} /> : <p className="ln-faint">Set the rows marked in red to see it.</p>}
          {mine.data?.draft === null || mine.data === undefined ? null : <p className="ln-faint">This takes the place of the unfinished plan you saved.</p>}
          {!allowed ? (
            <p className="ln-notice ln-notice-info">A study plan comes with Plus on this site.</p>
          ) : (
            <button type="button" className="ln-btn ln-btn-pri pa-create" disabled={!ready || busy} onClick={() => (signedIn ? create.mutate() : wait())}>
              {create.isPending ? "Making your plan…" : signedIn ? "Create my plan" : "Sign in to create my plan"}
            </button>
          )}
          {signedIn ? null : <p className="ln-faint">What you wrote stays in this tab while you sign in.</p>}
          {failed === null ? null : (
            <p role="alert" className="ln-notice ln-notice-error">
              {saidBy(failed)}
            </p>
          )}
          {allowed ? (
            <button type="button" className="ln-btn ln-btn-ghost" disabled={!ready || busy} onClick={() => (signedIn ? steps.mutate() : wait())}>
              Set it up step by step
            </button>
          ) : null}
        </section>
      </div>
    </div>
  );
}

/** One part of the plan; `ask`: nobody said it, so its question is asked and what stands there is a suggestion. */
function Row({ label, ask, note, children }: { readonly label: string; readonly ask: string | null; readonly note?: string | undefined; readonly children: ReactNode }) {
  return (
    <div className={ask === null ? "pa-row" : "pa-row pa-asked"} role="group" aria-label={label}>
      <div className="pa-row-head">
        <b>{label}</b>
        {ask === null ? null : <span className="ln-badge pa-badge">Not said: a suggestion</span>}
      </div>
      {note === undefined ? null : <p className="pa-wrong">{note}</p>}
      {ask === null ? null : <p className="pa-q">{ask}</p>}
      <div className="pa-row-main">{children}</div>
    </div>
  );
}

function Preview({ draft, companies, now, change }: { readonly draft: PlanDraft; readonly companies: readonly string[]; readonly now: string; readonly change: (part: Partial<PlanDraft>) => void }) {
  const { textLang } = useTextLang();
  const settled = useDebounced(draft, 400);
  const view = useLearnQuery(["planner", "ask-preview", textLang, JSON.stringify(settled), companies.join()], (c) => new PlannerApi(c).askPreview(settled, companies, textLang), { session: false, keepAt: 3, staleTime: 60_000 });
  if (view.isPending) return <Loading />;
  if (view.isError) return <Failed error={view.error} onRetry={() => void view.refetch()} retrying={view.isFetching} headingLevel={3} />;
  const { estimate: e, subjects } = view.data;
  const stale = settled !== draft || view.isPlaceholderData;
  const done = subjects.reduce((n, s) => n + s.done, 0);
  if (e.tasks === 0) return <p>Nothing is left to plan: {done > 0 ? "you have finished all of this already. " : ""}choose another subject or level.</p>;
  const late = e.minutesToFit !== null || e.tasksThatFit !== null;
  return (
    <div className="pa-plan" aria-busy={stale}>
      <dl className="pa-facts">
        <div>
          <dt>{draft.onlyFits || !late ? "Ends on" : "Would end on"}</dt>
          <dd>{fullDay(e.finishOn)}</dd>
        </div>
        <div>
          <dt>Days</dt>
          <dd>{(daysFrom(e.startOn, e.finishOn) + 1).toLocaleString("en-IN")}</dd>
        </div>
        <div>
          <dt>Study time</dt>
          <dd>{duration(e.minutes)}</dd>
        </div>
        <div>
          <dt>Tasks</dt>
          <dd>{e.tasks.toLocaleString("en-IN")}</dd>
        </div>
      </dl>
      <div role="status">
        {!late ? (
          <p className="pa-fits">It fits before {fullDay(e.deadline)}.</p>
        ) : draft.onlyFits ? (
          <p className="pa-short">Only what fits before {fullDay(e.deadline)} is in this plan. The rest is left out.</p>
        ) : (
          <p className="pa-short">
            <b>The time is too short.</b> At {duration(draft.dailyMinutes)} a day this ends {plural(daysFrom(e.deadline, e.finishOn), "day")} after {fullDay(e.deadline)}.
          </p>
        )}
      </div>
      {!late || draft.onlyFits ? (
        draft.onlyFits ? (
          <button type="button" className="ln-btn ln-btn-sm" onClick={() => change({ onlyFits: false })}>
            <Close aria-hidden="true" />
            Plan all of it instead
          </button>
        ) : null
      ) : (
        <div className="pa-ways" role="group" aria-label="Ways to make it fit">
          {e.minutesToFit === null || e.minutesToFit > 720 ? null : (
            <button type="button" className="ln-btn ln-btn-sm" onClick={() => change({ dailyMinutes: e.minutesToFit!, weekendMinutes: null })}>
              Study {duration(e.minutesToFit)} a day
            </button>
          )}
          {e.finishOn > plusDays(now, LAST) ? null : (
            <button type="button" className="ln-btn ln-btn-sm" onClick={() => change({ deadline: e.finishOn })}>
              Move the date to {shortDay(e.finishOn)}
            </button>
          )}
          {e.tasksThatFit === null || e.tasksThatFit === 0 ? null : (
            <button type="button" className="ln-btn ln-btn-sm" onClick={() => change({ onlyFits: true })}>
              Plan only the {plural(e.tasksThatFit, "task")} that fit
            </button>
          )}
        </div>
      )}
      {e.companies.length === 0 ? null : <p className="ln-faint">{plural(e.companies.length, "of the tasks is a problem", "of the tasks are problems")} asked at the companies you aim for, in the last part.</p>}
      <h3 className="pa-covers-h">What it covers</h3>
      <ul className="pa-covers">
        {subjects.map((s) => (
          <li key={s.id}>
            <b>{s.name}</b> <span className="ln-faint">{s.level}</span>
            <ul>
              {s.sections.map((x) => (
                <li key={x.title}>
                  <span>{x.title}</span>
                  <span className="lc-task-time">{duration(x.minutes)}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      {done === 0 ? null : <p className="ln-faint">{plural(done, "item")} you finished already {done === 1 ? "is" : "are"} left out.</p>}
    </div>
  );
}
