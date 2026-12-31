import { useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { BookOpen, Braces, CircleAlert, CircleCheck, Laptop, ListChecks, Table2 } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { Empty, FocusBar, Panes, PHONE_QUERY, useMedia, usePanes } from "@parikshaa/brand/kit";
import { cellsUpTo, labFirstCells, type LabCell } from "@parikshaa/core/lab";
import type { LabPage, LabStep, LabVerdict, LabWork as WorkOf } from "@parikshaa/core/browser";
import { ApiError } from "../../api.ts";
import { LabsApi, labSize, useLab } from "../api-labs.ts";
import { Bar } from "../box.tsx";
import { ScreenLink, useLearn } from "../context.tsx";
import { Failed, isNotFound, learnKey, Loading, Offline, useLearnData, useMe, useOnline, waitingForNetwork } from "../data.tsx";
import { Cells, type Layout } from "../notebook/Cells.tsx";
import { canRunIn, PythonBar } from "../notebook/PythonBar.tsx";
import { DataList, Variables } from "../notebook/side.tsx";
import { useKernel } from "../notebook/use-kernel.ts";
import { langOf, useTextLang } from "../text-lang.ts";
import { Activities, Activity, NOT_ASKED, type Asked, type Pending } from "./Activities.tsx";
import { useLabCells, type Saved } from "./lab-cells.ts";
import "../learn-workspace.css";
import "./labs.css";

/**
 * A lab (docs/learn/DATA-LABS.md DL2; the approved mock's `#nb-mandi`): its activities at the left, the notebook at the
 * right. Cells run in this browser. A Check runs them on the judge, on the learner's table and on one they are not shown,
 * and only its word makes an activity right.
 */
export function LabWork({ slug, more }: { readonly slug: string; readonly more: ReactNode }) {
  const query = useLab(slug);
  const { signedIn } = useLearnData();
  const me = useMe();
  const online = useOnline();
  const { href, go, setTitle } = useLearn();
  const lab = query.data;
  const title = lab?.title;
  useEffect(() => (title === undefined ? undefined : setTitle?.(title)), [title, setTitle]);
  // Whose cells these are comes first: the ones on this device may be another learner's.
  const learner = signedIn ? (me.data?.id ?? null) : null;
  if (lab !== undefined && (!signedIn || learner !== null)) return <Work key={`${lab.slug} ${learner ?? ""}`} lab={lab} learner={learner} more={more} readAgain={() => void query.refetch()} />;
  const failed = query.isError ? query : me.isError ? me : null;
  return (
    <div className="lw">
      <FocusBar back={{ href: href("labs"), label: "Back to Labs", onNavigate: (event) => (event.preventDefault(), go("labs")) }} title={title ?? "Lab"} titleAs="div" more={more} />
      <div className="lw-state">
        {failed !== null ? (
          isNotFound(failed.error) ? (
            <Empty
              title="There is no such lab"
              body="It may have been taken off the list."
              action={
                <ScreenLink to="labs" className="ln-btn ln-btn-pri">
                  All labs
                </ScreenLink>
              }
            />
          ) : (
            <Failed error={failed.error} onRetry={() => void failed.refetch()} retrying={failed.isFetching} />
          )
        ) : !online || waitingForNetwork(query) ? (
          <Offline waiting />
        ) : (
          <Loading shape="workspace" />
        )}
      </div>
    </div>
  );
}

const SAVED: Readonly<Record<Saved, string>> = {
  none: "",
  device: "Kept on this device",
  saving: "Saving…",
  account: "Saved to your account",
  nowhere: "This browser keeps nothing: your cells last as long as this page.",
};
const SIDES = [["activities", "Activities", ListChecks], ["data", "Data", Table2], ["variables", "Variables", Braces]] as const;
type Side = (typeof SIDES)[number][0];
type PaneId = "side" | "book";

/** Why a check, a hint or an answer did not get through. */
function troubleOf(error: unknown): string {
  if (!(error instanceof ApiError)) return "That did not go through. Check your connection, then try again.";
  if (error.status === 429) return "Too many checks at once. Wait a little, then try again.";
  if (error.status === 503 || error.code === "judge_busy" || error.code === "runner_unavailable") return "The judge has no room just now. Your work is safe: try again in a minute.";
  if (error.status === 401) return "You are signed out. Sign in, then check again.";
  return error.message === "" ? "That did not go through. Try again." : error.message;
}

function Work({ lab, learner, more, readAgain }: { readonly lab: LabPage; readonly learner: string | null; readonly more: ReactNode; readonly readAgain: () => void }) {
  const { site, href, go } = useLearn();
  const { client, token } = useLearnData();
  const { textLang } = useTextLang();
  const queryClient = useQueryClient();
  const online = useOnline();
  const phone = useMedia(PHONE_QUERY);
  const id = useId();
  const lang = langOf(lab.textLanguage);
  const api = useMemo(() => new LabsApi(client, { textLang }), [client, textLang]);
  const signedIn = learner !== null;

  // --- the notebook
  const layoutOf = useMemo(() => ({ parts: lab.parts, activities: lab.list }), [lab.parts, lab.list]);
  const own = useMemo(() => labFirstCells(layoutOf), [layoutOf]);
  const again = useRef(readAgain);
  again.current = readAgain;
  const reread = useCallback(() => again.current(), []);
  const mine = useMemo(() => learnKey(site, "labs", "one", lab.slug, textLang, token), [site, lab.slug, textLang, token]);
  /** What this page did is in the copy it keeps, so coming back finds it; every other copy is read again when it is next shown. */
  const patch = useCallback(
    (next: (was: WorkOf) => WorkOf) => {
      queryClient.setQueryData<LabPage>(mine, (was) => (was === undefined ? was : { ...was, work: next(was.work ?? { cells: own, saves: 0, steps: [], finishedAt: null }) }));
      void queryClient.invalidateQueries({ queryKey: learnKey(site, "labs"), refetchType: "none" });
    },
    [mine, own, queryClient, site],
  );
  const onSaved = useCallback((cells: readonly LabCell[], saves: number) => patch((was) => ({ ...was, cells, saves })), [patch]);
  const work = useLabCells({ site, slug: lab.slug, learner, own, account: lab.work, api, readAgain: reread, onSaved });
  const { cells, change } = work;
  const files = lab.data.map((d) => `${d.file} ${api.file(lab.slug, d.file, lab.version)}`).join("\n");
  const data = useMemo(() => files.split("\n").map((f) => ({ name: f.slice(0, f.indexOf(" ")), path: f.slice(f.indexOf(" ") + 1) })), [files]);
  const kernel = useKernel(data);
  const now = useRef(cells);
  now.current = cells;
  const layout = useMemo((): readonly Layout[] => lab.parts.flatMap((p): readonly Layout[] => [{ kind: "words", title: p.title, line: p.line }, ...p.cells.map((c): Layout => ({ kind: "code", id: "activity" in c ? c.activity : c.id }))]), [lab.parts]);
  const given = useMemo(() => lab.parts.flatMap((p) => p.cells.flatMap((c) => ("activity" in c || c.first !== true ? [] : [c.id]))), [lab.parts]);
  const runGiven = () => kernel.run(now.current.filter((c) => given.includes(c.id)));

  // --- the activities
  const all: Readonly<Record<string, LabStep>> = Object.fromEntries((lab.work?.steps ?? []).map((s) => [s.id, s]));
  const isRight = (a: { readonly id: string }) => all[a.id]?.right === true;
  const done = lab.list.filter(isRight).length;
  const finished = done === lab.list.length;
  const [open, setOpen] = useState<string | null>(() => (lab.list.find((a) => !isRight(a)) ?? lab.list[0])?.id ?? null);
  const [asked, setAsked] = useState<Readonly<Record<string, Asked>>>({});
  const [pending, setPending] = useState<{ readonly id: string; readonly what: Exclude<Pending, null> } | null>(null);
  const [result, setResult] = useState(false);
  const [side, setSide] = useState<Side>("activities");
  const [tab, setTab] = useState<PaneId>("side");
  const panes = usePanes<PaneId>({ side: true, book: true });

  const put = (activity: string, next: (was: Asked) => Asked) => setAsked((was) => ({ ...was, [activity]: next(was[activity] ?? NOT_ASKED) }));
  const keep = (step: LabStep) => patch((was) => ({ ...was, steps: [...was.steps.filter((s) => s.id !== step.id), step] }));
  const ask = async (activity: string, what: Exclude<Pending, null>, send: () => Promise<LabStep | LabVerdict>) => {
    setPending({ id: activity, what });
    try {
      const got = await send();
      if ("step" in got) {
        put(activity, (was) => ({ ...was, verdict: got, trouble: null }));
        keep(got.step);
        // A day may be kept by it: what tells of the streak and the week is read again where it is next shown.
        if ((got.score ?? null) !== null) void queryClient.invalidateQueries({ queryKey: learnKey(site, "labs", "board", lab.slug) });
        if (got.right) for (const part of ["streak", "home", "progress"]) void queryClient.invalidateQueries({ queryKey: learnKey(site, part) });
      } else {
        put(activity, (was) => ({ ...was, trouble: null }));
        keep(got);
      }
      return got;
    } catch (error) {
      put(activity, (was) => ({ ...was, verdict: null, trouble: troubleOf(error) }));
      return null;
    } finally {
      setPending(null);
    }
  };
  const check = async (activity: string, answer: { readonly number: number } | { readonly choice: number } | null) => {
    if (answer === null) {
      if (cellsUpTo(now.current, activity).at(-1)?.id !== activity) return put(activity, () => ({ ...NOT_ASKED, trouble: "Write your code in this activity's cell first." }));
      await ask(activity, "check", () => api.check(lab.slug, activity, { cells: now.current }));
      return;
    }
    const got = await ask(activity, "check", () => api.check(lab.slug, activity, answer));
    if (got !== null && "step" in got && !got.right && "choice" in answer) put(activity, (was) => ({ ...was, missed: [...was.missed, answer.choice] }));
  };
  const hint = (activity: string, of: number) => {
    const n = all[activity]?.hints.length ?? 0;
    void ask(activity, "hint", () => (n < of && all[activity]?.right !== true ? api.hint(lab.slug, activity, n + 1) : api.answer(lab.slug, activity)));
  };

  const book = useRef<HTMLDivElement>(null);
  const showCell = (cell: string) => {
    setResult(false);
    setTab("book");
    requestAnimationFrame(() => {
      const at = book.current?.querySelector(`[data-cell="${CSS.escape(cell)}"]`);
      at?.scrollIntoView({ block: "center" });
    });
  };
  const openOne = (activity: string | null) => {
    setSide("activities");
    setOpen(activity);
    if (activity !== null && !phone && cells.some((c) => c.id === activity)) showCell(activity);
  };
  const cellNames = (cell: string) => {
    const at = cells.findIndex((c) => c.id === cell);
    return at < 0 ? null : `Cell ${at + 1}`;
  };
  const headOf = (cell: string) => {
    const a = lab.list.find((x) => x.id === cell);
    if (a === undefined) return null;
    return (
      <p className="dl-head">
        {isRight(a) ? <CircleCheck aria-hidden="true" className="dl-yes-i" /> : null}
        <span>
          <b>{`${lab.list.indexOf(a) + 1}.`}</b>{" "}
          <span lang={lang} data-content>
            {a.title}
          </span>
        </span>
        {a.name === null ? null : <code>{a.name}</code>}
      </p>
    );
  };

  const left = (
    <>
      <div className="kit-pane-h dl-tabs" role="tablist" aria-label="Beside the notebook">
        {SIDES.map(([s, name, Icon]) => (
          <button key={s} type="button" role="tab" id={`${id}-t-${s}`} aria-selected={side === s} aria-controls={`${id}-side`} className={side === s ? "lw-tab lw-on" : "lw-tab"} onClick={() => setSide(s)}>
            <Icon aria-hidden="true" />
            {name}
          </button>
        ))}
      </div>
      <div className="dl-scroll" role="tabpanel" id={`${id}-side`} aria-labelledby={`${id}-t-${side}`} tabIndex={0}>
        {side === "activities" ? (
          <Activities
            lab={lab}
            steps={all}
            open={open}
            setOpen={openOne}
            lang={lang}
            of={(a) => {
              const after = lab.list.slice(lab.list.indexOf(a) + 1).find((x) => !isRight(x)) ?? lab.list.find((x) => !isRight(x));
              const source = all[a.id]?.answer?.source;
              return (
                <Activity
                  slug={lab.slug}
                  activity={a}
                  step={all[a.id]}
                  asked={asked[a.id] ?? NOT_ASKED}
                  pending={pending?.id === a.id ? pending.what : null}
                  signedIn={signedIn}
                  textLanguage={lab.textLanguage}
                  cellNames={cellNames}
                  onCheck={(answer) => void check(a.id, answer)}
                  onHint={() => hint(a.id, a.hints)}
                  onUse={cells.some((c) => c.id === a.id) && source != null ? (text) => (change(now.current.map((c) => (c.id === a.id ? { ...c, source: text } : c))), showCell(a.id)) : null}
                  onCell={cells.some((c) => c.id === a.id) ? () => showCell(a.id) : null}
                  next={after !== undefined ? { label: "Next", go: () => openOne(after.id) } : { label: "See your result", go: () => (setResult(true), setTab("book")) }}
                />
              );
            }}
          />
        ) : side === "data" ? (
          <div className="dl-side">
            {lab.data.map((d) => (
              <section key={d.file}>
                <h2>{d.file}</h2>
                <p className="nb-kept">{`${labSize(d)}, ${Math.round(d.bytes / 1000).toLocaleString("en-IN")} KB`}</p>
                <DataList columns={d.columns.map((c) => [c.name, c.what] as const)} note={d.note} lang={lang} />
              </section>
            ))}
          </div>
        ) : (
          <div className="dl-side">
            <Variables of={kernel.variables} />
          </div>
        )}
      </div>
    </>
  );
  const right = (
    <div className="dl-scroll dl-book" ref={book}>
      <div ref={kernel.holder} className="nb-frame" />
      {result ? <Result lab={lab} steps={all} lang={lang} open={openOne} back={() => setResult(false)} /> : null}
      <div className="dl-page" hidden={result}>
        <PythonBar kernel={kernel} begin={() => kernel.start(runGiven)} runAll={() => kernel.run(cells)} readAgain={runGiven} />
        {phone ? (
          <p className="nb-lost">
            <Laptop aria-hidden="true" />
            <span>Writing code is easier on a laptop. {signedIn ? "Your work is with your account, so you can go on there." : "Sign in, and you can go on there."}</span>
          </p>
        ) : null}
        {kernel.state === null ? (
          <section className="dl-intro">
            <p lang={lang} data-content>
              {lab.summary}
            </p>
            <ul lang={lang} data-content>
              {lab.learn.map((l) => (
                <li key={l}>
                  <CircleCheck aria-hidden="true" className="dl-yes-i" />
                  {l}
                </li>
              ))}
            </ul>
            <p className="nb-kept">When an activity asks for a table, keep its columns in the order it names them.</p>
          </section>
        ) : null}
        <Cells layout={layout} own={own} cells={cells} change={change} kernel={kernel} canRun={canRunIn(kernel.state)} lang={lang} headOf={headOf} onEnter={(cell) => lab.list.some((a) => a.id === cell) && setOpen(cell)} />
      </div>
    </div>
  );

  return (
    <div className="lw dl-work">
      <FocusBar
        back={{ href: href("labs"), label: "Back to Labs", onNavigate: (event) => (event.preventDefault(), go("labs")) }}
        title={
          <span lang={lang} data-content>
            {lab.title}
          </span>
        }
        after={
          <span className="dl-done">
            <Bar done={done} of={lab.list.length} />
            <b>{`${done} of ${lab.list.length}`}</b>
          </span>
        }
        right={
          finished && !result ? (
            <button type="button" className="ln-btn ln-btn-sm" onClick={() => (setResult(true), setTab("book"))}>
              Your result
            </button>
          ) : null
        }
        more={more}
      />
      {work.conflict ? (
        <div className="ln-notice ln-notice-error dl-bar" role="alert">
          <CircleAlert aria-hidden="true" />
          <span className="ln-grow">This notebook was changed on another page or device. Which one do you want?</span>
          <button type="button" className="ln-btn ln-btn-sm" onClick={work.useTheirs}>
            The other one
          </button>
          <button type="button" className="ln-btn ln-btn-sm" onClick={work.keepMine}>
            This one
          </button>
        </div>
      ) : null}
      <Panes<PaneId>
        className="lw-panes"
        open={panes.open}
        toggle={panes.toggle}
        phoneTab={tab}
        onPhoneTab={setTab}
        tabsLabel="Panes"
        panes={[
          { id: "side", label: "Tasks", icon: <ListChecks />, weight: 0.3, min: 320, rail: false, content: left },
          { id: "book", label: "Notebook", icon: <BookOpen />, weight: 0.7, min: 420, rail: false, content: right },
        ]}
      />
      <div className="lw-status">
        <span className="ln-faint lw-small" role="status">
          {online ? (signedIn || work.saved === "none" || work.saved === "nowhere" ? SAVED[work.saved] : "Kept on this device. Sign in to keep it with your account.") : "Offline: your cells stay on this device."}
        </span>
        <span className="ln-grow" />
        <span className="ln-faint lw-small lw-aside">Run: Ctrl Enter. Run and go on: Shift Enter.</span>
      </div>
    </div>
  );
}

function Result({ lab, steps, lang, open, back }: { readonly lab: LabPage; readonly steps: Readonly<Record<string, LabStep>>; readonly lang: string | undefined; readonly open: (id: string) => void; readonly back: () => void }) {
  const first = lab.list.filter((a) => steps[a.id]?.right === true && steps[a.id]?.tries === 1 && steps[a.id]?.helped === false).length;
  const helped = lab.list.filter((a) => steps[a.id]?.helped === true).length;
  const hard = lab.list.filter((a) => steps[a.id]?.helped === true || (steps[a.id]?.tries ?? 0) > 2);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  return (
    <section className="dl-result">
      <p className="dl-finished">
        <CircleCheck aria-hidden="true" className="dl-yes-i" />
        Finished
      </p>
      <h2 ref={heading} tabIndex={-1} lang={lang} data-content>
        {lab.title}
      </h2>
      <dl>
        <div>
          <dt>First try</dt>
          <dd>{`${first} of ${lab.list.length}`}</dd>
        </div>
        <div>
          <dt>With help</dt>
          <dd>{helped}</dd>
        </div>
      </dl>
      {hard.length === 0 ? null : (
        <>
          <h3>Do these again in a week</h3>
          <ul>
            {hard.map((a) => (
              <li key={a.id}>
                <button type="button" onClick={() => open(a.id)}>
                  {`${lab.list.indexOf(a) + 1}. `}
                  <span lang={lang} data-content>
                    {a.title}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="dl-row">
        <button type="button" className="ln-btn" onClick={back}>
          Back to the notebook
        </button>
        <ScreenLink to="labs" className="ln-btn ln-btn-pri">
          All labs
        </ScreenLink>
      </div>
    </section>
  );
}
