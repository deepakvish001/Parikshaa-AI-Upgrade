import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode, type RefObject } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Empty, useMedia } from "@parikshaa/brand/kit";
import { MarkP } from "@parikshaa/brand/react";
import type { PlanDraft, PlanField, PlannerSetup, PlanPicks, PlanSpan, PlanUnderstanding } from "@parikshaa/core/browser";
import { ArrowUp, CalendarDays, CalendarOff, Clock, CodeXml, Layers, Repeat, SlidersHorizontal, Sparkles, Target, X, type LucideIcon } from "lucide-react";
import { PlannerApi, usePlannerDraft, usePlannerSetup, type DraftState } from "./api-planner.ts";
import { Bar } from "./box.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, learnKey, Loading, Offline, useDebounced, useLearnData, useLearnQuery, useOnline, waitingForNetwork } from "./data.tsx";
import { changeOf, daysChange, goalChange, goalOf, LANG_WORD, nextOf, ownGoal, QUESTION, saidByPicks, sayFrom, tell, weekChange, type Asked, type Change } from "./plan-chat.ts";
import { daysFrom, duration, fullDay, plural, plusDays, saidBy, shortDay, today, useRefresh } from "./planner-parts.tsx";
import { ideaLook } from "./prep-list.tsx";
import { byParts, DAY_NAMES, daysWord, draftOfWeek, FROM_MONDAY, hours, hoursOrNone, spanWord, Stepper, WeekTimes, weekOfDraft, weekWord, type Days } from "./prep-time.tsx";
import type { Tone } from "./screens.ts";
import { useTextLang } from "./text-lang.ts";
import "./planner-ask.css";

/**
 * A new prep, as in the approved mock (docs/learn/mock-v7, `#new-prep`): one box in the middle of the page and the
 * site's own ideas under it. The learner writes what they are preparing for, or sets the chips in the box; the API says
 * what it understood (`POST /planner/ask`), read back in the thread; what nobody said is asked, one thing at a time, with
 * quick answers and a way to say one's own; then the prep it would make, with what it covers and when it ends, and
 * "Create my prep". Everything can be changed by writing again or on a chip. Open signed out: only creating asks to sign
 * in, and the conversation waits in this tab. The words and the ideas are the site's.
 */

const LETTERS = 2_000;
const FIRST = 6;
const LAST = 1_095;
const dateOk = (day: string | null | undefined, now: string): day is string => day !== null && day !== undefined && day >= plusDays(now, FIRST) && day <= plusDays(now, LAST);

type ChipId = "goal" | "date" | "minutes" | "days" | "language" | "topics" | "off";
const CHIPS: Readonly<Record<ChipId, { readonly name: string; readonly icon: LucideIcon; readonly tone: Tone }>> = {
  goal: { name: "Goal", icon: Target, tone: "blue" },
  date: { name: "Date", icon: CalendarDays, tone: "red" },
  minutes: { name: "Time", icon: Clock, tone: "gold" },
  days: { name: "Days", icon: Repeat, tone: "green" },
  language: { name: "Language", icon: CodeXml, tone: "violet" },
  topics: { name: "Topics", icon: Layers, tone: "sky" },
  off: { name: "Days off", icon: CalendarOff, tone: "pink" },
};
const DATES = [
  [14, "In 2 weeks"],
  [30, "In a month"],
  [60, "In 2 months"],
  [90, "In 3 months"],
  [180, "In 6 months"],
] as const;
const TIMES = [30, 60, 90, 120, 180] as const;
const TIME_WORD = (m: number) => (m < 60 ? `${m} minutes` : m === 60 ? "1 hour" : `${m / 60} hours`);
const WEEKS = [
  [[], "Every day"],
  [[0, 6], "Weekdays"],
  [[1, 2, 3, 4, 5], "Weekends"],
  [[0], "Sundays off"],
] as const;

interface Turn {
  readonly me: string;
  readonly it: string;
  /** Who read it, when that was not the site's own rules. */
  readonly by: string | null;
}
interface Talk {
  readonly turns: readonly Turn[];
  readonly draft: PlanDraft;
  readonly open: readonly PlanField[];
  readonly companies: PlanUnderstanding["companies"];
  /** The companies unticked, by address. */
  readonly leftOut: readonly string[];
}

// --- what a visitor wrote, kept in this tab while they sign in, and only then --------------------------------

const keptKey = (site: string) => `parikshaa.learn.${site}.new-prep`;
function readKept(site: string): Talk | null {
  try {
    const kept = JSON.parse(sessionStorage.getItem(keptKey(site)) ?? "null") as Talk | null;
    return kept !== null && Array.isArray(kept.turns) && Array.isArray(kept.draft.subjects) && Array.isArray(kept.open) && Array.isArray(kept.companies) && Array.isArray(kept.leftOut) ? kept : null;
  } catch {
    return null;
  }
}
function writeKept(site: string, kept: Talk | null) {
  try {
    if (kept === null) sessionStorage.removeItem(keptKey(site));
    else sessionStorage.setItem(keptKey(site), JSON.stringify(kept));
  } catch {
    // A browser that keeps nothing: the learner writes it again.
  }
}

