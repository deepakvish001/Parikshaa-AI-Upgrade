import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Inbox, Pause, Play, Users } from "lucide-react";
import { Dialog, Tabs, useToast } from "@parikshaa/brand/ui";
import type { ConsoleClient } from "../api.ts";
import type { Clarification, Contest, ContestApi, StaffSubmission, WallFilter, WallSort, WallTile } from "../contest-api.ts";
import { Banner, EmptyState, FigureStrip, SkeletonRows } from "./kit.tsx";
import { SubmissionDialog, VerdictPill } from "./ContestCandidate.tsx";
import { BoardPages } from "./ContestResults.tsx";
import { ago, failureText, Gate, ist, lengthOf, NEEDS, Pager, Photo, plural, ReasonDialog, type ContestCan } from "./Contests.tsx";

/**
 * A contest, live (docs/learn/CONTEST.md §3.3 A5): the figures that matter now, the wall of candidates (whoever needs
 * attention first, 24 a page, photos fetched as they scroll into view), the unfrozen scoreboard, the submissions as
 * they come, the judge, and the questions candidates ask. From the top bar the whole contest is told something,
 * paused, given time, ended early, or (before it starts) postponed; each with a reason, on the record.
 *
 * A tile's chips count what proctoring recorded (§6.2): observations for a person to weigh, never findings.
 */

const WALL_EVERY_MS = 5_000;

type Sub = "wall" | "board" | "submissions" | "judge" | "messages";

const STATUS_WORDS: Readonly<Record<WallTile["status"], string>> = {
  online: "Online",
  away: "Away",
  offline: "Offline",
  paused: "Paused",
  submitted: "Finished",
  not_started: "Not started",
};

/** A tile's chips: the counted signals worth a glance, in a word or two (the drawer says them in full). */
const CHIPS: Readonly<Record<string, string>> = {
  no_face: "No face",
  many_faces: "Faces",
  face_turned: "Turned",
  face_check_unavailable: "Face check",
  tab_hidden: "Tab",
  blur: "Focus",
  fullscreen_exit: "Full screen",
  paste_blocked: "Paste",
  large_paste: "Big paste",
  devtools: "Devtools",
  devtools_key: "Devtools key",
  second_screen: "2nd screen",
  voice: "Voice",
  camera_off: "Camera off",
  camera_blocked: "Camera dark",
  virtual_camera: "Virtual cam",
  frozen_camera: "Frozen cam",
  screen_share_off: "Share off",
  screen_missing: "No screen pics",
  offline: "Offline",
  device_cloned: "Two places",
  session_takeover: "Takeover",
  network_changed: "Network",
  third_eye_lost: "Phone lost",
  typing_burst: "Typing burst",
  late_entry: "Late",
};

