import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { PHONE_QUERY, useMedia } from "@parikshaa/brand/kit";
import type { Difficulty, Problem } from "../practice/client.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { useLearnConfig, useLearnData, useReaction } from "./data.tsx";
import { Building2, icon, Lightbulb, Timer } from "./icons.tsx";
import { courseFromAddress } from "./launch.ts";
import { useSequence, type Sequence, type SequenceStep } from "./sequence.ts";
import { langOf } from "./text-lang.ts";
import { fill } from "./text.ts";
import { RichText } from "./visuals.tsx";

export { Predict } from "./predict.tsx";
export { Solutions } from "./solutions.tsx";

/**
 * A problem's extras (TP1 L4b: #44, #47, #48), a chunk of its own so the workspace's first chunk stays small: the
 * chip row under the title (content level, problem of the day, "Hints (n)", companies), every authored hint (free,
 * each behind its own disclosure), the statement's closing sections (common doubts, interview follow-ups, good to
 * know, similar problems: each only when it has something), and the statement's foot (like or dislike, "Report a
 * mistake" when the site gives an address, the previous and next problem of the course it was opened in), with the
 * focus bar's middle (where the problem sits in that order, and a stopwatch kept on this device).
 *
 * Everything here comes from the problem's view as the API gates it: follow-up answers only once the editorial is
 * open, nothing during a contest, like counts only at or above the site's floor (never made up). The words are
 * Learn's chrome, English only; what the author wrote is content (`data-content`, in its reading language).
 */

export const PX = {
  chips: "About this problem",
  level: "Level {n}",
  levelLong: "Content level {n} of 4",
  potd: "Problem of the day",
  hintsChip: "Hints ({n})",
  companies: "Companies",
  companiesNote: "Companies reported asking this problem lately.",
  hints: "Hints",
  hintN: "Hint {n}",
  hintsNote: "Each hint says a little more than the one before. Open one when you are stuck.",
  doubts: "Common doubts",
  followUps: "Interview follow-ups",
  followLater: "The answer opens with the editorial.",
  facts: "Good to know",
  similar: "Similar problems",
  solved: "Solved",
  tried: "Tried",
  like: "Like",
  dislike: "Dislike",
  likes: "{n} likes",
  reactFailed: "Could not save that just now. Nothing else is lost; try again.",
  report: "Report a mistake",
  reportSubject: "A mistake in the problem {slug}",
  order: "Where this problem sits",
  prevNext: "Previous and next",
  prev: "Previous problem",
  next: "Next problem",
  prevLesson: "Previous",
  nextLesson: "Next",
  position: "{n} of {total}",
  timer: "Time on this problem",
  pause: "Pause the timer",
  resume: "Start the timer",
  reset: "Reset the timer",
  minutes: "{n} min",
  approaches: "Approaches at a glance",
  approach: "Approach",
  time: "Time",
  space: "Space",
  idea: "The idea",
  video: "Watch the solution video",
  videoNote: "Opens in a new tab.",
} as const;

const ThumbsUp = icon(
  "thumbs-up",
  <>
    <path d="M7 10v12" />
    <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
  </>,
);
const ThumbsDown = icon(
  "thumbs-down",
  <>
    <path d="M17 14V2" />
    <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />
  </>,
);
const Flag = icon(
  "flag",
  <>
    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
    <line x1="4" x2="4" y1="22" y2="15" />
  </>,
);
const ChevronLeft = icon("chevron-left", <path d="m15 18-6-6 6-6" />);
const ChevronRight = icon("chevron-right", <path d="m9 18 6-6-6-6" />);
const ChevronDown = icon("chevron-down", <path d="m6 9 6 6 6-6" />);
const Pause = icon(
  "pause",
  <>
    <rect x="14" y="4" width="4" height="16" rx="1" />
    <rect x="6" y="4" width="4" height="16" rx="1" />
  </>,
);
const Play = icon("play", <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />);
const RotateCcw = icon(
  "rotate-ccw",
  <>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </>,
);
const CalendarDays = icon(
  "calendar-days",
  <>
    <path d="M8 2v4" />
    <path d="M16 2v4" />
    <rect width="18" height="18" x="3" y="4" rx="2" />
    <path d="M3 10h18" />
  </>,
);

