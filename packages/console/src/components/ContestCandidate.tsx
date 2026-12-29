import { lazy, Suspense, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Dialog, Drawer, Tabs, useToast } from "@parikshaa/brand/ui";
import type { CodePlayback, ConsoleClient } from "../api.ts";
import type { CandidateRecord, Contest, ContestApi, MediaKind, StaffSubmissionDetail, VerdictSummary } from "../contest-api.ts";
import { Banner, SkeletonRows } from "./kit.tsx";
import { PlaybackDrawer } from "./Playback.tsx";
import { ProctoringReview } from "./Proctoring.tsx";
import { ago, EVENT_WORDS, failureText, Gate, identityDecider, IdentityWho, ist, NEEDS, Photo, plural, ReasonDialog, SOURCE_WORDS, type ContestCan } from "./ContestKit.tsx";

/**
 * One candidate in a contest (docs/learn/CONTEST.md §3.3 A6), from the wall, the registrations or the board: who they
 * are, the latest photos, everything recorded on one timeline, their submissions, their identity, any cases, and what
 * staff may do. Each tab and each action is there only for a role that has it: an invigilator sees verdicts but no
 * code (attempt:review), warns and pauses but never voids (attempt:void); the real address and browser are a
 * reviewer's (§6.1). What is recorded is for a person to weigh: the drawer says so and decides nothing.
 */

type Tab = "live" | "timeline" | "submissions" | "identity" | "integrity" | "checks" | "actions";

const CandidateChecksTab = lazy(() => import("./ContestChecksPanel.tsx").then((m) => ({ default: m.CandidateChecksTab })));

const VERDICT_WORDS: Readonly<Record<string, string>> = {
  pending: "Judging",
  accepted: "Accepted",
  partial: "Partly",
  wrong_answer: "Wrong answer",
  time_limit: "Time limit",
  memory_limit: "Memory limit",
  runtime_error: "Runtime error",
  compile_error: "Compile error",
  judge_error: "Judge error",
};
export const verdictWord = (v: string) => VERDICT_WORDS[v] ?? v;
export function VerdictPill({ verdict }: { verdict: string }) {
  const tone = verdict === "accepted" ? " ok" : verdict === "pending" ? "" : verdict === "partial" || verdict === "judge_error" ? " attention" : " bad";
  return <span className={`pill${tone}`}>{verdictWord(verdict)}</span>;
}

export const MEDIA_WORDS: Readonly<Record<MediaKind, string>> = { selfie: "Selfie", id: "Photo ID", snapshot: "Webcam", screen: "Screen", phone: "Phone", room: "Room" };

/** Ready warnings an invigilator sends with a click (§2.3); their own words otherwise. */
const WARNINGS: readonly { readonly id: string; readonly label: string; readonly message: string }[] = [
  { id: "eyes", label: "Eyes on your screen", message: "Please keep your eyes on your own screen." },
  { id: "face", label: "Face the camera", message: "Your face is not clearly visible. Please sit facing the camera." },
  { id: "quiet", label: "Quiet, please", message: "We can hear talking. Please keep the room quiet." },
  { id: "fullscreen", label: "Stay in full screen", message: "Please stay in full screen until you finish." },
  { id: "alone", label: "Alone in the room", message: "Only you should be in the room during the contest." },
  { id: "phone", label: "Phone away", message: "Please put your phone away, out of reach." },
];

