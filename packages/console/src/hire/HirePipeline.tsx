import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Columns3, LayoutList, MessageSquare, UserPlus } from "lucide-react";
import { Menu } from "@parikshaa/brand/ui";
import type { IntegrityLevel, Pipeline, PipelineRow, Recommendation } from "./hire-api.ts";
import { Btn, BtnTo, cell, count, day, daysSince, Face, Find, Head, Marks, None, Note, NotYet, Pick, plural, Read, Seg, Table, Tag, To, useHire, type Column } from "./hire-kit.tsx";
import { hasOpenSigns, kindIn, pipelineKey, waitingFor, wholePipeline } from "./hire-counts.ts";
import type { HireRoute } from "./hire-nav.ts";
import { integrityTag, JOB_STATUS, RECOMMENDATION, sourceName, standing, WORK_MODE } from "./hire-words.ts";
import { InvitePeople } from "./invite-people.tsx";
import { JobMenu, ShareButton } from "./job-actions.tsx";
import { DoingDialog, optionIcon, unmarked, useOptions, type Doing } from "./pipeline-actions.tsx";
import "./jobs.css";
import "./pipeline.css";

/** A job's applicants: who is in each round, found and sorted, as a table or a board; and what is done with one or many. */

const SHOW = [
  ["all", "Everyone"],
  ["waiting", "Waiting for me"],
  ["wrote", "With a message to read"],
  ["late", "Waiting too long"],
  ["in", "Still in"],
  ["sign", "With a sign"],
  ["unopened", "Not begun yet"],
  ["asked", "Asked to apply"],
  ["out", "Not moving on"],
] as const;
type Show = (typeof SHOW)[number][0];
const SORT = [
  ["overall", "Best overall"],
  ["resume", "Best resume"],
  ["new", "Newest"],
  ["far", "Furthest ahead"],
  ["long", "Longest in the round"],
] as const;
type Sort = (typeof SORT)[number][0];
const INTEGRITY: readonly (readonly [IntegrityLevel | "any", string])[] = [
  ["any", "Any"],
  ["not_checked", "Not yet"],
  ["clear", "Clear"],
  ["review", "Look at it"],
  ["high", "Look first"],
];
export interface Filters {
  readonly round: string | null;
  readonly find: string;
  readonly show: Show;
  readonly reading: Recommendation | "any";
  readonly integrity: IntegrityLevel | "any";
  readonly sort: Sort;
}

const position = (p: Pipeline, id: string | null) => p.job.rounds.find((r) => r.id === id)?.position ?? -1;
const over = (r: PipelineRow) => r.status !== "active" && r.status !== "invited";
/** The rows as asked for: those over last, whatever the order. */
export function chosenRows(p: Pipeline, f: Filters): readonly PipelineRow[] {
  const find = f.find.trim().toLowerCase();
  const shown = (r: PipelineRow): boolean => {
    switch (f.show) {
      case "all":
        return r.status !== "invited" && r.status !== "not_claimed";
      case "waiting":
        return waitingFor(r, kindIn(p, r.roundId)) !== null;
      case "wrote":
        return r.unread;
      case "late":
        return r.pastSla;
      case "in":
        return r.status === "active";
      case "sign":
        return hasOpenSigns(r);
      case "unopened":
        return r.status === "active" && (r.current?.status === "invited" || r.current?.status === "expired") && kindIn(p, r.roundId) !== "offer";
      case "asked":
        return r.status === "invited" || r.status === "not_claimed";
      case "out":
        return over(r);
    }
  };
  const by: Record<Sort, (a: PipelineRow, b: PipelineRow) => number> = {
    overall: (a, b) => (b.overall ?? -1) - (a.overall ?? -1),
    resume: (a, b) => (b.screening?.score ?? -1) - (a.screening?.score ?? -1),
    new: (a, b) => b.createdAt.localeCompare(a.createdAt),
    far: (a, b) => position(p, b.roundId) - position(p, a.roundId),
    long: (a, b) => a.roundSince.localeCompare(b.roundSince),
  };
  return p.rows
    .filter((r) => (f.round === null || r.roundId === f.round) && (find === "" || r.name.toLowerCase().includes(find) || r.ref.toLowerCase().includes(find)) && shown(r) && (f.reading === "any" || r.screening?.recommendation === f.reading) && (f.integrity === "any" || r.integrity.level === f.integrity))
    .sort((a, b) => Number(over(a)) - Number(over(b)) || by[f.sort](a, b) || a.createdAt.localeCompare(b.createdAt));
}