/** Where a problem's authored hints are, for the "Hints (n)" chip to open. */
export const hintsAnchor = (slug: string): string => `lw-hints-${slug}`;

/** The authored hints a problem has: the view's (TP1), else none (a server before TP1 shows the tutor's ladder instead). */
const hintsOf = (problem: Problem): readonly string[] => (problem.contest === null ? (problem.hints ?? []) : []);

/** Opens the first hint (when none is open), then brings the hints into view and to the keyboard. */
export function openHints(slug: string): void {
  const section = document.getElementById(hintsAnchor(slug));
  if (section === null) return;
  const hints = [...section.querySelectorAll("details")];
  if (hints.length > 0 && !hints.some((d) => d.open)) hints[0]!.open = true;
  const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;
  section.scrollIntoView?.({ block: "start", behavior: still ? "auto" : "smooth" });
  section.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true });
}

/* ---------------- the chip row ---------------- */

export function ExtrasChips({ problem }: { readonly problem: Problem }) {
  const id = useId();
  const [companies, setCompanies] = useState(false);
  const hints = hintsOf(problem);
  const level = problem.level === undefined || problem.level === null ? null : Number(problem.level.slice(1));
  const list = problem.companies ?? [];
  if (level === null && problem.isPotd !== true && hints.length === 0 && list.length === 0) return null;
  return (
    <div className="lw-xchips-wrap">
      <ul className="lw-xchips" aria-label={PX.chips}>
        {level === null ? null : (
          <li>
            <span className="ln-badge lw-xchip" title={fill(PX.levelLong, { n: level })}>
              <span aria-hidden="true">{fill(PX.level, { n: level })}</span>
              <span className="ln-sr">{fill(PX.levelLong, { n: level })}</span>
            </span>
          </li>
        )}
        {problem.isPotd === true ? (
          <li>
            <span className="ln-badge lw-xchip lw-xchip-potd">
              <CalendarDays aria-hidden="true" />
              {PX.potd}
            </span>
          </li>
        ) : null}
        {hints.length === 0 ? null : (
          <li>
            <button type="button" className="lw-xchip lw-xchip-btn" onClick={() => openHints(problem.slug)}>
              <Lightbulb aria-hidden="true" />
              {fill(PX.hintsChip, { n: hints.length })}
            </button>
          </li>
        )}
        {list.length === 0 ? null : (
          <li>
            <button type="button" className="lw-xchip lw-xchip-btn" aria-expanded={companies} aria-controls={`${id}-companies`} onClick={() => setCompanies(!companies)}>
              <Building2 aria-hidden="true" />
              {PX.companies}
              <span className="lw-count">{list.length}</span>
              <ChevronDown aria-hidden="true" {...(companies ? { className: "lw-turn" } : {})} />
            </button>
          </li>
        )}
      </ul>
      {list.length === 0 ? null : (
        <div id={`${id}-companies`} className="lw-companies" hidden={!companies}>
          <p className="ln-faint lw-small">{PX.companiesNote}</p>
          <ul>
            {list.map((c) => (
              <li key={c.slug}>
                <span className="ln-badge lw-tag">{c.name}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/* ---------------- authored hints ---------------- */

/** Every hint the author wrote, free, each behind its own disclosure so none spoils the next. */
export function AuthoredHints({ problem }: { readonly problem: Problem }) {
  const id = useId();
  const hints = hintsOf(problem);
  if (hints.length === 0) return null;
  return (
    <section className="lw-hints" id={hintsAnchor(problem.slug)} aria-labelledby={`${id}-h`}>
      <h3 className="lw-part-h" id={`${id}-h`} tabIndex={-1}>
        <Lightbulb aria-hidden="true" />
        {PX.hints}
      </h3>
      <p className="ln-faint lw-small">{PX.hintsNote}</p>
      <div className="lw-accs">
        {hints.map((hint, i) => (
          <details key={i} className="lw-acc lw-acc-hint">
            <summary>{fill(PX.hintN, { n: i + 1 })}</summary>
            <div className="ln-md lw-acc-body" data-content lang={langOf(problem.textLanguage)}>
              <RichText source={hint} />
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ---------------- the statement's closing sections ---------------- */

/** A section of the statement's end that folds: closed at first, its heading the summary, its count beside. */
function Fold({ title, count, children }: { readonly title: string; readonly count?: number; readonly children: ReactNode }) {
  return (
    <details className="lw-acc lw-fold">
      <summary>
        <h3 className="lw-fold-h">{title}</h3>
        {count === undefined ? null : <span className="lw-count">{count}</span>}
      </summary>
      <div className="lw-acc-body">{children}</div>
    </details>
  );
}

export function ExtrasSections({ problem }: { readonly problem: Problem }) {
  const { levelName } = useLevelName();
  if (problem.contest !== null) return null;
  const lang = langOf(problem.textLanguage);
  const doubts = problem.doubts ?? [];
  const followUps = problem.followUps ?? [];
  const facts = problem.facts ?? [];
  const similar = problem.similar ?? [];
  if (doubts.length + followUps.length + facts.length + similar.length === 0) return null;
  return (
    <div className="lw-folds">
      {doubts.length === 0 ? null : (
        <Fold title={PX.doubts} count={doubts.length}>
          <dl className="lw-qa" data-content lang={lang}>
            {doubts.map((d, i) => (
              <div key={i}>
                <dt>
                  <RichText source={d.q} />
                </dt>
                <dd className="ln-md">
                  <RichText source={d.a} />
                </dd>
              </div>
            ))}
          </dl>
        </Fold>
      )}
      {followUps.length === 0 ? null : (
        <Fold title={PX.followUps} count={followUps.length}>
          <dl className="lw-qa">
            {followUps.map((f, i) => (
              <div key={i}>
                <dt data-content lang={lang}>
                  <RichText source={f.q} />
                </dt>
                {f.a === null || f.a.trim() === "" ? (
                  <dd className="ln-faint lw-small">{PX.followLater}</dd>
                ) : (
                  <dd className="ln-md" data-content lang={lang}>
                    <RichText source={f.a} />
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </Fold>
      )}
      {facts.length === 0 ? null : (
        <Fold title={PX.facts} count={facts.length}>
          <ul className="lw-facts ln-md" data-content lang={lang}>
            {facts.map((fact, i) => (
              <li key={i}>
                <RichText source={fact} />
              </li>
            ))}
          </ul>
        </Fold>
      )}
      {similar.length === 0 ? null : (
        <Fold title={PX.similar} count={similar.length}>
          <ul className="lw-similar">
            {similar.map((s) => (
              <li key={s.slug}>
                <ScreenLink to={`problems/${encodeURIComponent(s.slug)}`} className="lw-similar-a">
                  <span data-content lang={lang}>
                    {s.title}
                  </span>
                </ScreenLink>
                <span className={`ln-badge lw-lvl-${s.difficulty}`}>{levelName(s.difficulty)}</span>
                {s.status === "solved" ? <span className="ln-badge ln-tone-tick">{PX.solved}</span> : s.status === "attempted" ? <span className="ln-badge">{PX.tried}</span> : null}
              </li>
            ))}
          </ul>
        </Fold>
      )}
    </div>
  );
}

/** What the site calls each difficulty (Learn settings' level names; Easy, Medium and Hard by default). */
export function useLevelName(): { readonly levelName: (difficulty: Difficulty) => string } {
  const { config } = useLearnConfig();
  return { levelName: (difficulty) => config.levelNames[difficulty] };
}

/* ---------------- the editorial's extras ---------------- */

/**
 * Above the editorial, once it is open: each approach's time and space in one table, and the solution video as a link
 * (the API sends both only then). The video opens in a new tab; playing it inside Learn is the lesson player's
 * (video-embed, lane L3), to be shared here when that lands.
 */
export function EditorialExtras({ problem }: { readonly problem: Problem }) {
  const id = useId();
  const approaches = problem.approaches ?? [];
  const video = problem.video ?? null;
  if (approaches.length === 0 && video === null) return null;
  const lang = langOf(problem.textLanguage);
  return (
    <div className="lw-ed-x">
      {approaches.length === 0 ? null : (
        <section className="lw-part" aria-labelledby={`${id}-a`}>
          <h3 className="lw-part-h" id={`${id}-a`}>
            {PX.approaches}
          </h3>
          <div className="lw-ed-table" tabIndex={0} role="region" aria-labelledby={`${id}-a`}>
            <table>
              <thead>
                <tr>
                  <th scope="col">{PX.approach}</th>
                  <th scope="col">{PX.time}</th>
                  <th scope="col">{PX.space}</th>
                  <th scope="col">{PX.idea}</th>
                </tr>
              </thead>
              <tbody data-content lang={lang}>
                {approaches.map((a, i) => (
                  <tr key={i}>
                    <th scope="row">{a.name}</th>
                    <td className="lw-mono">{a.time}</td>
                    <td className="lw-mono">{a.space}</td>
                    <td>{a.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      {video === null || !/^https:\/\//.test(video.url) ? null : (
        <p className="lw-ed-video">
          <a className="ln-btn ln-btn-sm" href={video.url} target="_blank" rel="noopener noreferrer">
            <Play aria-hidden="true" />
            {PX.video}
            <span className="ln-sr"> ({PX.videoNote})</span>
          </a>
        </p>
      )}
    </div>
  );
}

/* ---------------- likes ---------------- */

function Reactions({ problem }: { readonly problem: Problem }) {
  const { notify } = useLearn();
  const { signedIn } = useLearnData();
  const react = useReaction("problem", problem.slug);
  const view = react.data ?? problem.reactions;
  if (view === undefined) return null;
  const count = view.up === null ? null : <span className="lw-react-n">{view.up}</span>;
  if (!signedIn) {
    return count === null ? null : (
      <span className="lw-react lw-small ln-faint">
        <ThumbsUp aria-hidden="true" />
        <span className="ln-sr">{fill(PX.likes, { n: view.up ?? 0 })}</span>
        <span aria-hidden="true">{count}</span>
      </span>
    );
  }
  const send = (value: -1 | 0 | 1) =>
    react.mutate(value, {
      onError: () => notify({ tone: "error", text: PX.reactFailed }),
    });
  return (
    <span className="lw-react">
      <button type="button" className="ln-btn ln-btn-ghost ln-btn-sm" aria-pressed={view.mine === 1} disabled={react.isPending} onClick={() => send(view.mine === 1 ? 0 : 1)}>
        <ThumbsUp aria-hidden="true" />
        {PX.like}
        {count === null ? null : (
          <>
            <span aria-hidden="true">{count}</span>
            <span className="ln-sr"> ({fill(PX.likes, { n: view.up ?? 0 })})</span>
          </>
        )}
      </button>
      <button type="button" className="ln-icon-btn ln-sm" aria-pressed={view.mine === -1} disabled={react.isPending} aria-label={PX.dislike} title={PX.dislike} onClick={() => send(view.mine === -1 ? 0 : -1)}>
        <ThumbsDown aria-hidden="true" />
      </button>
    </span>
  );
}

/* ---------------- the order the problem was opened in ---------------- */

/** The course or track the problem was opened in, from the address; null when it was opened on its own. */
interface Place {
  readonly course: string | null;
  readonly track: string | null;
}
function placeOfAddress(): Place | null {
  const course = courseFromAddress();
  const raw = new URLSearchParams(window.location.search).get("track");
  const track = raw !== null && /^[a-z0-9][a-z0-9-]{0,40}$/.test(raw) ? raw : null;
  return course === null && track === null ? null : { course, track };
}

/** The neighbours in that order (sequence.ts); null while it loads or when the problem is not in it. */
function useNeighbours(slug: string, place: Place): Sequence | null {
  const sequence = useSequence({ kind: "problem", slug, course: place.course, track: place.track });
  return sequence.index === null ? null : sequence;
}

/** Only a problem opened in a course or a track has neighbours: one opened on its own reads no order at all. */
function InOrder({ slug, show }: { readonly slug: string; readonly show: (slug: string, place: Place) => ReactNode }) {
  const [place] = useState(placeOfAddress);
  return place === null ? null : show(slug, place);
}

const stepLabel = (step: SequenceStep, problem: string, other: string): string => (step.item.kind === "problem" ? problem : other);

/** Previous and next as words, for the statement's foot (the focus bar's middle is hidden on a phone). */
function FootNav({ slug, place }: { readonly slug: string; readonly place: Place }) {
  const sequence = useNeighbours(slug, place);
  if (sequence === null || (sequence.prev === null && sequence.next === null)) return null;
  return (
    <nav className="lw-nbrs" aria-label={PX.prevNext}>
      {sequence.prev === null ? null : (
        <ScreenLink to={sequence.prev.path} className="ln-btn ln-btn-ghost ln-btn-sm">
          <ChevronLeft aria-hidden="true" />
          {stepLabel(sequence.prev, PX.prev, PX.prevLesson)}
        </ScreenLink>
      )}
      {sequence.next === null ? null : (
        <ScreenLink to={sequence.next.path} className="ln-btn ln-btn-sm">
          {stepLabel(sequence.next, PX.next, PX.nextLesson)}
          <ChevronRight aria-hidden="true" />
        </ScreenLink>
      )}
    </nav>
  );
}

/** The statement's foot: like or dislike, "Report a mistake" (only with the site's address), previous and next. */
export function StatementFoot({ problem }: { readonly problem: Problem }) {
  const { config } = useLearnConfig();
  const email = config.supportEmail;
  return (
    <div className="lw-foot">
      <Reactions problem={problem} />
      <span className="ln-grow" />
      {email === null ? null : (
        <a className="ln-btn ln-btn-ghost ln-btn-sm" href={`mailto:${email}?subject=${encodeURIComponent(fill(PX.reportSubject, { slug: problem.slug }))}`}>
          <Flag aria-hidden="true" />
          {PX.report}
        </a>
      )}
      <InOrder slug={problem.slug} show={(slug, place) => <FootNav slug={slug} place={place} />} />
    </div>
  );
}

/* ---------------- the focus bar's middle: the order and a stopwatch ---------------- */

/** Where the problem sits in its course, with icon links either side. */
function CenterNav({ slug, place }: { readonly slug: string; readonly place: Place }) {
  const sequence = useNeighbours(slug, place);
  if (sequence === null) return null;
  return (
    <div className="lw-center-nav" role="group" aria-label={PX.order}>
      {sequence.prev === null ? null : (
        <ScreenLink to={sequence.prev.path} className="ln-icon-btn ln-sm" label={stepLabel(sequence.prev, PX.prev, PX.prevLesson)} title={stepLabel(sequence.prev, PX.prev, PX.prevLesson)}>
          <ChevronLeft aria-hidden="true" />
        </ScreenLink>
      )}
      <span className="lw-small ln-faint">{fill(PX.position, { n: (sequence.index ?? 0) + 1, total: sequence.total })}</span>
      {sequence.next === null ? null : (
        <ScreenLink to={sequence.next.path} className="ln-icon-btn ln-sm" label={stepLabel(sequence.next, PX.next, PX.nextLesson)} title={stepLabel(sequence.next, PX.next, PX.nextLesson)}>
          <ChevronRight aria-hidden="true" />
        </ScreenLink>
      )}
    </div>
  );
}

export function ProblemCenter({ slug }: { readonly slug: string }) {
  return (
    <div className="lw-center">
      <InOrder slug={slug} show={(s, place) => <CenterNav slug={s} place={place} />} />
      <Stopwatch slug={slug} />
    </div>
  );
}

/** A stopwatch's state on this device: the time counted so far, and whether it runs. */
interface Kept {
  readonly elapsed: number;
  readonly running: boolean;
}

const timerKey = (site: string, slug: string) => `parikshaa.learn.${site}.timer.${slug}`;

function loadTimer(site: string, slug: string): Kept {
  try {
    const raw = JSON.parse(localStorage.getItem(timerKey(site, slug)) ?? "null") as Partial<Kept> | null;
    if (raw !== null && typeof raw.elapsed === "number" && Number.isFinite(raw.elapsed) && raw.elapsed >= 0) return { elapsed: raw.elapsed, running: raw.running !== false };
  } catch {
    // Unreadable: start again.
  }
  return { elapsed: 0, running: true };
}

function saveTimer(site: string, slug: string, kept: Kept): void {
  try {
    localStorage.setItem(timerKey(site, slug), JSON.stringify(kept));
  } catch {
    // A private window: the timer lasts this page.
  }
}

/** Seconds as the clock shows them: m:ss, or h:mm:ss past an hour. */
export function clock(ms: number): string {
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
}

/**
 * Time on this problem, kept on this device per problem. It counts only while the page is open and in view (a tab left
 * overnight does not count), pauses and resets; with reduced motion it shows whole minutes, so nothing ticks.
 */
export function Stopwatch({ slug }: { readonly slug: string }) {
  const { site } = useLearn();
  const still = useMedia("(prefers-reduced-motion: reduce)");
  const phone = useMedia(PHONE_QUERY);
  const [kept, setKept] = useState<Kept>(() => loadTimer(site, slug));
  const [since, setSince] = useState<number | null>(() => (kept.running && document.visibilityState !== "hidden" ? Date.now() : null));
  const [now, setNow] = useState(() => Date.now());
  const elapsed = kept.elapsed + (since === null ? 0 : now - since);
  // The latest state, for the listeners and the last save, which outlive a render.
  const state = useRef({ kept, since });
  state.current = { kept, since };

  /** Sets the time counted and whether it runs, kept on the device at once. */
  const keep = (next: Kept) => {
    saveTimer(site, slug, next);
    setKept(next);
    const start = next.running && document.visibilityState !== "hidden" ? Date.now() : null;
    setNow(Date.now());
    setSince(start);
  };
  const counted = () => {
    const { kept: k, since: s } = state.current;
    return k.elapsed + (s === null ? 0 : Date.now() - s);
  };

  // Ticks: every second, or every 15 seconds when nothing may move.
  useEffect(() => {
    if (since === null) return;
    const timer = window.setInterval(() => setNow(Date.now()), still ? 15_000 : 1000);
    return () => window.clearInterval(timer);
  }, [since, still]);

  // Banks the time when the page goes out of view or away, and counts again when it is back; the last save on leaving.
  useEffect(() => {
    const bank = () => {
      const { kept: k, since: s } = state.current;
      if (s === null) return;
      const next = { elapsed: k.elapsed + (Date.now() - s), running: true };
      saveTimer(site, slug, next);
      setKept(next);
      setSince(null);
    };
    const seen = () => {
      if (document.visibilityState === "hidden") return bank();
      const { kept: k, since: s } = state.current;
      if (k.running && s === null) {
        setNow(Date.now());
        setSince(Date.now());
      }
    };
    document.addEventListener("visibilitychange", seen);
    window.addEventListener("pagehide", bank);
    return () => {
      document.removeEventListener("visibilitychange", seen);
      window.removeEventListener("pagehide", bank);
      const { kept: k, since: s } = state.current;
      if (s !== null) saveTimer(site, slug, { elapsed: k.elapsed + (Date.now() - s), running: true });
    };
  }, [site, slug]);

  const toggle = () => keep({ elapsed: counted(), running: since === null });
  const reset = () => keep({ elapsed: 0, running: since !== null || kept.running });
  const shown = still ? fill(PX.minutes, { n: Math.floor(elapsed / 60_000) }) : clock(elapsed);
  if (phone) return null;
  return (
    <span className="lw-timer">
      <Timer aria-hidden="true" />
      <span role="timer" aria-label={PX.timer} className="lw-timer-t">
        {shown}
      </span>
      <button type="button" className="ln-icon-btn ln-sm" aria-label={since === null ? PX.resume : PX.pause} title={since === null ? PX.resume : PX.pause} onClick={toggle}>
        {since === null ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      </button>
      <button type="button" className="ln-icon-btn ln-sm" aria-label={PX.reset} title={PX.reset} onClick={reset}>
        <RotateCcw aria-hidden="true" />
      </button>
    </span>
  );
}
