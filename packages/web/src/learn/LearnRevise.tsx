import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Eye } from "lucide-react";
import { Empty } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import type { Difficulty, Grade, Revision as RevisionData } from "../practice/client.ts";
import { Box, toneClass } from "./box.tsx";
import { ArrowRight } from "./icons.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, Loading, Offline, SignedOut, useLearnData, useOnline, useRevision, waitingForNetwork } from "./data.tsx";
import { art, PageHead } from "./page-head.tsx";
import { Level } from "./page-kit.tsx";
import { screenById, type Tone, type Tri } from "./screens.ts";
import { A, fill } from "./text.ts";
import { TopicTag } from "./topic-tag.tsx";
import "./learn-revise.css";

/**
 * Revision (tracker row 140, K2-3; the approved mock's page, docs/learn/mock-v7, more.js `Revision`) on what the practice site's
 * API already does: `GET /revise` gives today's cards (problems the learner solved, or answered wrong in a quiz, 15 a
 * day), each with the learner's own note and the gap each grade would set; `POST /revise/<problem>` grades one.
 *
 * One card at a time: the problem first ("say it out loud, then flip"), then the learner's note as the answer
 * (Markdown, drawn as elements by the brand's renderer, never as HTML), then Again, Hard, Good or Easy with the days
 * each brings. Space flips and 1 to 4 grade. Under it, how many cards are due on each of the next two weeks' days, and the
 * cards by when they return: today's still to do, this week's and the later ones. The mistake notebook and memory strength
 * per topic have no backend yet (Kadam 3/4, LV-B3); they are not shown.
 */

export const R = {
  titleN: ["{n} cards before you forget."],
  titleOne: ["One card before you forget."],
  sub: ["A solved problem comes back after 1, 3, 8 and 20 days, just before you would forget it."],
  now1: ["Revise {n} now"],
  chart: ["Next two weeks"],
  chartOf: ["Problems to revise on each of the next {n} days: {list}"],
  tomorrow: ["Tomorrow"],
  progress: ["Today's revision"],
  progressText: ["{done} of {n} done"],
  cardOf: ["Card {i} of {n}"],
  first: ["First revision"],
  repsOne: ["Revised once"],
  reps: ["Revised {n} times"],
  topics: ["Topics"],
  think: ["Say the idea out loud first: the pattern, the steps, the trap. Then flip."],
  show: ["Show the answer"],
  answer: ["Your note"],
  noNote: ["No note on this problem yet. Open it, solve it again in your head, and write the one line you would want here next time."],
  openProblem: ["Open the problem"],
  howWent: ["How well did you remember?"],
  again: ["Again"],
  hard: ["Hard"],
  good: ["Good"],
  easy: ["Easy"],
  days: ["{n} d"],
  backIn: ["back in {n} days"],
  backTomorrow: ["back tomorrow"],
  graded: ["{title}: {when}."],
  doneTitle: ["Today's revision is done."],
  upcoming: ["{n} more cards come back on the days ahead."],
  upcomingOne: ["One more card comes back on a day ahead."],
  later: ["{n} more were due today; 15 come a day, so they are next."],
  noneTitle: ["Nothing to revise today"],
  noneBody: ["Each problem you solve comes back here on the day you would start to forget it."],
  toToday: ["Back to Today"],
  signInFirst: ["Sign in to revise"],
  today: ["Due today"],
  week: ["This week"],
  laterOn: ["Later"],
  now: ["Today"],
  since: ["since {day}"],
  noneToday: ["Nothing left for today."],
  noneAhead: ["Nothing due."],
  how: ["Again brings a card back tomorrow, Hard a little later, and Good and Easy further each time you remember it."],
} as const satisfies Record<string, Tri>;

export const GRADES: readonly Grade[] = ["again", "hard", "good", "easy"];
const LEVEL_WORD: Record<Difficulty, Tri> = { easy: A.easy, medium: A.medium, hard: A.hard };
type Card = RevisionData["due"][number];

/** The heading where the cards cannot show: signed out, loading, failed. */
function Frame({ action, children }: { readonly action?: ReactNode; readonly children: ReactNode }) {
  const { t } = useLearn();
  return (
    <div className="vk-stack lr-page">
      <PageHead title={t(screenById("revision")!.title)} sub={t(R.sub)} tone="gold" picture="loop">
        {action}
      </PageHead>
      {children}
    </div>
  );
}

export function Revision() {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const revision = useRevision();
  const online = useOnline();
  if (!signedIn) {
    return (
      <Frame>
        <SignedOut title={t(R.signInFirst)} />
      </Frame>
    );
  }
  if (waitingForNetwork(revision)) {
    return (
      <Frame>
        <Offline waiting />
      </Frame>
    );
  }
  if (revision.isPending) {
    return (
      <Frame>
        <Loading shape="doc" />
      </Frame>
    );
  }
  if (revision.isError) {
    return (
      <Frame>
        <Failed error={revision.error} onRetry={() => void revision.refetch()} retrying={revision.isFetching} />
      </Frame>
    );
  }
  return <Cards data={revision.data} offline={!online} />;
}