export default function HirePipeline({ at }: { at: Extract<HireRoute, { page: "job" }> }) {
  const { api } = useHire();
  const pipeline = useQuery({ queryKey: pipelineKey(at.jobId), queryFn: () => wholePipeline(api, at.jobId) });
  return (
    <div className="hr-page">
      <Read query={pipeline} what="Loading the applicants">
        {(p) => <Applicants p={p} at={at} />}
      </Read>
    </div>
  );
}

const FIRST = 25;
function Applicants({ p, at }: { p: Pipeline; at: Extract<HireRoute, { page: "job" }> }) {
  const { api, can, go, has } = useHire();
  const job = useQuery({ queryKey: ["hire", "job", p.job.id], queryFn: () => api.job(p.job.id) });
  const [rest, setRest] = useState<Omit<Filters, "round">>({ find: "", show: "all", reading: "any", integrity: "any", sort: "overall" });
  const [all, setAll] = useState(false);
  const [view, setView] = useState<"table" | "board">("table");
  const [ticked, setTicked] = useState<ReadonlySet<string>>(new Set());
  const [doing, setDoing] = useState<Doing | null>(null);
  const [inviting, setInviting] = useState(false);
  const optionsFor = useOptions(p.job.rounds);
  const round = p.job.rounds.some((r) => r.id === at.round) ? at.round! : null;
  const filters = useMemo<Filters>(() => ({ ...rest, round: view === "board" ? null : round }), [rest, round, view]);
  const rows = useMemo(() => chosenRows(p, filters), [p, filters]);
  const set = (patch: Partial<typeof rest>) => {
    setRest((f) => ({ ...f, ...patch }));
    setTicked(new Set());
    setAll(false);
  };
  const openRound = (id: string | null) => {
    setTicked(new Set());
    setAll(false);
    go({ page: "job", jobId: p.job.id, ...(id === null ? {} : { round: id }) }, { replace: true });
  };

  const decides = can("hire:decide");
  const applied = p.rows.filter((r) => r.status !== "invited" && r.status !== "not_claimed").length;
  const asked = p.rows.length - applied;
  const picked = rows.filter((r) => ticked.has(r.id) && r.status === "active");
  const people = picked.map((r) => ({ id: r.id, name: r.name, roundId: r.roundId, state: r.current?.status, active: true, unmarked: unmarked(p.job.rounds, (id) => r.rounds[id]) }));
  const more = optionsFor(people);
  const tick = (ids: readonly string[], on: boolean) => setTicked((had) => new Set(on ? [...had, ...ids] : [...had].filter((id) => !ids.includes(id))));
  const read = p.rows.some((r) => r.screening?.recommendation != null);
  const j = job.data;
  const filtered = rest.find !== "" || rest.show !== "all" || rest.reading !== "any" || rest.integrity !== "any" || round !== null;

  return (
    <>
      <Head
        title={p.job.title}
        sub={`${j === undefined ? "" : `${[j.location, WORK_MODE[j.workMode].toLowerCase()].filter((x) => x !== "").join(", ")}. `}${plural(applied, "applicant")}${j === undefined ? "" : ` for ${plural(j.openings, "seat")}`}.`}
      >
        {p.rows.length === 0 ? null : (
          <Seg
            label="View"
            value={view}
            options={[
              ["table", "Table", LayoutList],
              ["board", "Board", Columns3],
            ]}
            onPick={(v) => {
              setTicked(new Set());
              setView(v);
            }}
          />
        )}
        {p.job.status === "open" ? null : <Tag tone={JOB_STATUS[p.job.status][1]}>{JOB_STATUS[p.job.status][0]}</Tag>}
        {j === undefined ? null : <ShareButton job={{ ...j, active: p.counts.byStatus.active ?? 0, applicants: applied }} />}
        {decides && p.job.status === "open" ? (
          <Btn icon={UserPlus} onClick={() => setInviting(true)}>
            Invite
          </Btn>
        ) : null}
        {has("report") ? <BtnTo to={{ page: "report", jobId: p.job.id }}>Report</BtnTo> : null}
        {j === undefined ? null : <JobMenu job={{ ...j, active: p.counts.byStatus.active ?? 0, applicants: applied }} onGone={() => go({ page: "jobs" })} />}
      </Head>
      {j?.takenDown == null ? null : <Note tone="bad">Parikshaa took this job down on {day(j.takenDown.at)}: {j.takenDown.reason}</Note>}
      {j?.status === "held" && j.heldReason !== null ? <Note tone="warn">{j.heldReason}</Note> : null}

      {view === "board" ? null : (
        <div className="hr-tally" role="group" aria-label="Round">
          {[{ id: null, title: "Everyone", n: applied }, ...p.job.rounds.map((r) => ({ id: r.id, title: r.title, n: p.counts.byRound[r.id] ?? 0 }))].map((r) => (
            <button key={r.id ?? ""} type="button" aria-pressed={round === r.id} onClick={() => openRound(r.id)}>
              <b className="num">{count(r.n)}</b>
              <span>{r.title}</span>
            </button>
          ))}
        </div>
      )}

      <section className="hr-box" aria-label="Applicants">
        <div className="hr-box-head hr-sieve">
          <Find label="Find a name" value={rest.find} onFind={(find) => set({ find })} />
          <Pick inline label="Show" value={rest.show} options={SHOW.filter(([s]) => s !== "asked" || asked > 0)} onPick={(show) => set({ show })} />
          {read ? <Pick inline label="AI reading" value={rest.reading} options={[["any", "Any"], ...(["advance", "hold", "low_match"] as const).map((r) => [r, RECOMMENDATION[r][0]] as const)]} onPick={(reading) => set({ reading })} /> : null}
          <Pick inline label="Integrity" value={rest.integrity} options={INTEGRITY} onPick={(integrity) => set({ integrity })} />
          <Pick inline label="Sort" value={rest.sort} options={SORT} onPick={(sort) => set({ sort })} />
        </div>
        {picked.length === 0 ? null : (
          <div className="hr-bulk" role="group" aria-label="With those chosen">
            <b role="status">{count(picked.length)} chosen</b>
            <span className="hr-grow" />
            {has("compare") && picked.length > 1 && picked.length < 5 ? (
              <BtnTo small icon={Columns3} to={{ page: "compare", jobId: p.job.id, ids: picked.map((r) => r.id) }}>
                Compare
              </BtnTo>
            ) : null}
            <Btn small onClick={() => setDoing({ do: "reject", people, recommendation: rest.reading === "any" ? undefined : rest.reading })}>
              Not moving on
            </Btn>
            <Btn small kind="main" icon={ArrowRight} onClick={() => setDoing({ do: "move", people, to: "next" })}>
              Move to next round
            </Btn>
            <Menu
              label="More for those chosen"
              items={[
                ...more.map((o) => {
                  const Icon = optionIcon(o.kind);
                  return { label: o.label, icon: <Icon />, onSelect: () => setDoing(o.doing) };
                }),
                { label: "Move to a round…", icon: <ArrowRight />, onSelect: () => setDoing({ do: "move", people }) },
                { label: "Choose nobody", onSelect: () => setTicked(new Set()) },
              ]}
            />
          </div>
        )}
        {rows.length === 0 ? (
          <None
            action={
              filtered ? (
                <Btn
                  onClick={() => {
                    set({ find: "", show: "all", reading: "any", integrity: "any" });
                    openRound(null);
                  }}
                >
                  Show everyone
                </Btn>
              ) : undefined
            }
          >
            {filtered ? "Nobody here right now." : p.job.status === "draft" ? "Nobody can apply until the job is published." : "Nobody has applied yet. Share the link, or invite people you know."}
          </None>
        ) : view === "table" ? (
          <Rows p={p} rows={all ? rows : rows.slice(0, FIRST)} total={rows.length} ticked={ticked} {...(decides ? { onTick: tick } : {})} onAll={() => setAll(true)} />
        ) : (
          <Board p={p} rows={rows} ticked={ticked} {...(decides ? { onTick: tick } : {})} />
        )}
      </section>
      {inviting ? <InvitePeople jobId={p.job.id} onClose={() => setInviting(false)} /> : null}
      {doing === null ? null : (
        <DoingDialog
          jobId={p.job.id}
          rounds={p.job.rounds}
          doing={doing}
          onDone={(changed) => {
            setDoing(null);
            if (changed) setTicked(new Set());
          }}
        />
      )}
    </>
  );
}