export function ContestLive({ api, client, contest, can, onOpenCandidate }: { api: ContestApi; client: ConsoleClient; contest: Contest; can: ContestCan; onOpenCandidate: (attemptId: string) => void }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const [sub, setSub] = useState<Sub>("wall");
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<WallFilter>("all");
  const [sort, setSort] = useState<WallSort>("attention");
  const [acting, setActing] = useState<"announce" | "pause" | "resume" | "extend" | "end" | "postpone" | null>(null);
  const wall = useQuery({
    queryKey: ["contest", contest.id, "live", page, filter, sort],
    queryFn: () => api.live(contest.id, { page, filter, sort }),
    refetchInterval: WALL_EVERY_MS,
  });
  const open = useQuery({ queryKey: ["contest", contest.id, "clarifications", "open"], queryFn: () => api.clarifications(contest.id, true), refetchInterval: 10_000 });
  const live = contest.state === "live";
  const paused = contest.pausedAt !== null;
  const settle = async (next: Contest, said: string) => {
    queryClient.setQueryData(["contest", contest.id], next);
    await queryClient.invalidateQueries({ queryKey: ["contest", contest.id] });
    toast(said, "success");
  };
  const stats = wall.data?.stats;
  const openCount = open.data?.length ?? 0;
  const subs: readonly { readonly id: Sub; readonly label: string }[] = [
    { id: "wall", label: "Wall" },
    { id: "board", label: "Scoreboard" },
    ...(can.review ? [{ id: "submissions" as const, label: "Submissions" }] : []),
    { id: "judge", label: "Judge" },
    { id: "messages", label: openCount > 0 ? `Messages (${openCount})` : "Messages" },
  ];

  return (
    <>
      {contest.proctoring.startPin === true && (live || contest.state === "scheduled") ? <StartPin api={api} contestId={contest.id} /> : null}
      <div className="row ct-live-bar" role="toolbar" aria-label="The whole contest">
        {can.intervene && (live || contest.state === "scheduled") ? (
          <button type="button" className="secondary" onClick={() => setActing("announce")}>
            Announce
          </button>
        ) : null}
        {can.intervene && live ? (
          <button type="button" className="secondary" onClick={() => setActing(paused ? "resume" : "pause")}>
            {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            {paused ? "Resume the contest" : "Pause the contest"}
          </button>
        ) : null}
        {can.intervene && live ? (
          <button type="button" className="secondary" onClick={() => setActing("extend")}>
            Extend
          </button>
        ) : null}
        {live && can.publish !== "no" ? (
          <Gate allowed={can.publish} needs={NEEDS.publish} className="danger" onClick={() => setActing("end")}>
            End now
          </Gate>
        ) : null}
        {contest.state === "scheduled" && can.publish !== "no" ? (
          <Gate allowed={can.publish} needs={NEEDS.publish} className="secondary" onClick={() => setActing("postpone")}>
            Postpone
          </Gate>
        ) : null}
        <span className="spacer" />
        <span className="notice small">
          {live ? `Ends ${ist(wall.data?.endsAt ?? contest.endsAt, "clock")} IST` : contest.state === "scheduled" ? `Starts ${ist(contest.startsAt)} IST` : `Ended ${ist(contest.endedAt ?? contest.endsAt)} IST`}
        </span>
      </div>
      {paused ? (
        <Banner tone="warning" title={`The contest is paused (since ${ist(contest.pausedAt, "clock")} IST)`}>
          Candidates see “Paused”; Run and Submit wait. The time is given back to everyone on resuming.
        </Banner>
      ) : null}

      <FigureStrip
        label="The contest now"
        figures={[
          { label: "Live now", value: stats === undefined ? "…" : stats.live.toLocaleString("en-IN"), icon: Users, tone: "live" },
          { label: "Submissions / s", value: stats === undefined ? "…" : stats.submissionsPerSecond.toFixed(1) },
          {
            label: "Judge queue",
            value: stats === undefined ? "…" : stats.judgeQueue.toLocaleString("en-IN"),
            ...(stats !== undefined && stats.judgeQueue > 50 ? { tone: "attention" as const } : {}),
            onOpen: () => setSub("judge"),
          },
          {
            label: "Open flags",
            value: stats === undefined ? "…" : stats.openFlags.toLocaleString("en-IN"),
            ...(stats !== undefined && stats.openFlags > 0 ? { tone: "attention" as const } : {}),
            onOpen: () => {
              setFilter("flagged");
              setSub("wall");
            },
          },
        ]}
        line={[
          { label: "Verdict p95", value: stats?.judgeP95Ms == null ? "—" : `${(stats.judgeP95Ms / 1000).toFixed(1)} s` },
          { label: "Errors", value: stats === undefined ? "—" : stats.errors.toLocaleString("en-IN") },
          { label: "Questions waiting", value: openCount },
        ]}
      />

      <Tabs label="Live views" idBase="ct-live" value={sub} onChange={setSub} items={subs} />
      <div role="tabpanel" id={`ct-live-panel-${sub}`} aria-labelledby={`ct-live-tab-${sub}`} className="ct-tabpanel">
        {sub === "wall" ? (
          <section className="card" aria-label="The wall">
            <div className="bar filter-bar">
              <strong>Candidates</strong>
              {wall.data === undefined ? null : <span className="notice small">{plural(wall.data.total, "candidate")}</span>}
              <span className="spacer" />
              <label className="inline">
                Show{" "}
                <select
                  aria-label="Show on the wall"
                  value={filter}
                  onChange={(e) => {
                    setFilter(e.target.value as WallFilter);
                    setPage(1);
                  }}
                >
                  <option value="all">Everyone</option>
                  <option value="attention">Needing attention</option>
                  <option value="flagged">With signals</option>
                  <option value="offline">Offline</option>
                </select>
              </label>
              <label className="inline">
                Order{" "}
                <select aria-label="Order the wall" value={sort} onChange={(e) => setSort(e.target.value as WallSort)}>
                  <option value="attention">Attention first</option>
                  <option value="name">Name</option>
                  <option value="solved">Solved</option>
                  <option value="last_seen">Last seen</option>
                </select>
              </label>
            </div>
            {wall.isPending ? (
              <SkeletonRows rows={4} columns={4} label="Loading the wall…" />
            ) : wall.error !== null ? (
              <Banner tone="danger" title="Could not load the wall.">
                {failureText(wall.error)} It is asked for again every few seconds.
              </Banner>
            ) : wall.data.tiles.length === 0 ? (
              <EmptyState icon={Users} compact {...(filter === "all" ? {} : { action: { label: "Show everyone", onClick: () => setFilter("all") } })}>
                {filter === "all" ? "Candidates appear here once they enter the lobby." : "Nobody here just now."}
              </EmptyState>
            ) : (
              <>
                <ul className="ct-wall">
                  {wall.data.tiles.map((t) => (
                    <Tile key={t.attemptId} client={client} tile={t} now={Date.parse(wall.data.now)} onOpen={() => onOpenCandidate(t.attemptId)} />
                  ))}
                </ul>
                <Pager page={page} more={(page - 1) * 24 + wall.data.tiles.length < wall.data.total} onPage={setPage} />
              </>
            )}
          </section>
        ) : null}
        {sub === "board" ? (
          <section className="card" aria-label="Scoreboard">
            <p className="notice small">Staff see the board unfrozen; candidates see it as the contest&apos;s freeze leaves it.</p>
            <BoardPages api={api} contest={contest} refetchMs={10_000} onOpen={(row) => onOpenCandidate(row.attemptId)} />
          </section>
        ) : null}
        {sub === "submissions" && can.review ? <Feed api={api} client={client} contest={contest} can={can} /> : null}
        {sub === "judge" ? <Judge api={api} contest={contest} can={can} /> : null}
        {sub === "messages" ? <Messages api={api} contest={contest} can={can} onAnnounce={() => setActing("announce")} /> : null}
      </div>

      {acting === "announce" ? <Announce api={api} contest={contest} onClose={() => setActing(null)} /> : null}
      {acting !== null && acting !== "announce" ? (
        <ReasonDialog
          {...(acting === "pause"
            ? { title: "Pause the contest", intro: "Everyone's Run and Submit wait and every clock stops; the time paused is added back for all on resuming.", confirm: "Pause everyone", placeholder: "e.g. The judge is down" }
            : acting === "resume"
              ? { title: "Resume the contest", intro: "Clocks carry on, each with the paused time added.", confirm: "Resume", placeholder: "e.g. The judge is back" }
              : acting === "extend"
                ? { title: "Extend the contest", intro: "The end moves later for everyone still sitting.", confirm: "Extend", minutes: { label: "Extra minutes", min: 1, max: 240, initial: 10 } }
                : acting === "end"
                  ? { title: "End the contest now", intro: "Every open attempt is submitted at once, whatever time it had.", confirm: "End now", danger: true }
                  : {
                      title: "Postpone the start",
                      intro: "The start, the end, the lobby and registration all move later; everyone registered is emailed.",
                      confirm: "Postpone",
                      minutes: { label: "Minutes later", min: 5, max: 1440, initial: 30 },
                    })}
          onSubmit={async (reason, minutes) => {
            const next =
              acting === "pause"
                ? await api.pause(contest.id, reason)
                : acting === "resume"
                  ? await api.resume(contest.id, reason)
                  : acting === "extend"
                    ? await api.extend(contest.id, minutes, reason)
                    : acting === "end"
                      ? await api.end(contest.id, reason)
                      : await api.postpone(contest.id, minutes, reason);
            await settle(next, acting === "pause" ? "Paused" : acting === "resume" ? "Resumed" : acting === "extend" ? `Extended by ${lengthOf(minutes)}` : acting === "end" ? "Ended" : `Postponed by ${lengthOf(minutes)}`);
          }}
          onClose={() => setActing(null)}
        />
      ) : null}
    </>
  );
}

function Tile({ client, tile: t, now, onOpen }: { client: ConsoleClient; tile: WallTile; now: number; onOpen: () => void }) {
  const chips = Object.entries(t.counts)
    .filter(([kind, n]) => n > 0 && CHIPS[kind] !== undefined)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);
  const photo = (kind: "snapshot" | "screen" | "phone") => {
    const ref = t.latest[kind];
    return ref === undefined ? null : <Photo client={client} attemptId={t.attemptId} mediaId={ref.id} alt="" className={`ct-tile-${kind}`} />;
  };
  const said = [
    STATUS_WORDS[t.status],
    t.letter === null ? null : `on problem ${t.letter}`,
    `${t.solved} solved`,
    ...chips.map(([kind, n]) => `${CHIPS[kind]} ${n}`),
    t.unackedWarnings > 0 ? `${plural(t.unackedWarnings, "warning")} not read` : null,
    t.openCases > 0 ? plural(t.openCases, "open case") : null,
  ]
    .filter((x) => x !== null)
    .join(", ");
  return (
    <li className={`ct-tile ${t.status}${t.attention ? " attention" : ""}`}>
      <button type="button" className="ct-tile-open" onClick={onOpen} aria-label={`${t.displayName}: ${said}`}>
        <span className="ct-tile-photos" aria-hidden="true">
          {photo("snapshot") ?? <span className="ct-photo ct-photo-none">No camera</span>}
          {photo("screen")}
          {photo("phone")}
        </span>
        <span className="ct-tile-body" aria-hidden="true">
          <span className="ct-tile-name">
            <span className={`ct-dot ${t.status}`} />
            <strong>{t.displayName}</strong>
          </span>
          <span className="notice small">
            {STATUS_WORDS[t.status]}
            {t.lastSeenAt === null ? "" : ` · ${ago(t.lastSeenAt, now)}`}
            {t.letter === null ? "" : ` · on ${t.letter}`} · {t.solved} solved{t.score === null ? "" : ` · ${t.score} pts`}
          </span>
          {chips.length === 0 && t.unackedWarnings === 0 && t.openCases === 0 ? null : (
            <span className="ct-chips">
              {chips.map(([kind, n]) => (
                <span key={kind} className="pill attention">
                  {CHIPS[kind]} {n}
                </span>
              ))}
              {t.unackedWarnings > 0 ? <span className="pill">Warned</span> : null}
              {t.openCases > 0 ? <span className="pill bad">Case</span> : null}
            </span>
          )}
        </span>
      </button>
    </li>
  );
}