export function PlanAskPage() {
  const setup = usePlannerSetup();
  const online = useOnline();
  if (waitingForNetwork(setup)) return <Offline waiting />;
  if (setup.isPending) return <Loading shape="cards" />;
  if (setup.isError) return <Failed error={setup.error} onRetry={() => void setup.refetch()} retrying={setup.isFetching} />;
  if (setup.data.subjects.length === 0) {
    return <Empty title="Preps are on their way" body="A prep needs published content, and this site has none for it yet." action={<ScreenLink to="courses" className="ln-btn">Browse the courses</ScreenLink>} />;
  }
  return (
    <>
      {online ? null : <Offline />}
      <NewPrep setup={setup.data} />
    </>
  );
}

const toFoot = () => window.scrollTo({ top: document.documentElement.scrollHeight });

function NewPrep({ setup }: { readonly setup: PlannerSetup }) {
  const { site, client, signedIn } = useLearnData();
  const now = today();
  // The home page's form sends its words in the address; they are put in the box and taken out of it.
  const [text, setText] = useState(() => sayFrom(window.location.search));
  useEffect(() => {
    const url = new URL(window.location.href);
    if (!url.searchParams.has("say")) return;
    url.searchParams.delete("say");
    window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
  }, []);
  const [picks, setPicks] = useState<PlanPicks>({});
  const [talk, setTalk] = useState<Talk | null>(() => readKept(site));
  // Signed in: what waited is on the page again, so the tab keeps it no more.
  useEffect(() => {
    if (signedIn) writeKept(site, null);
  }, [signedIn, site]);
  const [chip, setChip] = useState<ChipId | null>(null);
  const [withAi, setWithAi] = useState(true);
  const ai = useLearnQuery(["planner", "ask-who"], (c) => new PlannerApi(c).askWho()).data?.ai ?? null;
  const box = useRef<HTMLTextAreaElement>(null);
  const mouse = useMedia("(hover: hover) and (pointer: fine)");
  useEffect(() => {
    // A phone's keyboard would cover the page: there the box waits for a touch.
    if (mouse) box.current?.focus({ preventScroll: true });
  }, [mouse, talk?.turns.length]);

  const ask = (open: readonly PlanField[]) => {
    const next = nextOf(open);
    return next === null ? "Here is your prep." : QUESTION[next];
  };
  const send = useMutation({
    mutationFn: ({ said }: { readonly said: string; readonly me: string }) => new PlannerApi(client).ask(said, talk === null ? picks : {}, ai !== null && withAi),
    onSuccess: (got, { said, me }) => {
      const by = got.readBy === "ai" ? `Read by the AI tutor, for ${plural(got.credits, "credit")}. It can be wrong.` : got.aiMissed ? "The AI tutor could not read this, so the site's own rules did. No credits were used." : null;
      if (talk === null) {
        const own = ownGoal(said, got);
        const week = got.draft.dayMinutes === undefined ? {} : draftOfWeek(weekOfDraft(got.draft));
        const draft = { ...got.draft, ...week, ...(own === null ? {} : { name: own }) };
        const missing = own === null ? got.missing : got.missing.filter((f) => f !== "goal");
        const fields = (["goal", "date", "minutes", "days", "subjects", "language"] as const).filter((f) => !missing.includes(f));
        const read = tell(setup, draft, fields, { spans: true, notes: got.notes });
        setTalk({ turns: [{ me, it: `${got.understood || read !== "" ? read : "I found no goal, date or time in that."} ${ask(missing)}`.trim(), by }], draft, open: missing, companies: got.companies, leftOut: [] });
      } else {
        const { change, fields } = changeOf(said, got, talk.draft);
        const more = got.companies.filter((c) => !talk.companies.some((x) => x.slug === c.slug));
        const read = [tell(setup, { ...talk.draft, ...change }, fields, { notes: got.notes }), more.length === 0 ? "" : `${more.map((c) => c.name).join(", ")} noted.`].filter((x) => x !== "").join(" ");
        const open = talk.open.filter((f) => !fields.includes(f));
        setTalk({ ...talk, draft: { ...talk.draft, ...change, onlyFits: true }, open, companies: [...talk.companies, ...more], turns: [...talk.turns, { me, it: read === "" ? `I did not catch that. ${nextOf(open) === null ? "You can change the goal, date, time, days, language or topics." : ask(open)}` : `${read} ${ask(open)}`, by }] });
      }
      setText("");
      setPicks({});
    },
  });
  // What was just said, and what it came to, is over the box at the foot of the page.
  const turns = (talk?.turns.length ?? 0) + (send.isPending && talk !== null ? 1 : 0);
  useEffect(() => {
    if (turns > 0) toFoot();
  }, [turns]);
  /** A chip or a quick answer in the thread: it is said as the learner's own words, and nobody has to read it. */
  const set = (me: string, change: Change, fields: readonly PlanField[]) => {
    if (talk === null) return;
    const draft = { ...talk.draft, ...change, onlyFits: change.onlyFits ?? true };
    const open = talk.open.filter((f) => !fields.includes(f));
    setTalk({ ...talk, draft, open, turns: [...talk.turns, { me, it: `${tell(setup, draft, fields, { spans: change.spans !== undefined })} ${ask(open)}`.trim(), by: null }] });
  };

  const picked = Object.values(picks).some((p) => p !== undefined);
  const badDate = picks.deadline !== undefined && !dateOk(picks.deadline, now);
  const [empty, setEmpty] = useState(false);
  const submit = (event?: FormEvent) => {
    event?.preventDefault();
    if (send.isPending) return;
    if (badDate) return setChip("date");
    const said = text.trim();
    if (said === "" && (talk !== null || !picked)) {
      setEmpty(true);
      box.current?.focus();
      return;
    }
    setChip(null);
    send.mutate({ said, me: said === "" ? saidByPicks(setup, picks) : picked ? `${said} (${saidByPicks(setup, picks)})` : said });
  };
  const asked = talk === null ? null : nextOf(talk.open);
  const shared = { setup, now, picks, setPicks: (part: PlanPicks) => (setEmpty(false), setPicks({ ...picks, ...part })), talk, set, close: () => setChip(null) };
  const composer = (
    <Composer
      setup={setup}
      box={box}
      text={text}
      onText={(value) => (setEmpty(false), setText(value))}
      placeholder={talk === null ? setup.ask.placeholder : "Change anything, or add a topic"}
      up={talk !== null}
      busy={send.isPending}
      ready={text.trim() !== "" || (talk === null && picked)}
      onSubmit={submit}
      said={empty ? "Write what you are preparing for, or choose something in the box." : send.isError ? saidBy(send.error) : text.length >= LETTERS - 200 ? `${text.length.toLocaleString("en-IN")} of ${LETTERS.toLocaleString("en-IN")} letters` : null}
      wrong={empty || send.isError}
      chip={chip}
      onChip={setChip}
      valueOf={(id) => chipValue(id, setup, picks, talk)}
      picker={chip === null ? null : <Picker key={chip} id={chip} {...shared} />}
    >
      {ai === null ? null : (
        <label className="pa-ai">
          <input type="checkbox" checked={withAi} onChange={(e) => setWithAi(e.target.checked)} />
          <Sparkles aria-hidden="true" />
          <span>Let the AI tutor read this, for {plural(ai.credits, "credit")}. If it cannot, no credits are used.</span>
        </label>
      )}
    </Composer>
  );
  if (talk === null) {
    return (
      <div className="pa-chat">
        <h1 className="pa-h" id="pa-h">
          {setup.ask.heading}
        </h1>
        {composer}
        {setup.ask.examples.length === 0 ? null : (
          <ul className="pl-ideas pa-ideas" aria-label="Ideas to start from">
            {setup.ask.examples.map((e) => {
              const { icon: Icon, tone } = ideaLook(`${e.title} ${e.text}`);
              return (
                <li key={e.title}>
                  <button type="button" className={`vk-tint pl-idea ln-tone ln-t-${tone}`} disabled={send.isPending} onClick={() => (setChip(null), send.mutate({ said: e.text, me: e.text }))}>
                    <Icon aria-hidden="true" />
                    <span>{e.text}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        <Steps />
      </div>
    );
  }
  return (
    <div className="pa-chat pa-thread">
      <h1 className="ln-sr">New prep</h1>
      <div className="pa-turns" role="log" aria-label="What you said and what I understood">
        {talk.turns.map((turn, i) => (
          <div key={i} className="pa-turn">
            <p className="pa-me">{turn.me}</p>
            <div className="pa-it">
              <MarkP size={28} />
              <div>
                <p>{turn.it}</p>
                {turn.by === null ? null : <p className="pa-by">{turn.by}</p>}
              </div>
            </div>
          </div>
        ))}
        {send.isPending ? (
          <div className="pa-turn">
            <p className="pa-me">{send.variables.me}</p>
            <div className="pa-it">
              <MarkP size={28} />
              <p>Reading what you wrote…</p>
            </div>
          </div>
        ) : null}
      </div>
      {send.isPending ? null : asked !== null ? (
        <Quick asked={asked} {...shared} own={() => setChip(asked)} rest={() => set("Suggest the rest", {}, talk.open)} />
      ) : (
        <Ready setup={setup} talk={talk} now={now} set={set} setTalk={setTalk} />
      )}
      <div className="pa-stick">
        {composer}
        <button type="button" className="mt-link pa-over" onClick={() => (setTalk(null), setPicks({}), setText(talk.turns[0]?.me ?? ""))}>
          Start over
        </button>
      </div>
    </div>
  );
}

/** The step-by-step way, for who would rather be asked page by page, or left it half done. */
function Steps() {
  const { signedIn } = useLearnData();
  const saved = usePlannerDraft(signedIn).data?.draft ?? null;
  return (
    <p className="pa-other">
      <ScreenLink to={signedIn ? "plan/new" : `signin?next=${encodeURIComponent("plan/new")}`} className="mt-link">
        {saved === null ? "Set it up step by step" : "Continue your unfinished prep"}
      </ScreenLink>
    </p>
  );
}

// --- the box ------------------------------------------------------------------------------------------------

/** What a chip shows once it is chosen or was said; null while it is only its name. */
function chipValue(id: ChipId, setup: PlannerSetup, picks: PlanPicks, talk: Talk | null): string | null {
  const names = (subjects: PlanDraft["subjects"]) => (subjects.length === 1 ? (setup.subjects.find((s) => s.id === subjects[0]!.subject)?.name ?? null) : plural(subjects.length, "topic"));
  if (talk === null) {
    if (id === "goal") return picks.name ?? setup.templates.find((t) => t.id === picks.template)?.name ?? null;
    if (id === "date") return picks.deadline === undefined || picks.deadline === "" ? null : shortDay(picks.deadline);
    if (id === "minutes") return picks.dayMinutes !== undefined ? weekWord(picks.dayMinutes) : picks.dailyMinutes === undefined ? null : `${hours(picks.dailyMinutes)} a day`;
    if (id === "days") return picks.offDays !== undefined ? daysWord(picks.offDays) : picks.dayMinutes === undefined ? null : daysWord(offOf(picks.dayMinutes));
    if (id === "language") return picks.codeLang === undefined ? null : LANG_WORD[picks.codeLang];
    if (id === "topics") return picks.subjects === undefined ? null : names(picks.subjects);
    return offWord(picks.spans);
  }
  const { draft, open } = talk;
  if (id === "topics") return open.includes("subjects") ? null : names(draft.subjects);
  if (id === "off") return offWord(draft.spans);
  if (open.includes(id)) return null;
  if (id === "goal") return goalOf(setup, draft);
  if (id === "date") return draft.deadline === null ? null : shortDay(draft.deadline);
  if (id === "language") return draft.codeLang === null ? null : LANG_WORD[draft.codeLang];
  const week = weekOfDraft(draft);
  return id === "days" ? daysWord(offOf(week)) : new Set(week.filter((m) => m > 0)).size === 1 ? `${hours(week.find((m) => m > 0)!)} a day` : weekWord(week);
}
const offOf = (days: Days): readonly number[] => days.flatMap((m, d) => (m === 0 ? [d] : []));
const offWord = (spans: readonly PlanSpan[] | undefined): string | null => (spans === undefined || spans.length === 0 ? null : spans.length === 1 ? `Off ${spanWord(spans[0]!)}` : `${spans.length} breaks`);

function Composer({
  setup,
  box,
  text,
  onText,
  placeholder,
  up,
  busy,
  ready,
  onSubmit,
  said,
  wrong,
  chip,
  onChip,
  valueOf,
  picker,
  children,
}: {
  readonly setup: PlannerSetup;
  readonly box: RefObject<HTMLTextAreaElement | null>;
  readonly text: string;
  readonly onText: (text: string) => void;
  readonly placeholder: string;
  /** Its picker opens over the box, which stands at the foot of the page. */
  readonly up: boolean;
  readonly busy: boolean;
  readonly ready: boolean;
  readonly onSubmit: (event?: FormEvent) => void;
  readonly said: string | null;
  readonly wrong: boolean;
  readonly chip: ChipId | null;
  readonly onChip: (chip: ChipId | null) => void;
  readonly valueOf: (chip: ChipId) => string | null;
  readonly picker: ReactNode;
  readonly children: ReactNode;
}) {
  const id = useId();
  const frame = useRef<HTMLFormElement>(null);
  // A press outside the box closes its picker.
  useEffect(() => {
    if (chip === null) return;
    const away = (event: PointerEvent) => {
      if (!(event.target instanceof Node) || frame.current?.contains(event.target) !== true) onChip(null);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [chip, onChip]);
  const onKey = (event: KeyboardEvent) => {
    // Enter sends; Shift and Enter is a new line; Enter that ends a word of an input method is only that.
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    onSubmit();
  };
  const chips = (Object.keys(CHIPS) as ChipId[]).filter((c) => c !== "language" || setup.codeLangs.length > 1);
  return (
    <form
      className={up ? "pa-box pa-up" : "pa-box"}
      ref={frame}
      onSubmit={onSubmit}
      onBlur={(event) => {
        // The keyboard went on past the box: its picker closes behind it.
        if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) onChip(null);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || chip === null) return;
        event.stopPropagation();
        onChip(null);
        document.getElementById(`${id}-${chip}`)?.focus();
      }}
    >
      <div className="pa-frame">
        <textarea ref={box} className="pa-text" rows={1} maxLength={LETTERS} value={text} placeholder={placeholder} aria-label={up ? "Your message" : setup.ask.heading} aria-describedby={said === null ? undefined : `${id}-said`} aria-invalid={wrong || undefined} onChange={(e) => onText(e.target.value)} onKeyDown={onKey} />
        <div className="pa-foot">
          <div className="pa-chips" role="group" aria-label="Choose instead of writing">
            {chips.map((c) => {
              const { name, icon: Icon, tone } = CHIPS[c];
              const value = valueOf(c);
              return (
                <button key={c} type="button" id={`${id}-${c}`} className={`pa-chip ln-tone ln-t-${tone}${value === null ? "" : " pa-on"}`} aria-expanded={chip === c} aria-label={value === null ? name : `${name}: ${value}`} onClick={() => onChip(chip === c ? null : c)}>
                  <Icon aria-hidden="true" />
                  <span>{value ?? name}</span>
                </button>
              );
            })}
          </div>
          <button type="submit" className="pa-send" aria-label={busy ? "Reading what you wrote" : "Send"} disabled={busy || !ready}>
            <ArrowUp aria-hidden="true" />
          </button>
        </div>
        {picker}
      </div>
      {said === null ? null : (
        <p className={wrong ? "pa-said pa-wrong" : "pa-said"} id={`${id}-said`} role={wrong ? "alert" : undefined}>
          {said}
        </p>
      )}
      {children}
    </form>
  );
}

// --- a chip's choices -----------------------------------------------------------------------------------------

interface Shared {
  readonly setup: PlannerSetup;
  readonly now: string;
  readonly picks: PlanPicks;
  readonly setPicks: (part: PlanPicks) => void;
  readonly talk: Talk | null;
  readonly set: (me: string, change: Change, fields: readonly PlanField[]) => void;
  readonly close: () => void;
}

/** What each quick answer does: before the first message it is a chip's choice; in the thread, a turn of its own. */
function choicesOf(field: Asked, { setup, now, picks, setPicks, talk, set, close }: Shared): readonly { readonly name: string; readonly on: boolean; readonly take: () => void }[] {
  const draft = talk?.draft;
  const said = (f: PlanField) => talk !== null && !talk.open.includes(f);
  const act = (me: string, part: PlanPicks, change: () => Change, fields: readonly PlanField[]) => () => {
    if (talk === null) setPicks(part);
    else set(me, change(), fields);
    close();
  };
  if (field === "goal")
    return setup.templates.map((t) => ({
      name: t.name,
      on: talk === null ? picks.template === t.id : said("goal") && draft!.name === undefined && draft!.template === t.id,
      take: act(t.name, { template: t.id, name: undefined }, () => goalChange(setup, talk!.open, t.id, (days) => plusDays(now, days)), ["goal"]),
    }));
  if (field === "date") return DATES.map(([days, name]) => ({ name, on: (talk === null ? picks.deadline : said("date") ? draft!.deadline : null) === plusDays(now, days), take: act(name, { deadline: plusDays(now, days) }, () => ({ deadline: plusDays(now, days) }), ["date"]) }));
  if (field === "minutes")
    return TIMES.map((m) => ({
      name: TIME_WORD(m),
      on: talk === null ? picks.dailyMinutes === m : said("minutes") && weekOfDraft(draft!).every((x) => x === 0 || x === m),
      take: act(`${TIME_WORD(m)} a day`, { dailyMinutes: m, dayMinutes: undefined }, () => ({ dailyMinutes: m, weekendMinutes: null, dayMinutes: undefined }), ["minutes"]),
    }));
  if (field === "days")
    return WEEKS.map(([off, name]) => ({
      name,
      on: (talk === null ? picks.offDays : said("days") ? offOf(weekOfDraft(draft!)) : undefined)?.join() === off.join(),
      take: act(name, picks.dayMinutes === undefined ? { offDays: off } : { dayMinutes: picks.dayMinutes.map((m, d) => ((off as readonly number[]).includes(d) ? 0 : m === 0 ? 60 : m)) }, () => daysChange(draft!, off), ["days"]),
    }));
  return setup.codeLangs.map((l) => ({ name: LANG_WORD[l], on: (talk === null ? picks.codeLang : said("language") ? draft!.codeLang : null) === l, take: act(LANG_WORD[l], { codeLang: l }, () => ({ codeLang: l }), ["language"]) }));
}

function Quick({ asked, own, rest, ...shared }: Shared & { readonly asked: Asked; readonly own: () => void; readonly rest: () => void }) {
  return (
    <div className="pa-quick" role="group" aria-label={QUESTION[asked]}>
      {choicesOf(asked, shared).map((c) => (
        <button key={c.name} type="button" className="ln-btn ln-btn-sm" onClick={c.take}>
          {c.name}
        </button>
      ))}
      {asked === "language" ? null : (
        <button type="button" className="ln-btn ln-btn-sm" onClick={own}>
          <SlidersHorizontal aria-hidden="true" />
          Custom
        </button>
      )}
      <button type="button" className="ln-btn ln-btn-sm ln-btn-ghost" onClick={rest}>
        Suggest the rest
      </button>
    </div>
  );
}

function Picker({ id, ...shared }: Shared & { readonly id: ChipId }) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const all = panel.current?.querySelectorAll<HTMLElement>("button:not(:disabled), input, select");
    (panel.current?.querySelector<HTMLElement>('[aria-pressed="true"]') ?? all?.[0])?.focus({ preventScroll: true });
  }, []);
  const quick = id === "topics" || id === "off" ? [] : choicesOf(id, shared);
  return (
    <div ref={panel} className="pa-picker" role="group" aria-label={CHIPS[id].name}>
      {quick.length === 0 ? null : (
        <div className="pa-options">
          {quick.map((c) => (
            <button key={c.name} type="button" className="ln-btn ln-btn-sm" aria-pressed={c.on} onClick={c.take}>
              {c.name}
            </button>
          ))}
        </div>
      )}
      {id === "goal" ? <OwnGoal {...shared} /> : id === "date" ? <OwnDate {...shared} /> : id === "minutes" ? <OwnTime {...shared} /> : id === "days" ? <OwnDays {...shared} /> : id === "topics" ? <Topics {...shared} /> : id === "off" ? <DaysOff {...shared} /> : null}
    </div>
  );
}

/** Enter in a picker's own field is its button's press, never the box's Send. */
const onEnter = (act: () => void) => (event: KeyboardEvent) => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  event.stopPropagation();
  act();
};

function OwnGoal({ picks, setPicks, talk, set, close }: Shared) {
  const [name, setName] = useState((talk === null ? picks.name : talk.draft.name) ?? "");
  const take = () => {
    const own = name.trim();
    if (own === "") return;
    if (talk === null) setPicks({ name: own, template: undefined });
    else set(own, { name: own, template: null }, ["goal"]);
    close();
  };
  return (
    <div className="pa-own">
      <label className="mx-field">
        Your own goal
        <input className="ln-input" type="text" maxLength={60} value={name} placeholder="GATE CS, a startup round, a promotion" onChange={(e) => setName(e.target.value)} onKeyDown={onEnter(take)} />
      </label>
      <button type="button" className="ln-btn ln-btn-pri" disabled={name.trim() === ""} onClick={take}>
        Set
      </button>
    </div>
  );
}

function OwnDate({ now, picks, setPicks, talk, set, close }: Shared) {
  const [day, setDay] = useState((talk === null ? picks.deadline : talk.draft.deadline) ?? "");
  const [tried, setTried] = useState(false);
  const take = () => {
    if (!dateOk(day, now)) return setTried(true);
    if (talk === null) setPicks({ deadline: day });
    else set(`Ready by ${fullDay(day)}`, { deadline: day }, ["date"]);
    close();
  };
  return (
    <div className="pa-own">
      <label className="mx-field">
        Your own date
        <input className="ln-input" type="date" min={plusDays(now, FIRST)} max={plusDays(now, LAST)} value={day} onChange={(e) => (setTried(false), setDay(e.target.value))} onKeyDown={onEnter(take)} />
      </label>
      <button type="button" className="ln-btn ln-btn-pri" onClick={take}>
        Set
      </button>
      {tried ? (
        <p role="alert" className="pa-wrong">
          Pick a date at least a week from now, and within three years.
        </p>
      ) : null}
    </div>
  );
}

function OwnTime({ picks, setPicks, talk, set, close }: Shared) {
  const start = talk === null ? (picks.dayMinutes ?? Array.from({ length: 7 }, (_, d) => (picks.offDays?.includes(d) === true ? 0 : (picks.dailyMinutes ?? 60)))) : weekOfDraft(talk.draft);
  const [week, setWeek] = useState<Days>(start);
  const [each, setEach] = useState(!byParts(start));
  const take = () => {
    if (talk === null) setPicks({ dayMinutes: week, dailyMinutes: undefined, offDays: undefined });
    else set(weekWord(week), weekChange(week), ["minutes", "days"]);
    close();
  };
  return (
    <div className="pa-own pa-own-wide">
      <span className="mx-field">Your own time</span>
      <WeekTimes value={week} onChange={setWeek} each={each} onEach={setEach} />
      <button type="button" className="ln-btn ln-btn-pri" disabled={!week.some((m) => m > 0)} onClick={take}>
        Set
      </button>
    </div>
  );
}

function OwnDays({ picks, setPicks, talk, set, close }: Shared) {
  const [off, setOff] = useState<readonly number[]>(talk === null ? (picks.offDays ?? (picks.dayMinutes === undefined ? [] : offOf(picks.dayMinutes))) : offOf(weekOfDraft(talk.draft)));
  const take = () => {
    if (talk !== null) set(daysWord(off), daysChange(talk.draft, off), ["days"]);
    else if (picks.dayMinutes === undefined) setPicks({ offDays: off });
    else setPicks({ dayMinutes: picks.dayMinutes.map((m, d) => (off.includes(d) ? 0 : m === 0 ? 60 : m)) });
    close();
  };
  return (
    <div className="pa-own pa-own-wide">
      <span className="mx-field">Your own days</span>
      <div className="pa-week" role="group" aria-label="Your own days">
        {FROM_MONDAY.map((d) => (
          <button key={d} type="button" aria-pressed={!off.includes(d)} onClick={() => setOff(off.includes(d) ? off.filter((x) => x !== d) : [...off, d].sort())}>
            <span aria-hidden="true">{DAY_NAMES[d].slice(0, 3)}</span>
            <span className="ln-sr">{DAY_NAMES[d]}</span>
          </button>
        ))}
      </div>
      <button type="button" className="ln-btn ln-btn-pri" disabled={off.length >= 7} onClick={take}>
        Set
      </button>
    </div>
  );
}

function SubjectRows({ setup, value, onChange }: { readonly setup: PlannerSetup; readonly value: PlanDraft["subjects"]; readonly onChange: (subjects: PlanDraft["subjects"]) => void }) {
  const put = (subject: string, level: string | null) => {
    const others = value.filter((p) => p.subject !== subject);
    const next = level === null ? others : [...others, { subject, level }];
    onChange(setup.subjects.flatMap((s) => next.filter((p) => p.subject === s.id)));
  };
  return (
    <ul className="pa-subjects">
      {setup.subjects.map((s) => {
        const level = value.find((p) => p.subject === s.id)?.level;
        return (
          <li key={s.id}>
            <label className="pa-subject">
              <input type="checkbox" checked={level !== undefined} onChange={() => put(s.id, level === undefined ? s.levels[0]!.id : null)} />
              {s.name}
            </label>
            {level === undefined || s.levels.length < 2 ? null : (
              <select className="ln-input" aria-label={`Where to start in ${s.name}`} value={level} onChange={(e) => put(s.id, e.target.value)}>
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
  );
}

function Topics({ setup, picks, setPicks, talk, set, close }: Shared) {
  const [subjects, setSubjects] = useState<PlanDraft["subjects"]>(talk === null ? (picks.subjects ?? []) : talk.draft.subjects);
  const take = () => {
    const names = subjects.map((p) => setup.subjects.find((s) => s.id === p.subject)?.name ?? p.subject).join(", ");
    if (talk === null) setPicks({ subjects });
    else set(names, { subjects }, ["subjects", "level"]);
    close();
  };
  return (
    <div className="pa-own pa-own-wide">
      <span className="mx-field">What to study, and where to start</span>
      <SubjectRows setup={setup} value={subjects} onChange={setSubjects} />
      {setup.note === "" ? null : <p className="pa-note">{setup.note}</p>}
      <button type="button" className="ln-btn ln-btn-pri" disabled={subjects.length === 0} onClick={take}>
        Set
      </button>
    </div>
  );
}

function DaysOff({ now, picks, setPicks, talk, set, close }: Shared) {
  const had = (talk === null ? picks.spans : talk.draft.spans) ?? [];
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [minutes, setMinutes] = useState(0);
  const put = (spans: readonly PlanSpan[], me: string) => {
    if (talk === null) setPicks({ spans: spans.length === 0 ? undefined : spans });
    else set(me, { spans }, []);
    close();
  };
  const ready = from !== "" && from >= now;
  return (
    <div className="pa-own pa-own-wide">
      <span className="mx-field">Holidays, exams, or any days you cannot practise</span>
      {had.map((s, i) => (
        <p key={`${s.from}-${i}`} className="pa-span">
          <span className="ln-grow">
            {spanWord(s)}, {s.minutes === 0 ? "no practice" : `${hours(s.minutes)} a day`}
          </span>
          <button type="button" className="ln-icon-btn" aria-label={`Remove ${spanWord(s)}`} onClick={() => put(had.filter((_, k) => k !== i), `No days off ${spanWord(s)}`)}>
            <X aria-hidden="true" />
          </button>
        </p>
      ))}
      <div className="mx-two">
        <label className="mx-field">
          From
          <input className="ln-input" type="date" min={now} value={from} onChange={(e) => setFrom(e.target.value)} />
        </label>
        <label className="mx-field">
          To
          <input className="ln-input" type="date" min={from === "" ? now : from} value={to} onChange={(e) => setTo(e.target.value)} />
        </label>
      </div>
      <Stepper label="Time on those days" value={minutes} onChange={setMinutes} />
      <button
        type="button"
        className="ln-btn ln-btn-pri"
        disabled={!ready}
        onClick={() => {
          const span: PlanSpan = { from, to: to < from ? from : to, minutes, kind: minutes === 0 ? "off" : "exam", reason: "" };
          put([...had, span].sort((a, b) => a.from.localeCompare(b.from)), `Off ${spanWord(span)}${minutes === 0 ? "" : `, ${hoursOrNone(minutes)} a day`}`);
        }}
      >
        Add
      </button>
    </div>
  );
}

// --- the prep it would make -------------------------------------------------------------------------------------

function Ready({ setup, talk, now, set, setTalk }: { readonly setup: PlannerSetup; readonly talk: Talk; readonly now: string; readonly set: Shared["set"]; readonly setTalk: (talk: Talk) => void }) {
  const { go, notify } = useLearn();
  const { site, client, token, signedIn } = useLearnData();
  const { textLang } = useTextLang();
  const id = useId();
  const queryClient = useQueryClient();
  const refresh = useRefresh();
  const mine = usePlannerDraft(signedIn);
  const { draft } = talk;
  const aims = setup.companies ? talk.companies.filter((c) => !talk.leftOut.includes(c.slug)) : [];
  const change = (part: Change) => setTalk({ ...talk, draft: { ...draft, ...part, onlyFits: part.onlyFits ?? true } });

  const settled = useDebounced(draft, 400);
  const slugs = aims.map((c) => c.slug);
  const good = dateOk(draft.deadline, now) && draft.subjects.length > 0;
  const view = useLearnQuery(["planner", "ask-preview", textLang, JSON.stringify(settled), slugs.join()], (c) => new PlannerApi(c).askPreview(settled, slugs, textLang), { session: false, enabled: good, keepAt: 3, staleTime: 60_000 });

  const save = async () => {
    const answer = await new PlannerApi(client).saveDraft("review", draft);
    queryClient.setQueryData<DraftState>(learnKey(site, "planner", "draft", token), { allowed: true, best: answer.best, draft: { id: answer.id, step: "review", draft, savedAt: answer.savedAt } });
    return answer.id;
  };
  /** The companies ticked join those the learner aims for: a prep takes its company problems from there. Returns what to say of those that could not be added. */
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
    writeKept(site, talk);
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
      notify(missed === "" ? { tone: "ok", text: "Your prep is made. Day 1 is today." } : { tone: "info", text: `Your prep is made. ${missed}` });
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
  const busy = create.isPending || steps.isPending;
  const failed = create.error ?? steps.error;
  const e = view.data?.estimate;
  const late = e !== undefined && (e.minutesToFit !== null || e.tasksThatFit !== null);
  const sections = (view.data?.subjects ?? []).flatMap((s) => s.sections.map((x) => ({ ...x, subject: s.id })));
  const most = Math.max(1, ...sections.map((s) => s.minutes));
  const done = (view.data?.subjects ?? []).reduce((n, s) => n + s.done, 0);
  const allowed = mine.data?.allowed !== false;
  const shown = e !== undefined;
  useEffect(() => {
    if (shown) toFoot();
  }, [shown]);
  return (
    <section className="vk-box pa-ready" aria-labelledby={`${id}-h`} aria-busy={view.isFetching || settled !== draft}>
      <header className="vk-bh">
        <div className="ln-grow">
          <h2 id={`${id}-h`}>{goalOf(setup, draft) ?? "My prep"}</h2>
          <p>
            {e === undefined ? null : `${plural(e.tasks, "task")}, ${duration(e.minutes)}, `}
            {setup.codeLangs.length > 1 && draft.codeLang !== null ? `${LANG_WORD[draft.codeLang]}, ` : null}
            {draft.deadline === null ? null : <span className="ln-dated">until {fullDay(draft.deadline)}</span>}
          </p>
        </div>
      </header>
      <div className="vk-bb">
        <SubjectRows setup={setup} value={draft.subjects} onChange={(subjects) => change({ subjects })} />
        {draft.subjects.length === 0 ? (
          <p role="alert" className="pa-wrong">
            Choose at least one subject.
          </p>
        ) : !good ? (
          <p role="alert" className="pa-wrong">
            Pick a date at least a week from now, and within three years.
          </p>
        ) : view.isPending ? (
          <Loading />
        ) : view.isError ? (
          <Failed error={view.error} onRetry={() => void view.refetch()} retrying={view.isFetching} headingLevel={3} />
        ) : e!.tasks === 0 ? (
          <p>Nothing is left to plan: {done > 0 ? "you have finished all of this already. " : ""}choose another subject or level.</p>
        ) : (
          <>
            <ul className="pa-covers" aria-label="What it covers">
              {sections.map((s) => (
                <li key={`${s.subject}-${s.title}`}>
                  <span className="ln-grow">{s.title}</span>
                  <Bar done={s.minutes} of={most} />
                  <span>{plural(s.tasks, "task")}</span>
                </li>
              ))}
            </ul>
            <div role="status">
              {!late ? (
                <p className="pa-fits">
                  It fits: the last task is on <span className="ln-dated">{fullDay(e!.finishOn)}</span>.
                </p>
              ) : draft.onlyFits ? (
                <p className="pa-short">There is more than fits before {fullDay(e!.deadline)}, so this prep takes the best part of every topic, lessons first. The rest is left out.</p>
              ) : (
                <p className="pa-short">
                  <b>The time is too short.</b> With this week it ends {plural(daysFrom(e!.deadline, e!.finishOn), "day")} after your date.
                </p>
              )}
            </div>
            {!late ? null : (
              <div className="pa-options" role="group" aria-label="Ways to make it fit">
                {e!.minutesToFit === null || e!.minutesToFit > 720 ? null : (
                  <button type="button" className="ln-btn ln-btn-sm" onClick={() => set(`${duration(e!.minutesToFit!)} a day`, { dailyMinutes: e!.minutesToFit!, weekendMinutes: null, dayMinutes: undefined }, ["minutes"])}>
                    Study {duration(e!.minutesToFit)} a day{draft.onlyFits ? " and do it all" : ""}
                  </button>
                )}
                {draft.onlyFits || e!.finishOn > plusDays(now, LAST) ? null : (
                  <button type="button" className="ln-btn ln-btn-sm" onClick={() => set(`Move the date to ${shortDay(e!.finishOn)}`, { deadline: e!.finishOn }, ["date"])}>
                    Move the date to {shortDay(e!.finishOn)}
                  </button>
                )}
                {draft.onlyFits ? (
                  <button type="button" className="ln-btn ln-btn-sm" onClick={() => change({ onlyFits: false })}>
                    Plan all of it instead
                  </button>
                ) : e!.tasksThatFit === null || e!.tasksThatFit === 0 ? null : (
                  <button type="button" className="ln-btn ln-btn-sm" onClick={() => change({ onlyFits: true })}>
                    Plan only the {plural(e!.tasksThatFit, "task")} that fit
                  </button>
                )}
              </div>
            )}
            {e!.companies.length === 0 ? null : <p className="pa-note">{plural(e!.companies.length, "of the tasks is a problem", "of the tasks are problems")} asked at the companies you aim for, in the last part.</p>}
            {done === 0 ? null : <p className="pa-note">{plural(done, "item")} you finished already {done === 1 ? "is" : "are"} left out.</p>}
          </>
        )}
        {talk.companies.length === 0 ? null : setup.companies ? (
          <fieldset className="pa-companies">
            <legend>Problems asked at</legend>
            {talk.companies.map((c) => (
              <label key={c.slug} className="pa-subject">
                <input type="checkbox" checked={!talk.leftOut.includes(c.slug)} onChange={(x) => setTalk({ ...talk, leftOut: x.target.checked ? talk.leftOut.filter((s) => s !== c.slug) : [...talk.leftOut, c.slug] })} />
                {c.name}
              </label>
            ))}
          </fieldset>
        ) : (
          <p className="pa-note">{talk.companies.map((c) => c.name).join(", ")}: this site does not choose problems by company. Companies lists the ones each asks.</p>
        )}
        {mine.data?.draft === null || mine.data === undefined ? null : <p className="pa-note">This takes the place of the unfinished prep you saved.</p>}
        {failed === null ? null : (
          <p role="alert" className="ln-notice ln-notice-error">
            {saidBy(failed)}
          </p>
        )}
      </div>
      <footer className="pa-create">
        <span className="ln-grow">{signedIn ? "You can say \"1 hour on weekdays, 3 hours on weekends\" or name another topic." : "What you wrote stays in this tab while you sign in."}</span>
        {allowed ? (
          <>
            <button type="button" className="ln-btn" disabled={!good || busy} onClick={() => (signedIn ? steps.mutate() : wait())}>
              Choose topics one by one
            </button>
            <button type="button" className="ln-btn ln-btn-pri" disabled={!good || busy || e?.tasks === 0} onClick={() => (signedIn ? create.mutate() : wait())}>
              {create.isPending ? "Making your prep…" : signedIn ? "Create my prep" : "Sign in to create my prep"}
            </button>
          </>
        ) : (
          <span>A prep comes with Plus on this site.</span>
        )}
      </footer>
    </section>
  );
}