const COLUMNS = {
  tick: { name: "Choose", hidden: true, className: "hr-tickc" },
  who: { name: "Candidate" },
  round: { name: "Round", drop: 2 },
  resume: { name: "Resume", drop: 1 },
  test: { name: "Test", drop: 2 },
  talks: { name: "Interviews", drop: 1 },
  overall: { name: "Overall" },
  integrity: { name: "Integrity", drop: 2 },
  status: { name: "Status", drop: 3 },
} as const satisfies Record<string, Column>;
type OnTick = (ids: readonly string[], on: boolean) => void;

/** Marks in the rounds of these kinds: the latest there are. */
const marksIn = (p: Pipeline, r: PipelineRow, kinds: readonly string[]): number | null => p.job.rounds.filter((x) => kinds.includes(x.kind)).map((x) => r.rounds[x.id]?.score ?? null).filter((s) => s !== null).at(-1) ?? null;
/** The interviews' marks; an AI's own until a person agrees, said to be so (B49). */
function Talks({ p, r }: { p: Pipeline; r: PipelineRow }) {
  const counted = marksIn(p, r, ["ai_interview", "interview"]);
  const draft = p.job.rounds.map((x) => r.rounds[x.id]?.aiScore).filter((s) => s !== undefined).at(-1);
  if (counted !== null || draft === undefined) return <Plain value={counted} />;
  return (
    <span className="hr-mut" title="By the AI. It counts once a person agrees">
      {draft} AI<span className="visually-hidden">, not counted yet</span>
    </span>
  );
}
/** The test's marks, or how many of its answers wait for one of the team. */
function Test({ p, r }: { p: Pipeline; r: PipelineRow }) {
  const waits = p.job.rounds.map((x) => r.rounds[x.id]?.toMark ?? 0).find((n) => n > 0);
  return waits === undefined ? <Plain value={marksIn(p, r, ["assessment"])} /> : <Tag tone="warn">{waits} to mark</Tag>;
}
const Plain = ({ value }: { value: number | null }) => (value === null ? <NotYet /> : <>{Math.round(value)}</>);