/** A file the browser saves. */
export function saveBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function CandidateDrawer({ api, client, contest, attemptId, can, onClose }: { api: ContestApi; client: ConsoleClient; contest: Contest; attemptId: string; can: ContestCan; onClose: () => void }) {
  const record = useQuery({
    queryKey: ["contest", contest.id, "candidate", attemptId],
    queryFn: () => api.candidate(contest.id, attemptId),
    refetchInterval: contest.state === "live" ? 10_000 : false,
  });
  const [tab, setTab] = useState<Tab>("live");
  const name = record.data?.registration.displayName ?? "Candidate";
  const actions = can.intervene || can.void || can.evidence !== "no";
  const tabs: readonly { readonly id: Tab; readonly label: string }[] = [
    { id: "live", label: "Live" },
    { id: "timeline", label: "Timeline" },
    { id: "submissions", label: "Submissions" },
    { id: "identity", label: "Identity" },
    ...(can.review ? [{ id: "integrity" as const, label: "Integrity" }] : []),
    ...(can.review && Object.values(contest.checks ?? {}).some(Boolean) ? [{ id: "checks" as const, label: "Checks" }] : []),
    ...(actions ? [{ id: "actions" as const, label: "Actions" }] : []),
  ];
  return (
    <Drawer label={`Candidate: ${name}`} onClose={onClose} className="ct-drawer">
      {record.isPending ? (
        <SkeletonRows rows={5} columns={2} label="Loading the candidate…" />
      ) : record.error !== null ? (
        <Banner tone="danger" title="Could not load this candidate.">
          {failureText(record.error)}
        </Banner>
      ) : (
        <>
          <Header record={record.data} can={can} onClose={onClose} />
          <Tabs label={`${name}: record`} idBase="ct-cand" value={tab} onChange={setTab} items={tabs} />
          <div role="tabpanel" id={`ct-cand-panel-${tab}`} aria-labelledby={`ct-cand-tab-${tab}`} className="ct-drawer-panel">
            {tab === "live" ? <LiveTab client={client} record={record.data} /> : null}
            {tab === "timeline" ? <TimelineTab client={client} record={record.data} /> : null}
            {tab === "submissions" ? <SubmissionsTab api={api} client={client} contest={contest} record={record.data} can={can} /> : null}
            {tab === "identity" ? <IdentityTab client={client} record={record.data} can={can} onClose={onClose} /> : null}
            {tab === "integrity" ? <IntegrityTab api={api} contest={contest} attemptId={attemptId} /> : null}
            {tab === "checks" ? (
              <Suspense fallback={<SkeletonRows rows={3} columns={2} label="Loading their checks…" />}>
                <CandidateChecksTab api={api} contest={contest} attemptId={attemptId} />
              </Suspense>
            ) : null}
            {tab === "actions" ? <ActionsTab api={api} contest={contest} record={record.data} can={can} /> : null}
          </div>
        </>
      )}
    </Drawer>
  );
}

function Header({ record, can, onClose }: { record: CandidateRecord; can: ContestCan; onClose: () => void }) {
  const r = record.registration;
  const device = record.devices.find((d) => d.state === "active") ?? record.devices[0];
  const pausedNow = record.pauses.some((p) => p.endedAt === null);
  return (
    <header className="ct-drawer-head">
      <div className="bar">
        <h2 className="dialog-title">{r.displayName}</h2>
        <span className="pill">{record.attempt.state.replace("_", " ")}</span>
        {pausedNow ? <span className="pill attention">Paused</span> : null}
        {r.state === "disqualified" ? <span className="pill bad">Disqualified</span> : null}
        <span className="spacer" />
        <button type="button" className="quiet" onClick={onClose}>
          Close
        </button>
      </div>
      <dl className="ct-facts">
        <div>
          <dt>Account</dt>
          <dd>
            {r.learnerName} · {r.learnerEmail}
          </dd>
        </div>
        <div>
          <dt>Device</dt>
          <dd>{device === undefined ? "—" : `${device.state === "active" ? "Active" : device.state === "superseded" ? "Taken over" : "Released"}, seen ${ago(device.lastSeenAt)}${device.switches > 0 ? ` · ${plural(device.switches, "switch", "switches")}` : ""}`}</dd>
        </div>
        <div>
          <dt>Address</dt>
          <dd className="mono">{r.ip ?? "—"}</dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>{record.eye === null || record.eye.state === "none" ? "None" : `${record.eye.state}${record.eye.phoneLabel === null ? "" : ` · ${record.eye.phoneLabel}`}${record.eye.lastPhotoAt === null ? "" : ` · last photo ${ago(record.eye.lastPhotoAt)}`}`}</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>
            {record.attempt.startedAt === null ? "Not started" : `Started ${ist(record.attempt.startedAt, "clock")}`}
            {record.attempt.expiresAt === null ? "" : ` · ends ${ist(record.attempt.expiresAt, "clock")}`}
            {record.attempt.submittedAt === null ? "" : ` · submitted ${ist(record.attempt.submittedAt, "clock")}`} IST
          </dd>
        </div>
      </dl>
      {can.review && record.origins !== null && record.origins.length > 0 ? (
        <details className="ct-origins">
          <summary>Addresses and browsers ({record.origins.length})</summary>
          <ul>
            {record.origins.map((o) => (
              <li key={`${o.ip}|${o.userAgent}|${o.firstSeenAt}`}>
                <span className="mono">{o.ip}</span> · {o.userAgent} · from {ist(o.firstSeenAt, "time")}
              </li>
            ))}
          </ul>
        </details>
      ) : null}
      <p className="notice small">What proctoring recorded is for a person to weigh. None of it decides anything by itself.</p>
    </header>
  );
}