/**
 * The submissions as they come, newest first; a reviewer opens the code. Each poll asks for those after the newest one
 * held and, while any held is still judging, for those from the oldest judging one on again, so its verdict replaces
 * "Judging" (the server's `after` gives each submission once).
 */
function Feed({ api, client, contest, can }: { api: ContestApi; client: ConsoleClient; contest: Contest; can: ContestCan }) {
  const [letter, setLetter] = useState("");
  const [feed, setFeed] = useState<readonly StaffSubmission[]>([]);
  const [opened, setOpened] = useState<string | null>(null);
  const last = feed.reduce((n, s) => Math.max(n, s.seq), -1);
  const judging = feed.reduce<number | null>((n, s) => (s.verdict === "pending" && (n === null || s.seq < n) ? s.seq : n), null);
  const page = useQuery({
    queryKey: ["contest", contest.id, "feed", letter, last, judging],
    queryFn: async () => {
      const only = letter === "" ? {} : { letter };
      const [rechecked, fresh] = await Promise.all([
        judging === null ? [] : api.submissions(contest.id, { ...only, after: judging - 1, limit: 200 }),
        api.submissions(contest.id, { ...only, ...(last < 0 ? {} : { after: last }), limit: 200 }),
      ]);
      return [...rechecked, ...fresh];
    },
    refetchInterval: WALL_EVERY_MS,
  });
  useEffect(() => {
    const more = page.data;
    if (more === undefined || more.length === 0) return;
    setFeed((had) => {
      const byId = new Map(had.map((s) => [s.id, s]));
      for (const s of more) byId.set(s.id, s);
      return [...byId.values()].sort((a, b) => a.seq - b.seq).slice(-500);
    });
  }, [page.data]);
  const shown = [...feed].reverse();
  return (
    <section className="card" aria-label="Submissions">
      <div className="bar filter-bar">
        <strong>Submissions</strong>
        <span className="notice small">Newest first, as judged</span>
        <span className="spacer" />
        <label className="inline">
          Problem{" "}
          <select
            aria-label="Problem"
            value={letter}
            onChange={(e) => {
              setLetter(e.target.value);
              setFeed([]);
            }}
          >
            <option value="">All</option>
            {contest.problems.map((p) => (
              <option key={p.letter} value={p.letter}>
                {p.letter}
              </option>
            ))}
          </select>
        </label>
      </div>
      {page.error !== null ? (
        <Banner tone="danger" title="Could not load the submissions.">
          {failureText(page.error)}
        </Banner>
      ) : shown.length === 0 ? (
        page.isPending ? (
          <SkeletonRows rows={4} columns={6} label="Loading submissions…" />
        ) : (
          <p className="notice">No submissions yet.</p>
        )
      ) : (
        <div className="scroll" tabIndex={0} role="region" aria-label="Submissions table">
          <table>
            <thead>
              <tr>
                <th scope="col" className="num">
                  #
                </th>
                <th scope="col">Time (IST)</th>
                <th scope="col">Name</th>
                <th scope="col">Problem</th>
                <th scope="col">Language</th>
                <th scope="col">Verdict</th>
                <th scope="col" className="num">
                  Tests
                </th>
                <th scope="col" className="num">
                  Max time
                </th>
                <th scope="col">
                  <span className="visually-hidden">Code</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {shown.map((s) => (
                <tr key={s.id} className={s.voidedAt === null ? undefined : "ct-set-aside"}>
                  <td className="num">{s.seq}</td>
                  <td className="mono small">{ist(s.at, "time")}</td>
                  <td>{s.displayName}</td>
                  <td className="mono">{s.letter}</td>
                  <td>{s.language}</td>
                  <td>
                    <VerdictPill verdict={s.verdict} />
                    {s.afterEnd ? <span className="pill attention">After the end</span> : null}
                  </td>
                  <td className="num">{s.passed === null || s.total === null ? (s.score ?? "—") : `${s.passed}/${s.total}`}</td>
                  <td className="num">{s.maxTimeMs === null ? "—" : `${s.maxTimeMs} ms`}</td>
                  <td className="row-end">
                    <button type="button" className="quiet" aria-label={`Code of submission ${s.seq}`} onClick={() => setOpened(s.id)}>
                      Code
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {opened === null ? null : <SubmissionDialog api={api} client={client} contest={contest} submissionId={opened} can={can} onClose={() => setOpened(null)} />}
    </section>
  );
}

/** The judge: how busy it is, what waits, and a rejudge (§5.5). */
function Judge({ api, contest, can }: { api: ContestApi; contest: Contest; can: ContestCan }) {
  const stats = useQuery({ queryKey: ["contest", contest.id, "judge"], queryFn: () => api.judge(contest.id), refetchInterval: WALL_EVERY_MS });
  const toast = useToast();
  const [letter, setLetter] = useState(contest.problems[0]?.letter ?? "A");
  const [submissionId, setSubmissionId] = useState("");
  const [full, setFull] = useState(false);
  const [asking, setAsking] = useState(false);
  const lanes = (r: Readonly<Record<string, number>>) =>
    Object.entries(r)
      .map(([lane, n]) => `${lane} ${n}`)
      .join(" · ") || "—";
  return (
    <>
      <section className="card" aria-label="The judge">
        <div className="bar">
          <strong>The judge</strong>
        </div>
        {stats.isPending ? (
          <SkeletonRows rows={3} columns={2} label="Loading the judge…" />
        ) : stats.error !== null ? (
          <Banner tone="danger" title="Could not load the judge.">
            {failureText(stats.error)}
          </Banner>
        ) : (
          <dl className="ct-settings">
            {(
              [
                ["Running / at once", `${stats.data.running} / ${stats.data.concurrency}`],
                ["Waiting, by lane", lanes(stats.data.waiting)],
                ["Judged, by lane", lanes(stats.data.served)],
                ["Turned away (busy)", stats.data.refused],
                ["This contest's waiting", stats.data.pending],
                ["Oldest waiting since", stats.data.oldestPendingAt === null ? "—" : `${ist(stats.data.oldestPendingAt, "time")} IST`],
                ["Submissions / s", stats.data.submissionsPerSecond.toFixed(2)],
                ["Verdict p95 (5 min)", stats.data.verdictP95Ms === null ? "—" : `${(stats.data.verdictP95Ms / 1000).toFixed(1)} s`],
              ] as const
            ).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </section>
      {can.publish === "no" || contest.problems.length === 0 ? null : (
        <section className="card" aria-label="Rejudge">
          <div className="bar">
            <strong>Rejudge</strong>
          </div>
          <p className="notice small">After a fix to a problem&apos;s tests or checker. The whole set, without stopping at the first failure, is slower: it waits for the practice lane&apos;s turn.</p>
          <div className="grid">
            <div className="field">
              <label htmlFor="ct-rejudge-letter">Problem</label>
              <select id="ct-rejudge-letter" value={letter} onChange={(e) => setLetter(e.target.value)}>
                {contest.problems.map((p) => (
                  <option key={p.letter} value={p.letter}>
                    {p.letter}: {p.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="ct-rejudge-one">One submission (its id; empty for all)</label>
              <input id="ct-rejudge-one" value={submissionId} onChange={(e) => setSubmissionId(e.target.value.trim())} />
            </div>
          </div>
          <label className="inline ct-check">
            <input type="checkbox" checked={full} onChange={(e) => setFull(e.target.checked)} /> Every test (no early stop)
          </label>
          <div className="row">
            <Gate allowed={can.publish} needs={NEEDS.publish} className="secondary" onClick={() => setAsking(true)}>
              Rejudge…
            </Gate>
          </div>
          {asking ? (
            <ReasonDialog
              title={`Rejudge problem ${letter}`}
              intro={submissionId === "" ? "Every submission to it goes back to the judge; the board changes as verdicts come." : "This one submission goes back to the judge."}
              confirm="Rejudge"
              placeholder="e.g. Test 14's answer was wrong and is fixed"
              onSubmit={async (reason) => {
                const r = await api.rejudge(contest.id, letter, { reason, ...(submissionId === "" ? {} : { submissionId }), ...(full ? { full: true } : {}) });
                toast(`${plural(r.queued, "submission")} sent to the judge again`, "success");
              }}
              onClose={() => setAsking(false)}
            />
          ) : null}
        </section>
      )}
    </>
  );
}

/** Questions candidates ask (§2.1 step 5): answered to the asker alone, or to everyone as an announcement too. */
function Messages({ api, contest, can, onAnnounce }: { api: ContestApi; contest: Contest; can: ContestCan; onAnnounce: () => void }) {
  const all = useQuery({ queryKey: ["contest", contest.id, "clarifications", "all"], queryFn: () => api.clarifications(contest.id), refetchInterval: 10_000 });
  if (all.isPending) return <SkeletonRows rows={3} columns={2} label="Loading the questions…" />;
  if (all.error !== null)
    return (
      <Banner tone="danger" title="Could not load the questions.">
        {failureText(all.error)}
      </Banner>
    );
  const waiting = all.data.filter((c) => c.answer === null).sort((a, b) => Date.parse(a.askedAt) - Date.parse(b.askedAt));
  const answered = all.data.filter((c) => c.answer !== null).sort((a, b) => Date.parse(b.answeredAt ?? b.askedAt) - Date.parse(a.answeredAt ?? a.askedAt));
  return (
    <>
      <section className="card" aria-label="Questions waiting">
        <div className="bar">
          <strong>Questions waiting</strong>
          <span className="notice small">oldest first</span>
          <span className="spacer" />
          {can.intervene ? (
            <button type="button" className="secondary" onClick={onAnnounce}>
              Announce
            </button>
          ) : null}
        </div>
        {waiting.length === 0 ? (
          <EmptyState icon={Inbox} compact>
            No question waits for an answer.
          </EmptyState>
        ) : (
          <ul className="ct-questions">
            {waiting.map((q) => (
              <Question key={q.id} api={api} contest={contest} question={q} canAnswer={can.intervene} />
            ))}
          </ul>
        )}
      </section>
      {answered.length === 0 ? null : (
        <section className="card" aria-label="Answered">
          <div className="bar">
            <strong>Answered</strong>
          </div>
          <ul className="ct-questions">
            {answered.map((q) => (
              <li key={q.id}>
                <p>
                  <strong>{q.displayName}</strong>
                  {q.letter === null ? "" : ` · problem ${q.letter}`} <span className="notice small">· {ist(q.askedAt, "time")} IST</span>
                </p>
                <p>{q.question}</p>
                <p className="ct-answer">
                  {q.answer} <span className="notice small">— {q.answeredBy ?? "staff"}, {ist(q.answeredAt, "time")} IST{q.toAll ? " · to everyone" : " · to them only"}</span>
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

function Question({ api, contest, question: q, canAnswer }: { api: ContestApi; contest: Contest; question: Clarification; canAnswer: boolean }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const [answer, setAnswer] = useState("");
  const [toAll, setToAll] = useState(false);
  const send = useMutation({
    mutationFn: () => api.answer(contest.id, q.id, answer.trim(), toAll),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["contest", contest.id, "clarifications"] });
      toast(toAll ? "Answered to everyone" : `Answered to ${q.displayName}`, "success");
    },
  });
  const id = `ct-answer-${q.id}`;
  return (
    <li>
      <p>
        <strong>{q.displayName}</strong>
        {q.letter === null ? "" : ` · problem ${q.letter}`} <span className="notice small">· asked {ist(q.askedAt, "time")} IST</span>
      </p>
      <p>{q.question}</p>
      {canAnswer ? (
        <form
          aria-label={`Answer ${q.displayName}`}
          onSubmit={(e) => {
            e.preventDefault();
            if (answer.trim() !== "") send.mutate();
          }}
        >
          <label htmlFor={id}>Answer</label>
          <textarea id={id} maxLength={1000} value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="e.g. Yes, n can be 1. Read the constraints again." />
          <div className="row">
            <label className="inline">
              <input type="checkbox" checked={toAll} onChange={(e) => setToAll(e.target.checked)} /> To everyone (also as an announcement)
            </label>
            <span className="spacer" />
            <button type="submit" disabled={send.isPending || answer.trim() === ""}>
              Send the answer
            </button>
          </div>
          {send.error === null ? null : <p className="error">{failureText(send.error)}</p>}
        </form>
      ) : null}
    </li>
  );
}

function Announce({ api, contest, onClose }: { api: ContestApi; contest: Contest; onClose: () => void }) {
  const toast = useToast();
  const [message, setMessage] = useState("");
  const field = useRef<HTMLTextAreaElement>(null);
  const send = useMutation({
    mutationFn: () => api.announce(contest.id, message.trim()),
    onSuccess: () => {
      toast("Sent to everyone", "success");
      onClose();
    },
  });
  return (
    <Dialog label="Announce to everyone" onClose={onClose} initialFocus={field} dismissable={!send.isPending}>
      <form
        aria-label="Announce to everyone"
        onSubmit={(e) => {
          e.preventDefault();
          if (message.trim() !== "") send.mutate();
        }}
      >
        <h2 className="dialog-title">Announce to everyone</h2>
        <div className="field">
          <label htmlFor="ct-announcement">Message</label>
          <textarea ref={field} id="ct-announcement" maxLength={1000} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="e.g. Problem C, sample 2: the expected output is fixed." />
          <p className="notice small">On every candidate&apos;s screen within a beat (15 s), and kept in the record.</p>
        </div>
        {send.error === null ? null : (
          <p className="error" role="alert">
            {failureText(send.error)}
          </p>
        )}
        <div className="dialog-actions">
          <button type="button" className="quiet" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" disabled={send.isPending || message.trim() === ""}>
            Send to everyone
          </button>
        </div>
      </form>
    </Dialog>
  );
}

/** The start PIN, large, for the room's screen: students type it to enter (a classroom contest's). */
function StartPin({ api, contestId }: { api: ContestApi; contestId: string }) {
  const pin = useQuery({ queryKey: ["contest", contestId, "start-pin"], queryFn: () => api.startPin(contestId), staleTime: Infinity });
  if (pin.data === undefined) return null;
  return (
    <section className="ct-start-pin" aria-label="Start PIN">
      <span className="notice small">Start PIN: show this on the room&apos;s screen</span>
      <strong className="mono">{pin.data.pin}</strong>
    </section>
  );
}