function Rows({ p, rows, total, ticked, onTick, onAll }: { p: Pipeline; rows: readonly PipelineRow[]; total: number; ticked: ReadonlySet<string>; onTick?: OnTick; onAll: () => void }) {
  const { tick, ...others } = COLUMNS;
  const may = rows.filter((r) => r.status === "active").map((r) => r.id);
  const every = may.length > 0 && may.every((id) => ticked.has(id));
  return (
    <>
      {onTick === undefined || may.length === 0 ? null : (
        <label className="hr-every">
          <input type="checkbox" checked={every} onChange={(e) => onTick(may, e.target.checked)} />
          Choose all {count(may.length)} shown
        </label>
      )}
      <Table label="Applicants" columns={onTick === undefined ? Object.values(others) : [tick, ...Object.values(others)]}>
        {rows.map((r) => {
          const kind = kindIn(p, r.roundId);
          const [status, tone] = standing(r, kind);
          const [level, levelTone, icon] = integrityTag(r.integrity);
          const n = daysSince(r.roundSince);
          return (
            <tr key={r.id} className={over(r) ? "hr-over" : undefined}>
              {onTick === undefined ? null : (
                <td className={cell(COLUMNS.tick)}>{r.status === "active" ? <input type="checkbox" className="hr-tick" aria-label={`Choose ${r.name}`} checked={ticked.has(r.id)} onChange={(e) => onTick([r.id], e.target.checked)} /> : null}</td>
              )}
              <td className="hr-who">
                <span className="hr-row">
                  <Face name={r.name} />
                  <To className="hr-name" to={{ page: "applicant", jobId: p.job.id, applicationId: r.id }}>
                    {r.name}
                  </To>
                  {r.unread ? <Wrote jobId={p.job.id} id={r.id} name={r.name} /> : null}
                </span>
              </td>
              <td className={cell(COLUMNS.round)}>
                {p.job.rounds.find((x) => x.id === r.roundId)?.title ?? "Not applied yet"}
                {r.status !== "active" ? null : <p className={r.pastSla ? "hr-late" : "hr-mut hr-xs"}>{n === 0 ? "Since today" : `For ${plural(n, "day")}`}</p>}
              </td>
              <td className={cell({ ...COLUMNS.resume, className: "num" })}>
                <Plain value={r.screening?.score ?? null} />
              </td>
              <td className={cell({ ...COLUMNS.test, className: "num" })}>
                <Test p={p} r={r} />
              </td>
              <td className={cell({ ...COLUMNS.talks, className: "num" })}>
                <Talks p={p} r={r} />
              </td>
              <td>
                <Marks value={r.overall} />
              </td>
              <td className={cell(COLUMNS.integrity)}>
                <Tag tone={levelTone} icon={icon}>
                  {level}
                </Tag>
              </td>
              <td className={cell(COLUMNS.status)}>
                <Tag tone={tone}>{status}</Tag>
              </td>
            </tr>
          );
        })}
      </Table>
      {total > rows.length ? (
        <div className="hr-foot">
          <Btn small onClick={onAll}>
            Show all {count(total)}
          </Btn>
        </div>
      ) : null}
    </>
  );
}