/** Whether a key press belongs to a field, a menu or a dialog, which keep their keys; Space also to a button or link it presses. */
const ownsKeys = (target: EventTarget | null, key: string): boolean =>
  target instanceof HTMLElement &&
  (target.isContentEditable || target.closest(key === " " ? "input, textarea, select, button, a, [role=menu], [role=dialog]" : "input, textarea, select, [role=menu], [role=dialog]") !== null);

/** A card revised on this page, and when it comes back. */
interface Graded {
  readonly card: Card;
  readonly dueOn: string;
  readonly intervalDays: number;
}

function Cards({ data, offline }: { readonly data: RevisionData; readonly offline: boolean }) {
  const { t, site } = useLearn();
  const { client } = useLearnData();
  const queryClient = useQueryClient();
  // Cards graded on this page: the list refreshes behind them, so they are set aside here at once.
  const [graded, setGraded] = useState<readonly Graded[]>([]);
  const [shown, setShown] = useState<string | null>(null);
  const [said, setSaid] = useState<string | null>(null);
  const flip = useRef<HTMLButtonElement>(null);
  const answer = useRef<HTMLDivElement>(null);
  const moved = useRef<"flip" | "grade" | null>(null);
  // Oldest first, then by name: the same order on every device and every reload.
  const left = [...data.due].sort((a, b) => a.dueOn.localeCompare(b.dueOn) || a.title.localeCompare(b.title)).filter((card) => !graded.some((g) => g.card.slug === card.slug));
  const card = left[0];
  const total = graded.length + left.length;
  const grade = useMutation({
    mutationFn: ({ slug, g }: { readonly slug: string; readonly g: Grade }) => client.grade(slug, g),
    onSuccess: (result, { slug }) => {
      const done = data.due.find((c) => c.slug === slug);
      const title = done?.title ?? slug;
      if (done !== undefined) setGraded((was) => [...was, { card: done, ...result }]);
      setShown(null);
      moved.current = "grade";
      setSaid(fill(t(R.graded), { title, when: result.intervalDays <= 1 ? t(R.backTomorrow) : fill(t(R.backIn), { n: result.intervalDays }) }));
      void queryClient.invalidateQueries({ queryKey: ["practice", site] });
    },
  });
  const canGrade = card !== undefined && shown === card.slug && !grade.isPending && !offline;
  const choose = (g: Grade) => {
    if (card !== undefined && canGrade) grade.mutate({ slug: card.slug, g });
  };

  // After a flip the answer is read; after a grade the next card's flip button has the focus.
  useEffect(() => {
    const was = moved.current;
    moved.current = null;
    if (was === "flip") answer.current?.focus();
    else if (was === "grade") flip.current?.focus();
  }, [shown, card?.slug]);

  // Space flips, 1 to 4 grade (DESIGN-SYSTEM §9: the keyboard does what the buttons do).
  const keys = useRef({ card, shown, canGrade, choose });
  keys.current = { card, shown, canGrade, choose };
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || ownsKeys(event.target, event.key)) return;
      const now = keys.current;
      if (now.card === undefined) return;
      if (event.key === " " && now.shown !== now.card.slug) {
        event.preventDefault();
        moved.current = "flip";
        setShown(now.card.slug);
      } else if (/^[1-4]$/.test(event.key) && now.canGrade) {
        event.preventDefault();
        now.choose(GRADES[Number(event.key) - 1]!);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // The cards of the days ahead that the board does not name.
  const unnamed = data.upcoming - (data.ahead?.length ?? 0);
  if (data.due.length === 0 && graded.length === 0) {
    return (
      <Frame>
        <Chart counts={data.nextDays} />
        <Empty
          className="lr-none-yet"
          icon={<img src={art("recur")} alt="" width="150" height="150" />}
          title={t(R.noneTitle)}
          body={[t(R.noneBody), upcomingLine(data.upcoming, t)].filter((x) => x !== "").join(" ")}
          action={
            <ScreenLink to="aaj" className="ln-btn ln-btn-pri">
              {t(R.toToday)}
              <ArrowRight aria-hidden="true" />
            </ScreenLink>
          }
        />
        <Board left={[]} ahead={data.ahead ?? []} later={0} />
      </Frame>
    );
  }

  return (
    <Frame
      action={
        card === undefined ? undefined : (
          <button type="button" className="ln-btn ln-btn-pri ln-btn-lg" onClick={() => (flip.current ?? answer.current)?.focus()}>
            {fill(t(R.now1), { n: left.length })}
          </button>
        )
      }
    >
      {offline ? <Offline /> : null}
      <section className="vk-box lr-now" aria-labelledby="lr-now-h">
        <div className="lr-head">
          <h2 id="lr-now-h">{total === 1 ? t(R.titleOne) : fill(t(R.titleN), { n: total })}</h2>
          <div className="lr-prog">
            <div
              className="lr-segs"
              role="progressbar"
              aria-label={t(R.progress)}
              aria-valuemin={0}
              aria-valuemax={total}
              aria-valuenow={graded.length}
              aria-valuetext={fill(t(R.progressText), { done: graded.length, n: total })}
            >
              {Array.from({ length: total }, (_, k) => (
                <i key={k} className={k < graded.length ? "lr-ok" : k === graded.length ? "lr-on" : undefined} />
              ))}
            </div>
            {card === undefined ? null : <span aria-hidden="true">{fill(t(R.cardOf), { i: graded.length + 1, n: total })}</span>}
          </div>
        </div>
        <p className="ln-sr" role="status">
          {said ?? ""}
        </p>
        {said === null ? null : (
          <p className="lr-said" aria-hidden="true">
            {said}
          </p>
        )}
        {card === undefined ? (
          <Done data={data} />
        ) : (
          <>
            <FlashCard key={card.slug} card={card} shown={shown === card.slug} answerRef={answer} index={graded.length + 1} total={total} />
            {shown === card.slug ? (
              <div className="lr-grades" role="group" aria-label={t(R.howWent)}>
                {GRADES.map((g, i) => (
                  <button key={g} type="button" className={`lr-grade lr-g-${g}`} disabled={!canGrade} onClick={() => choose(g)} aria-keyshortcuts={String(i + 1)}>
                    <b>{t(R[g])}</b>
                    <span aria-hidden="true">{fill(t(R.days), { n: card.next[g] })}</span>
                    <span className="ln-sr">{card.next[g] <= 1 ? t(R.backTomorrow) : fill(t(R.backIn), { n: card.next[g] })}</span>
                  </button>
                ))}
              </div>
            ) : (
              <button
                ref={flip}
                type="button"
                className="ln-btn ln-btn-pri ln-btn-lg lr-flip"
                aria-keyshortcuts="Space"
                onClick={() => {
                  moved.current = "flip";
                  setShown(card.slug);
                }}
              >
                <Eye aria-hidden="true" />
                {t(R.show)}
                <kbd className="lr-kbd" aria-hidden="true">
                  Space
                </kbd>
              </button>
            )}
            {grade.isError ? <Failed error={grade.error} onRetry={() => (grade.variables === undefined ? undefined : grade.mutate(grade.variables))} headingLevel={3} /> : null}
            <p className="lr-how">{t(R.how)}</p>
          </>
        )}
      </section>
      <Chart counts={data.nextDays} />
      <Board left={left} ahead={data.ahead ?? []} later={data.later} />
      {unnamed <= 0 ? null : <p className="lr-ahead">{upcomingLine(unnamed, t)}</p>}
    </Frame>
  );
}