/** The latest photo of each kind, large. */
function LiveTab({ client, record }: { client: ConsoleClient; record: CandidateRecord }) {
  const latest = (kind: MediaKind) => record.media.filter((m) => m.kind === kind).sort((a, b) => Date.parse(b.takenAt) - Date.parse(a.takenAt))[0];
  const kinds: readonly MediaKind[] = ["snapshot", "screen", "phone"];
  const counted = Object.entries(record.counts)
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1]);
  return (
    <>
      <div className="ct-live-photos">
        {kinds.map((kind) => {
          const m = latest(kind);
          return (
            <figure key={kind}>
              {m === undefined ? (
                <div className="ct-photo ct-photo-none">No {MEDIA_WORDS[kind].toLowerCase()} photo</div>
              ) : (
                <Photo client={client} attemptId={record.attempt.id} mediaId={m.id} alt={`${MEDIA_WORDS[kind]} photo of ${record.registration.displayName} at ${ist(m.takenAt, "time")}`} eager />
              )}
              <figcaption>
                {MEDIA_WORDS[kind]}
                {m === undefined ? "" : ` · ${ist(m.takenAt, "time")} IST`}
              </figcaption>
            </figure>
          );
        })}
      </div>
      <h3>Counts so far</h3>
      {counted.length === 0 ? (
        <p className="notice">Nothing recorded.</p>
      ) : (
        <ul className="ct-chips">
          {counted.map(([kind, n]) => (
            <li key={kind} className="pill">
              {EVENT_WORDS[kind.split(".")[0] ?? kind] ?? kind}
              {kind.endsWith(".phone") ? " (phone)" : ""} {n}
            </li>
          ))}
        </ul>
      )}
      {record.warnings.length === 0 ? null : (
        <>
          <h3>Warnings sent</h3>
          <ul className="ct-list-plain">
            {record.warnings.map((w) => (
              <li key={w.id}>
                <span className="notice small">
                  {ist(w.sentAt, "time")} · {w.sentBy} · {w.ackedAt === null ? "not read yet" : `read ${ist(w.ackedAt, "time")}`}
                </span>
                <span>{w.message}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

type Moment = { readonly at: string; readonly key: string; readonly kind: string } & ({ readonly type: "event"; readonly source: string; readonly detail: string } | { readonly type: "photo"; readonly id: string; readonly trigger: string | null });

/** Events and photos on one line of time, by the server's clock (§6.2: the page's own time is only a detail). */
function TimelineTab({ client, record }: { client: ConsoleClient; record: CandidateRecord }) {
  const [filter, setFilter] = useState("all");
  const [shown, setShown] = useState(100);
  const moments: readonly Moment[] = [
    ...record.events.map(
      (e): Moment => ({
        type: "event",
        at: e.at,
        key: `e${e.id}`,
        kind: e.kind,
        source: e.source,
        detail:
          e.detail === null
            ? ""
            : Object.entries(e.detail)
                .map(([k, v]) => `${k} ${String(v)}`)
                .join(", "),
      }),
    ),
    ...record.media.filter((m) => m.kind !== "selfie" && m.kind !== "id").map((m): Moment => ({ type: "photo", at: m.takenAt, key: `m${m.id}`, kind: m.kind, id: m.id, trigger: m.trigger })),
  ].sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  const kinds = [...new Set(record.events.map((e) => e.kind))].sort();
  const kept = moments.filter((m) => (filter === "all" ? true : filter === "photos" ? m.type === "photo" : filter === "events" ? m.type === "event" : m.kind === filter));
  return (
    <>
      <div className="bar filter-bar">
        <label className="inline">
          Show{" "}
          <select aria-label="Show on the timeline" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">Everything</option>
            <option value="events">Events only</option>
            <option value="photos">Photos only</option>
            {kinds.map((k) => (
              <option key={k} value={k}>
                {EVENT_WORDS[k] ?? k}
              </option>
            ))}
          </select>
        </label>
        <span className="notice small">Times are IST, as the server received them.</span>
      </div>
      {kept.length === 0 ? (
        <p className="notice">Nothing recorded.</p>
      ) : (
        <ol className="ct-moments" aria-label="Events and photos, newest first">
          {kept.slice(0, shown).map((m) => (
            <li key={m.key} className={m.type}>
              <span className="mono small">{ist(m.at, "time")}</span>
              {m.type === "event" ? (
                <span>
                  {EVENT_WORDS[m.kind] ?? m.kind} <span className="notice small">· {SOURCE_WORDS[m.source as keyof typeof SOURCE_WORDS] ?? m.source}</span>
                  {m.detail === "" ? null : <span className="notice small"> · {m.detail}</span>}
                </span>
              ) : (
                <span className="ct-moment-photo">
                  <Photo client={client} attemptId={record.attempt.id} mediaId={m.id} alt={`${MEDIA_WORDS[m.kind as MediaKind]} photo at ${ist(m.at, "time")}`} className="thumb" />
                  <span className="notice small">
                    {MEDIA_WORDS[m.kind as MediaKind]}
                    {m.trigger === null ? "" : ` · ${m.trigger.replace("event:", "on ")}`}
                  </span>
                </span>
              )}
            </li>
          ))}
        </ol>
      )}
      {kept.length > shown ? (
        <button type="button" className="secondary" onClick={() => setShown((n) => n + 100)}>
          Show {Math.min(100, kept.length - shown)} more
        </button>
      ) : null}
    </>
  );
}

function SubmissionsTab({ api, client, contest, record, can }: { api: ContestApi; client: ConsoleClient; contest: Contest; record: CandidateRecord; can: ContestCan }) {
  const [opened, setOpened] = useState<VerdictSummary | null>(null);
  const subs = [...record.submissions].sort((a, b) => b.seq - a.seq);
  if (subs.length === 0) return <p className="notice">No submissions yet.</p>;
  return (
    <>
      {can.review ? null : <p className="notice small">Verdicts only: the code is for reviewers.</p>}
      <div className="scroll" tabIndex={0} role="region" aria-label="Submissions table">
        <table>
          <thead>
            <tr>
              <th scope="col">Time (IST)</th>
              <th scope="col">Problem</th>
              <th scope="col">Language</th>
              <th scope="col">Verdict</th>
              <th scope="col" className="num">
                Tests
              </th>
              {can.review ? (
                <th scope="col">
                  <span className="visually-hidden">Code</span>
                </th>
              ) : null}
            </tr>
          </thead>
          <tbody>
            {subs.map((s) => (
              <tr key={s.id} className={s.voidedAt === null ? undefined : "ct-set-aside"}>
                <td className="mono small">{ist(s.at, "time")}</td>
                <td className="mono">{s.letter}</td>
                <td>{s.language}</td>
                <td>
                  <VerdictPill verdict={s.verdict} />
                  {s.afterEnd ? <span className="pill attention">After the end</span> : null}
                  {s.voidedAt === null ? null : <span className="pill bad">Void</span>}
                </td>
                <td className="num">{s.passed === null || s.total === null ? (s.score ?? "—") : `${s.passed}/${s.total}`}</td>
                {can.review ? (
                  <td className="row-end">
                    <button type="button" className="quiet" aria-label={`Code of submission ${s.seq}, problem ${s.letter}`} onClick={() => setOpened(s)}>
                      Code
                    </button>
                  </td>
                ) : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {opened === null ? null : <SubmissionDialog api={api} client={client} contest={contest} submissionId={opened.id} can={can} onClose={() => setOpened(null)} />}
    </>
  );
}

/** One submission's code and every test's verdict and time (staff see all, §5.5), its playback, and voiding it. */
export function SubmissionDialog({ api, client, contest, submissionId, can, onClose }: { api: ContestApi; client: ConsoleClient; contest: Contest; submissionId: string; can: ContestCan; onClose: () => void }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const detail = useQuery({ queryKey: ["contest", contest.id, "submission", submissionId], queryFn: () => api.submission(contest.id, submissionId) });
  const [voiding, setVoiding] = useState(false);
  const [playback, setPlayback] = useState<CodePlayback | null>(null);
  const play = useMutation({
    mutationFn: async (s: StaffSubmissionDetail) => (await client.playback(s.attemptId)).find((p) => p.questionId === s.questionId) ?? null,
    onSuccess: (p) => (p === null ? toast("No playback was recorded for this problem.", "info") : setPlayback(p)),
  });
  const s = detail.data;
  return (
    <Dialog label="Submission" onClose={onClose} className="ct-submission">
      {detail.isPending ? (
        <SkeletonRows rows={4} columns={2} label="Loading the submission…" />
      ) : detail.error !== null || s === undefined ? (
        <Banner tone="danger" title="Could not load the submission.">
          {failureText(detail.error)}
        </Banner>
      ) : (
        <>
          <div className="bar">
            <h2 className="dialog-title">
              {s.displayName} · {s.letter} · #{s.seq}
            </h2>
            <VerdictPill verdict={s.verdict} />
            <span className="spacer" />
            <button type="button" className="quiet" onClick={onClose}>
              Close
            </button>
          </div>
          <p className="notice small">
            {ist(s.at, "time")} IST · {s.language}
            {s.maxTimeMs === null ? "" : ` · up to ${s.maxTimeMs} ms`}
            {s.maxMemoryKb === null ? "" : ` · up to ${Math.round(s.maxMemoryKb / 1024)} MB`}
            {s.stoppedEarly ? " · stopped at the first failure" : ""}
            {s.afterEnd ? " · after the contest's end" : ""}
          </p>
          {s.voidedAt === null ? null : (
            <Banner tone="warning" title={`Void since ${ist(s.voidedAt, "time")} IST${s.voidedBy === null ? "" : `, by ${s.voidedBy}`}`}>
              {s.voidReason ?? ""}
            </Banner>
          )}
          <pre className="code ct-code" aria-label="The code">
            {s.source}
          </pre>
          <h3>Tests</h3>
          {s.cases.length === 0 ? (
            <p className="notice">None ran.</p>
          ) : (
            <ol className="ct-cases">
              {s.cases.map((c) => (
                <li key={c.number} className={c.status === "passed" ? "ok" : "bad"} title={`${c.timeMs ?? "?"} ms, ${c.memoryKb ?? "?"} KB`}>
                  <span className="mono">{c.number}</span> {c.status.replace("_", " ")}
                  {c.visible ? " (sample)" : ""} <span className="notice small">{c.timeMs === null ? "" : `${c.timeMs} ms`}</span>
                </li>
              ))}
            </ol>
          )}
          <div className="dialog-actions">
            <button type="button" className="secondary" disabled={play.isPending} onClick={() => play.mutate(s)}>
              How it was written
            </button>
            {can.void && s.voidedAt === null ? (
              <button type="button" className="danger" onClick={() => setVoiding(true)}>
                Void this submission…
              </button>
            ) : null}
          </div>
          {play.error === null ? null : <p className="error">{failureText(play.error)}</p>}
        </>
      )}
      {voiding && s !== undefined ? (
        <ReasonDialog
          title={`Void submission #${s.seq}`}
          intro="It stays on the record, marked void, and leaves the board."
          confirm="Void it"
          danger
          onSubmit={async (reason) => {
            await api.voidSubmission(contest.id, s.id, reason);
            await queryClient.invalidateQueries({ queryKey: ["contest", contest.id] });
            toast(`Submission #${s.seq} void`, "success");
          }}
          onClose={() => setVoiding(false)}
        />
      ) : null}
      {playback === null || s === undefined ? null : <PlaybackDrawer playback={playback} title={`${s.displayName}, problem ${s.letter}`} onClose={() => setPlayback(null)} />}
    </Dialog>
  );
}

/** The identity photos beside the account's name; a person who decides cases records whether they match (§2.4). */
function IdentityTab({ client, record, can, onClose }: { client: ConsoleClient; record: CandidateRecord; can: ContestCan; onClose: () => void }) {
  const i = record.identity;
  return (
    <>
      <p>
        Account name: <strong>{i.accountName}</strong>
        {i.decision === null ? null : (
          <span className={`pill${i.decision === "accepted" ? " ok" : i.decision === "rejected" ? " bad" : " attention"}`}>
            {i.decision === "accepted" ? "ID confirmed" : i.decision === "rejected" ? "ID not confirmed" : "ID to check"}
          </span>
        )}
      </p>
      <p className="notice small">Compare the face with the photo ID and the name on it with the account&apos;s. No photo goes to any AI; a person decides.</p>
      <IdentityWho can={can} />
      <ProctoringReview client={client} attemptId={record.attempt.id} name={record.registration.displayName} canDecide={identityDecider(can) === "yes"} onClose={onClose} />
    </>
  );
}

function IntegrityTab({ api, contest, attemptId }: { api: ContestApi; contest: Contest; attemptId: string }) {
  const cases = useQuery({ queryKey: ["contest", contest.id, "cases", "all"], queryFn: () => api.cases(contest.id) });
  if (cases.isPending) return <SkeletonRows rows={3} columns={3} label="Loading cases…" />;
  if (cases.error !== null)
    return (
      <Banner tone="danger" title="Could not load the cases.">
        {failureText(cases.error)}
      </Banner>
    );
  const mine = cases.data.filter((c) => c.attemptId === attemptId);
  if (mine.length === 0) return <p className="notice">No case about this candidate.</p>;
  return (
    <ul className="ct-list-plain">
      {mine.map((c) => (
        <li key={c.id}>
          <span>
            <span className={`pill${c.severity === "high" ? " bad" : " attention"}`}>{c.severity === "high" ? "High" : "Warn"}</span> <strong>{c.kind.replace("_", " ")}</strong> ·{" "}
            {c.state}
            {c.round > 1 ? ` · round ${c.round}` : ""}
          </span>
          <span className="notice small">
            {c.summary} · opened {ist(c.openedAt)} IST
          </span>
        </li>
      ))}
      <li className="notice small">Decide cases under Review → Integrity.</li>
    </ul>
  );
}

type Acting = "warn" | "pause" | "resume" | "extend" | "reopen" | "void" | "case" | "zip";

function ActionsTab({ api, contest, record, can }: { api: ContestApi; contest: Contest; record: CandidateRecord; can: ContestCan }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const [acting, setActing] = useState<Acting | null>(null);
  const [warning, setWarning] = useState(WARNINGS[0]!.id);
  const [ownWords, setOwnWords] = useState("");
  const [idPhotos, setIdPhotos] = useState(false);
  const a = record.attempt;
  const name = record.registration.displayName;
  const pausedNow = record.pauses.some((p) => p.endedAt === null && p.attemptId === a.id);
  const open = a.state === "in_progress" || a.state === "created";
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["contest", contest.id] });
  const report = useMutation({
    mutationFn: () => api.candidateReport(contest.id, a.id),
    onSuccess: (blob) => saveBlob(blob, `${contest.slug}-${a.id}-report.pdf`),
  });
  const warn = useMutation({
    mutationFn: () => {
      const preset = WARNINGS.find((w) => w.id === warning);
      return api.warn(contest.id, a.id, preset === undefined ? ownWords.trim() : preset.message, preset?.id);
    },
    onSuccess: async () => {
      setOwnWords("");
      await refresh();
      toast(`Warning sent to ${name}`, "success");
    },
  });
  const message = WARNINGS.find((w) => w.id === warning)?.message ?? ownWords;
  return (
    <>
      {can.intervene && open ? (
        <section aria-label="Warn" className="ct-section">
          <h3>Warn</h3>
          <div className="field">
            <label htmlFor="ct-warning">Message</label>
            <select id="ct-warning" value={warning} onChange={(e) => setWarning(e.target.value)}>
              {WARNINGS.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.label}
                </option>
              ))}
              <option value="own">In my own words</option>
            </select>
          </div>
          {warning === "own" ? (
            <div className="field">
              <label htmlFor="ct-warning-own">Your words</label>
              <textarea id="ct-warning-own" maxLength={500} value={ownWords} onChange={(e) => setOwnWords(e.target.value)} />
            </div>
          ) : (
            <p className="notice small">“{message}”</p>
          )}
          <button type="button" disabled={warn.isPending || message.trim() === ""} onClick={() => warn.mutate()}>
            Send the warning
          </button>
          {warn.error === null ? null : <p className="error">{failureText(warn.error)}</p>}
          <p className="notice small">It covers their screen until they press “Understood”; when they did is recorded.</p>
        </section>
      ) : null}
      <section aria-label="Time and the attempt" className="ct-section">
        <h3>Time and the attempt</h3>
        <div className="row">
          {can.intervene && open ? (
            <button type="button" className="secondary" onClick={() => setActing(pausedNow ? "resume" : "pause")}>
              {pausedNow ? "Resume…" : "Pause…"}
            </button>
          ) : null}
          {can.intervene && open ? (
            <button type="button" className="secondary" onClick={() => setActing("extend")}>
              Extra time…
            </button>
          ) : null}
          {can.intervene && a.state === "submitted" ? (
            <button type="button" className="secondary" onClick={() => setActing("reopen")}>
              Reopen…
            </button>
          ) : null}
          {can.intervene ? (
            <button type="button" className="secondary" onClick={() => setActing("case")}>
              Open a case…
            </button>
          ) : null}
          {can.void && a.state !== "void" ? (
            <button type="button" className="danger" onClick={() => setActing("void")}>
              Void the attempt…
            </button>
          ) : null}
        </div>
        {can.intervene ? (
          <p className="notice small">Extra time past the contest&apos;s end needs a content reviewer or owner, with two-step sign-in.</p>
        ) : null}
      </section>
      {can.evidence === "no" ? null : (
        <section aria-label="This candidate's files" className="ct-section">
          <h3>This candidate&apos;s files</h3>
          <div className="row">
            <Gate allowed={can.evidence} needs={NEEDS.evidence} className="secondary" disabled={report.isPending} onClick={() => report.mutate()}>
              Report PDF
            </Gate>
            <Gate allowed={can.evidence} needs={NEEDS.evidence} className="secondary" onClick={() => setActing("zip")}>
              Everything as a ZIP…
            </Gate>
          </div>
          {report.error === null ? null : <p className="error">{failureText(report.error)}</p>}
          <p className="notice small">A downloaded copy is yours to look after: Parikshaa cannot delete it later.</p>
        </section>
      )}
      {acting === null ? null : (
        <ReasonDialog
          {...(acting === "pause"
            ? { title: `Pause ${name}`, intro: "Their Run and Submit wait and their clock stops; the time is given back when you resume.", confirm: "Pause" }
            : acting === "resume"
              ? { title: `Resume ${name}`, intro: "Their clock carries on, with the paused time added.", confirm: "Resume" }
              : acting === "extend"
                ? { title: `Extra time for ${name}`, intro: "Added to their clock now, on the record with your name.", confirm: "Give the time", minutes: { label: "Extra minutes", min: 1, max: 240, initial: 10 } }
                : acting === "reopen"
                  ? {
                      title: `Reopen ${name}`,
                      intro: "For an attempt submitted by mistake or by full-screen exits: they go back in for this many minutes.",
                      confirm: "Reopen",
                      minutes: { label: "Minutes from now", min: 1, max: 240, initial: 15 },
                    }
                  : acting === "void"
                    ? { title: `Void ${name}'s attempt`, intro: "Set aside for good: it leaves the board and is not graded. The record stays.", confirm: "Void the attempt", danger: true }
                    : acting === "case"
                      ? {
                          title: `Open a case about ${name}`,
                          intro: "An observation for a reviewer, with what you saw. It decides nothing.",
                          confirm: "Open the case",
                          maxReason: 300,
                          placeholder: "e.g. Looked down at a phone twice, 10:42 and 10:51",
                        }
                      : {
                          title: `${name}: everything as a ZIP`,
                          intro: "Made in the background; it appears under Downloads when ready, for seven days and three downloads.",
                          confirm: "Make the ZIP",
                          minReason: idPhotos ? 10 : 0,
                          placeholder: idPhotos ? "Why the photo ID is needed" : "Optional",
                        })}
          onSubmit={async (reason, minutes) => {
            if (acting === "pause") await api.pauseAttempt(contest.id, a.id, reason);
            if (acting === "resume") await api.resumeAttempt(contest.id, a.id, reason);
            if (acting === "extend") await api.extendAttempt(contest.id, a.id, minutes, reason);
            if (acting === "reopen") await api.reopen(contest.id, a.id, minutes, reason);
            if (acting === "void") await api.voidAttempt(contest.id, a.id, reason);
            if (acting === "case") await api.openCase(contest.id, a.id, reason);
            if (acting === "zip") await api.requestExport(contest.id, { kind: "candidate", attemptId: a.id, ...(idPhotos ? { includeIdPhotos: true, idPhotosReason: reason } : {}) });
            await refresh();
            toast(
              acting === "case" ? "Case opened" : acting === "zip" ? "The ZIP is being made: see Downloads" : acting === "void" ? "Attempt void" : `Done for ${name}`,
              "success",
            );
          }}
          onClose={() => {
            setActing(null);
            setIdPhotos(false);
          }}
        >
          {acting === "zip" ? (
            <label className="inline ct-check">
              <input type="checkbox" checked={idPhotos} onChange={(e) => setIdPhotos(e.target.checked)} /> Include the photo ID too (your reason is kept with it)
            </label>
          ) : null}
        </ReasonDialog>
      )}
    </>
  );
}