/** They wrote, and nobody has read it: straight to their messages. */
const Wrote = ({ jobId, id, name }: { jobId: string; id: string; name: string }) => (
  <To className="hr-wrote" to={{ page: "applicant", jobId, applicationId: id, tab: "messages" }} aria-label={`Message to read: ${name}`}>
    <MessageSquare aria-hidden="true" />
    New
  </To>
);

/** A column a round. Moving is a button's, never a drag's: it writes to people, and works by keyboard. */
function Board({ p, rows, ticked, onTick }: { p: Pipeline; rows: readonly PipelineRow[]; ticked: ReadonlySet<string>; onTick?: OnTick }) {
  return (
    <div className="hr-board" tabIndex={0} role="group" aria-label="Applicants by round" style={{ gridTemplateColumns: `repeat(${p.job.rounds.length}, minmax(212px, 1fr))` }}>
      {p.job.rounds.map((round) => {
        const here = rows.filter((r) => r.roundId === round.id && r.status === "active");
        return (
          <section key={round.id} aria-label={round.title}>
            <h2>
              {round.title} <span className="num hr-mut">{count(here.length)}</span>
            </h2>
            {here.length === 0 ? (
              <p className="hr-mut hr-sm hr-pad">Nobody here</p>
            ) : (
              <ul>
                {here.map((r) => {
                  const [status, tone] = standing(r, round.kind);
                  return (
                    <li key={r.id}>
                      <div className="hr-row">
                        {onTick === undefined ? null : <input type="checkbox" className="hr-tick" aria-label={`Choose ${r.name}`} checked={ticked.has(r.id)} onChange={(e) => onTick([r.id], e.target.checked)} />}
                        <To className="hr-name hr-grow" to={{ page: "applicant", jobId: p.job.id, applicationId: r.id }}>
                          {r.name}
                        </To>
                        <b className="num">
                          <span className="visually-hidden">Overall </span>
                          <Plain value={r.overall} />
                        </b>
                      </div>
                      <div className="hr-row hr-wrap hr-card-tags">
                        <Tag tone={tone}>{status}</Tag>
                        {r.unread ? <Wrote jobId={p.job.id} id={r.id} name={r.name} /> : null}
                        {hasOpenSigns(r) ? <Tag tone={integrityTag(r.integrity)[1]} icon={integrityTag(r.integrity)[2]}>{integrityTag(r.integrity)[0]}</Tag> : null}
                      </div>
                      <p className={r.pastSla ? "hr-late" : "hr-mut hr-xs"}>
                        {daysSince(r.roundSince) === 0 ? "Since today" : `For ${plural(daysSince(r.roundSince), "day")}`}, from {sourceName(r.source, r.sourceTag)}
                      </p>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}