const upcomingLine = (n: number, t: (tri: Tri) => string): string => (n === 0 ? "" : n === 1 ? t(R.upcomingOne) : fill(t(R.upcoming), { n }));

function FlashCard({
  card,
  shown,
  answerRef,
  index,
  total,
}: {
  readonly card: Card;
  readonly shown: boolean;
  readonly answerRef: RefObject<HTMLDivElement | null>;
  readonly index: number;
  readonly total: number;
}) {
  const { t } = useLearn();
  const reps = card.reps === 0 ? t(R.first) : card.reps === 1 ? t(R.repsOne) : fill(t(R.reps), { n: card.reps });
  const problem = `problems/${encodeURIComponent(card.slug)}`;
  return (
    <article className="lr-card" aria-label={fill(t(R.cardOf), { i: index, n: total })}>
      <div className="lr-card-top">
        <Level of={card.difficulty} name={t(LEVEL_WORD[card.difficulty])} />
        <span>{reps}</span>
      </div>
      <h2 className="lr-q">{card.title}</h2>
      {card.tags.length === 0 ? null : (
        <ul className="lr-tags" aria-label={t(R.topics)}>
          {card.tags.map((tag) => (
            <li key={tag}>
              <TopicTag name={tag} />
            </li>
          ))}
        </ul>
      )}
      {shown ? (
        <div className="lr-a" ref={answerRef} tabIndex={-1} aria-labelledby={`lr-a-${card.slug}`}>
          <p className="ln-eyebrow" id={`lr-a-${card.slug}`}>
            {t(R.answer)}
          </p>
          {card.note === null || card.note.trim() === "" ? (
            <p className="lr-none">{t(R.noNote)}</p>
          ) : (
            <div data-content>
              <Markdown source={card.note} className="ln-md" />
            </div>
          )}
          <ScreenLink to={problem} className="lr-open">
            {t(R.openProblem)}
            <ArrowRight aria-hidden="true" />
          </ScreenLink>
        </div>
      ) : (
        <p className="lr-think">{t(R.think)}</p>
      )}
    </article>
  );
}

function Done({ data }: { readonly data: RevisionData }) {
  const { t } = useLearn();
  return (
    <div className="lr-done">
      <img src={art("recur")} alt="" width="150" height="150" />
      <div>
        <h3>{t(R.doneTitle)}</h3>
        {data.later === 0 ? null : <p>{fill(t(R.later), { n: data.later })}</p>}
        <ScreenLink to="aaj" className="ln-btn ln-btn-pri">
          {t(R.toToday)}
          <ArrowRight aria-hidden="true" />
        </ScreenLink>
      </div>
    </div>
  );
}

const plusDays = (day: string, n: number) => new Date(Date.parse(`${day}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);
const istToday = () => new Date(Date.now() + 5.5 * 3_600_000).toISOString().slice(0, 10);
const shortDay = (day: string) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${day}T00:00:00Z`));

/** How many cards are due on each of the next days, a bar a day; nothing with none, or from a server that does not say. */
function Chart({ counts }: { readonly counts: RevisionData["nextDays"] }) {
  const { t } = useLearn();
  if (counts === undefined || counts.every((n) => n === 0)) return null;
  const most = Math.max(...counts);
  const today = istToday();
  return (
    <Box id="lr-chart-h" title={t(R.chart)} className={toneClass("gold")}>
      <div className="lr-bars" role="img" aria-label={fill(t(R.chartOf), { n: counts.length, list: counts.join(", ") })}>
        {counts.map((n, i) => (
          <span key={i} className={i === 0 ? "lr-bar-now" : undefined}>
            <small>{n === 0 ? "" : n}</small>
            <i style={{ "--h": `${(100 * n) / most}%` } as CSSProperties} />
            <span>{Number(plusDays(today, i).slice(8))}</span>
          </span>
        ))}
      </div>
    </Box>
  );
}

type Ahead = NonNullable<RevisionData["ahead"]>[number];

/** The cards by when they return: today's still to do, the rest of the week's, and the first of the later ones. */
function Board({ left, ahead, later }: { readonly left: readonly Card[]; readonly ahead: readonly Ahead[]; readonly later: number }) {
  const { t } = useLearn();
  const today = istToday();
  const week = plusDays(today, 7);
  const back = (c: Ahead) => ({ card: c, when: c.dueOn === plusDays(today, 1) ? t(R.tomorrow) : shortDay(c.dueOn) });
  const columns: readonly { readonly name: Tri; readonly tone: Tone; readonly none: Tri; readonly cards: readonly { readonly card: Ahead; readonly when: string }[]; readonly note?: string }[] = [
    { name: R.today, tone: "red", none: R.noneToday, cards: left.map((card) => ({ card, when: card.dueOn >= today ? t(R.now) : fill(t(R.since), { day: shortDay(card.dueOn) }) })), ...(later === 0 ? {} : { note: fill(t(R.later), { n: later }) }) },
    { name: R.week, tone: "gold", none: R.noneAhead, cards: ahead.filter((c) => c.dueOn <= week).map(back) },
    { name: R.laterOn, tone: "blue", none: R.noneAhead, cards: ahead.filter((c) => c.dueOn > week).map(back) },
  ];
  return (
    <div className="lr-board">
      {columns.map((c, i) => (
        <Box
          key={c.name[0]}
          id={`lr-col-${i}`}
          className={toneClass(c.tone)}
          title={
            <span className="lr-col">
              <i aria-hidden="true" />
              {t(c.name)}
            </span>
          }
          side={<span className="lr-count">{c.cards.length}</span>}
          flush
        >
          {c.cards.length === 0 ? <p className="lr-empty">{t(c.none)}</p> : null}
          {c.cards.map(({ card, when }) => (
            <ScreenLink key={card.slug} to={`problems/${encodeURIComponent(card.slug)}`} className="vk-row">
              <span className="lr-item">
                <b data-content>{card.title}</b>{" "}
                <span className="lr-item-tags">
                  {card.tags[0] === undefined ? null : <TopicTag name={card.tags[0]} />}
                  <Level of={card.difficulty} name={t(LEVEL_WORD[card.difficulty])} />
                </span>
              </span>
              <span className="lr-when">{when}</span>
            </ScreenLink>
          ))}
          {c.note === undefined ? null : <p className="lr-empty">{c.note}</p>}
        </Box>
      ))}
    </div>
  );
}
