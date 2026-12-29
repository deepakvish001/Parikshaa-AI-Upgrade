import { lazy, Suspense, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ShieldCheck, Users } from "lucide-react";
import { Drawer, Tabs, useToast } from "@parikshaa/brand/ui";
import type { ConsoleClient, ProctoringView } from "../api.ts";
import type { CandidateRecord, CaseSeverity, CaseState, CaseSummary, Contest, ContestApi, IntegrityCase, IntegrityKind, MediaKind, PairDecision, SimilarityPair, StaffBoardRow } from "../contest-api.ts";
import { Banner, EmptyState, SkeletonRows } from "./kit.tsx";
import { ProctoringReview } from "./Proctoring.tsx";
import { MEDIA_WORDS, SubmissionDialog, verdictWord, VerdictPill } from "./ContestCandidate.tsx";
import { EVENT_WORDS, failureText, Gate, identityDecider, IdentityWho, ist, NEEDS, Pager, Photo, plural, ReasonDialog, SOURCE_WORDS, type ContestCan, type ContestRules, type ReviewTab } from "./Contests.tsx";

/**
 * Reviewing a contest (docs/learn/CONTEST.md §3.3 A7, §5.10, §5.11, §12.1): submissions alike enough to look at, side
 * by side; integrity cases, each decided by a person with a reason, countersigned by another, told to the learner, and
 * open to appeal before anything is final or public; the identities a person must review before results; and the
 * appeals. A pair or a case is evidence for a person, never a verdict by itself: the page decides nothing, and says so.
 *
 * Who decides is the server's to hold (three different people by default; an organisation with one reviewer is
 * labelled "single review" everywhere, and an appeal there is heard no sooner than a day after it is filed). The page
 * shows the step to someone whose role has it, and says why it waits when it does.
 */

// The contest's own checks (P3): their own chunk, only for a contest that has one on.
const ChecksPanel = lazy(() => import("./ContestChecksPanel.tsx").then((m) => ({ default: m.ChecksPanel })));

const DECISION_WORDS: Readonly<Record<PairDecision, string>> = {
  pending: "To decide",
  cleared: "Cleared",
  void_a: "Void A",
  void_b: "Void B",
  void_both: "Void both",
  case: "Case opened",
};

const CASE_WORDS: Readonly<Record<CaseState, string>> = {
  open: "Open",
  cleared: "Cleared",
  confirmed: "Confirmed",
  appealed: "Appealed",
  upheld: "Upheld",
  overturned: "Overturned",
};

const KIND_WORDS: Readonly<Record<IntegrityKind, string>> = {
  tab_switches: "Tab switches",
  fullscreen_exits: "Full-screen exits",
  paste_outside: "Pastes from outside",
  devtools: "Developer tools",
  no_face: "No face",
  many_faces: "More than one face",
  face_turned: "Face turned away",
  face_check: "Face check not running",
  camera: "Camera",
  screen_share: "Screen sharing",
  second_screen: "Second screen",
  voice: "Voices",
  sessions: "Sessions and devices",
  third_eye: "Phone camera",
  offline: "Offline",
  typing: "Code typed at once",
  late_entry: "Late entry",
  identity: "Identity",
  proxy: "Someone else sitting",
  similarity: "Similar code",
  manual: "Invigilator's observation",
};

const percent = (x: number) => `${Math.round(x * 100)}%`;

export function ContestReview({
  api,
  client,
  contest,
  can,
  rules,
  tab,
  onTab,
  onOpenCandidate,
}: {
  api: ContestApi;
  client: ConsoleClient;
  contest: Contest;
  can: ContestCan;
  rules: ContestRules;
  tab: ReviewTab;
  onTab: (tab: ReviewTab) => void;
  onOpenCandidate: (attemptId: string) => void;
}) {
  const reviewers = useQuery({ queryKey: ["integrity", "reviewers"], queryFn: () => api.reviewers() });
  const minReviewers = reviewers.data?.minReviewers ?? contest.minReviewers;
  return (
    <>
      <p className="notice">A similar pair or a signal is something to look at, never a finding by itself. A person decides, with a reason the learner can read.</p>
      <Tabs
        label="Review"
        idBase="ct-review"
        value={tab}
        onChange={onTab}
        items={[
          { id: "integrity", label: "Integrity" },
          { id: "similarity", label: "Similarity" },
          { id: "identities", label: "Identities" },
          { id: "appeals", label: "Appeals" },
          ...(Object.values(contest.checks ?? {}).some(Boolean) ? [{ id: "checks" as const, label: "Checks" }] : []),
        ]}
      />
      <div role="tabpanel" id={`ct-review-panel-${tab}`} aria-labelledby={`ct-review-tab-${tab}`} className="ct-tabpanel">
        {tab === "similarity" ? <Similarity api={api} client={client} contest={contest} can={can} /> : null}
        {tab === "integrity" ? <Cases api={api} client={client} contest={contest} can={can} waitMs={rules.singleReviewAppealWaitMs} minReviewers={minReviewers} onOpenCandidate={onOpenCandidate} /> : null}
        {tab === "identities" ? <Identities api={api} client={client} contest={contest} can={can} /> : null}
        {tab === "appeals" ? <Cases api={api} client={client} contest={contest} can={can} waitMs={rules.singleReviewAppealWaitMs} minReviewers={minReviewers} onOpenCandidate={onOpenCandidate} appeals /> : null}
        {tab === "checks" ? (
          <Suspense fallback={<SkeletonRows rows={4} columns={3} label="Loading the contest's checks…" />}>
            <ChecksPanel api={api} contest={contest} onOpenCandidate={onOpenCandidate} />
          </Suspense>
        ) : null}
      </div>
      <ReviewersCard api={api} can={can} />
    </>
  );
}

// --- similarity (§5.11) -------------------------------------------------------------------------------------------------

function Similarity({ api, client, contest, can }: { api: ContestApi; client: ConsoleClient; contest: Contest; can: ContestCan }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const [letter, setLetter] = useState("");
  const [decision, setDecision] = useState<PairDecision | "">("pending");
  const [opened, setOpened] = useState<SimilarityPair | null>(null);
  const pairs = useQuery({
    queryKey: ["contest", contest.id, "similarity", letter, decision],
    queryFn: () => api.similarity(contest.id, { ...(letter === "" ? {} : { letter }), ...(decision === "" ? {} : { decision }) }),
  });
  const run = useMutation({
    mutationFn: () => api.runSimilarity(contest.id),
    onSuccess: async (r) => {
      await queryClient.invalidateQueries({ queryKey: ["contest", contest.id, "similarity"] });
      toast(`${plural(r.pairs, "pair")} found, ${r.added} new`, "success");
    },
  });
  return (
    <section className="card" aria-label="Similar submissions">
      <div className="bar filter-bar">
        <strong>Similar submissions</strong>
        <span className="spacer" />
        <label className="inline">
          Problem{" "}
          <select aria-label="Problem" value={letter} onChange={(e) => setLetter(e.target.value)}>
            <option value="">All</option>
            {contest.problems.map((p) => (
              <option key={p.letter} value={p.letter}>
                {p.letter}
              </option>
            ))}
          </select>
        </label>
        <label className="inline">
          Decision{" "}
          <select aria-label="Decision" value={decision} onChange={(e) => setDecision(e.target.value as PairDecision | "")}>
            <option value="">Any</option>
            {(Object.keys(DECISION_WORDS) as PairDecision[]).map((d) => (
              <option key={d} value={d}>
                {DECISION_WORDS[d]}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="secondary" disabled={run.isPending} onClick={() => run.mutate()}>
          {run.isPending ? "Comparing…" : "Compare again"}
        </button>
      </div>
      <p className="notice small">
        Each problem&apos;s last and accepted submissions, compared after the starter code and common templates are taken out; a probe pair is one&apos;s wrong answers like another&apos;s
        later accepted one. Code translated to another language, or an idea shared, is not caught.
      </p>
      {run.error === null ? null : <p className="error">{failureText(run.error)}</p>}
      {pairs.isPending ? (
        <SkeletonRows rows={4} columns={6} label="Loading pairs…" />
      ) : pairs.error !== null ? (
        <Banner tone="danger" title="Could not load the pairs.">
          {failureText(pairs.error)}
        </Banner>
      ) : pairs.data.length === 0 ? (
        <EmptyState icon={ShieldCheck} compact>
          {decision === "pending" ? "No pair waits for a decision." : "No pairs here."}
        </EmptyState>
      ) : (
        <div className="scroll" tabIndex={0} role="region" aria-label="Pairs table">
          <table>
            <thead>
              <tr>
                <th scope="col">A</th>
                <th scope="col">B</th>
                <th scope="col">Problem</th>
                <th scope="col" className="num">
                  Alike
                </th>
                <th scope="col">Kind</th>
                <th scope="col">Decision</th>
                <th scope="col">
                  <span className="visually-hidden">Open</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {[...pairs.data]
                .sort((x, y) => y.similarity - x.similarity)
                .map((p) => (
                  <tr key={`${p.letter}:${p.a.submissionId}:${p.b.submissionId}`}>
                    <td>
                      {p.a.displayName}
                      {p.a.afterEnd ? <span className="pill attention">After the end</span> : null}
                    </td>
                    <td>
                      {p.b.displayName}
                      {p.b.afterEnd ? <span className="pill attention">After the end</span> : null}
                    </td>
                    <td className="mono">
                      {p.letter} <span className="notice small">{p.a.language}</span>
                    </td>
                    <td className="num">
                      {percent(p.similarity)} <span className="notice small">({p.shared})</span>
                    </td>
                    <td>{p.kind === "probe" ? <span className="pill attention">Probe</span> : "Copy"}</td>
                    <td>
                      <span className={`pill${p.decision === "pending" ? " attention" : p.decision === "cleared" ? " ok" : " bad"}`}>{DECISION_WORDS[p.decision]}</span>
                    </td>
                    <td className="row-end">
                      <button type="button" className="secondary" aria-label={`Compare ${p.a.displayName} and ${p.b.displayName}, problem ${p.letter}`} onClick={() => setOpened(p)}>
                        Compare
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}
      {opened === null ? null : <PairDrawer api={api} client={client} contest={contest} pair={opened} can={can} onClose={() => setOpened(null)} />}
    </section>
  );
}

// A few words of each language that are not names: kept as they are when the code is compared.
const KEYWORDS = new Set(
  "if else for while do return break continue switch case default int long short double float char bool boolean void auto const static struct class public private protected new delete true false null nullptr None True False def in not and or is lambda import from include define using namespace std vector string map set unordered_map pair cin cout scanf printf print range len input sizeof try catch except finally throw raise let var function".split(
    " ",
  ),
);
const RUN = 5;

/** The lines of each side that share a run of five tokens with the other, names and numbers aside: what to look at first. */
export function sharedLines(a: string, b: string): readonly [ReadonlySet<number>, ReadonlySet<number>] {
  const tokens = (source: string) => {
    const out: { readonly t: string; readonly line: number }[] = [];
    source.split("\n").forEach((text, line) => {
      const code = text.replace(/\/\/.*$/, "").replace(/^\s*#(?!\s*(include|define)).*$/, "");
      for (const [m] of code.matchAll(/[A-Za-z_]\w*|\d+(?:\.\d+)?|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|==|!=|<=|>=|&&|\|\||\+\+|--|<<|>>|->|[^\s\w]/g)) {
        out.push({ t: /^\d/.test(m) ? "n" : /^["']/.test(m) ? "s" : /^[A-Za-z_]/.test(m) ? (KEYWORDS.has(m) ? m : "v") : m, line });
      }
    });
    return out;
  };
  const runs = (ts: readonly { readonly t: string }[]) => {
    const at = new Map<string, number[]>();
    for (let i = 0; i + RUN <= ts.length; i++) {
      const key = ts
        .slice(i, i + RUN)
        .map((x) => x.t)
        .join(" ");
      const list = at.get(key);
      if (list === undefined) at.set(key, [i]);
      else list.push(i);
    }
    return at;
  };
  const ta = tokens(a);
  const tb = tokens(b);
  const ra = runs(ta);
  const rb = runs(tb);
  const mark = (ts: readonly { readonly line: number }[], mine: Map<string, number[]>, theirs: Map<string, number[]>) => {
    const lines = new Set<number>();
    for (const [key, starts] of mine) if (theirs.has(key)) for (const i of starts) for (let j = i; j < i + RUN; j++) lines.add(ts[j]!.line);
    return lines;
  };
  return [mark(ta, ra, rb), mark(tb, rb, ra)];
}

function CodeSide({ label, source, shared }: { label: string; source: string; shared: ReadonlySet<number> }) {
  return (
    <figure className="ct-side">
      <figcaption>{label}</figcaption>
      <ol className="ct-code-lines code" aria-label={`${label}: code`}>
        {source.split("\n").map((line, i) => (
          <li key={i}>{shared.has(i) ? <mark>{line === "" ? " " : line}</mark> : line === "" ? " " : line}</li>
        ))}
      </ol>
    </figure>
  );
}

function PairDrawer({ api, client, contest, pair: p, can, onClose }: { api: ContestApi; client: ConsoleClient; contest: Contest; pair: SimilarityPair; can: ContestCan; onClose: () => void }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const a = useQuery({ queryKey: ["contest", contest.id, "submission", p.a.submissionId], queryFn: () => api.submission(contest.id, p.a.submissionId) });
  const b = useQuery({ queryKey: ["contest", contest.id, "submission", p.b.submissionId], queryFn: () => api.submission(contest.id, p.b.submissionId) });
  const [deciding, setDeciding] = useState<Exclude<PairDecision, "pending"> | null>(null);
  const [code, setCode] = useState<string | null>(null);
  const shared = a.data !== undefined && b.data !== undefined ? sharedLines(a.data.source, b.data.source) : null;
  const title = `${p.a.displayName} and ${p.b.displayName}, problem ${p.letter}`;
  const decide = (d: Exclude<PairDecision, "pending">, label: string, extra: boolean, danger = false) =>
    !extra ? null : (
      <Gate key={d} allowed={can.decide} needs={NEEDS.decide} className={danger ? "danger" : "secondary"} onClick={() => setDeciding(d)}>
        {label}
      </Gate>
    );
  return (
    <Drawer label={`Compare: ${title}`} onClose={onClose} className="ct-drawer ct-drawer-wide">
      <div className="bar">
        <h2 className="dialog-title">{title}</h2>
        <span className="spacer" />
        <button type="button" className="quiet" onClick={onClose}>
          Close
        </button>
      </div>
      <p className="notice">
        {percent(p.similarity)} alike ({plural(p.shared, "shared fingerprint")}){p.kind === "probe" ? ": a probe pair, A's wrong answers like B's later accepted one" : ""}. Marked lines share a
        run of code with the other side, names and numbers aside.
      </p>
      {p.decision === "pending" ? null : (
        <Banner tone="info" title={`${DECISION_WORDS[p.decision]}${p.decidedBy === null ? "" : ` by ${p.decidedBy}`}${p.decidedAt === null ? "" : `, ${ist(p.decidedAt)} IST`}`}>
          {p.reason ?? ""}
        </Banner>
      )}
      {a.error !== null || b.error !== null ? (
        <Banner tone="danger" title="Could not load the code.">
          {failureText(a.error ?? b.error)}
        </Banner>
      ) : shared === null ? (
        <SkeletonRows rows={6} columns={2} label="Loading the code…" />
      ) : (
        <div className="ct-sides">
          <CodeSide label={`A: ${p.a.displayName} · ${ist(p.a.at, "time")} IST`} source={a.data!.source} shared={shared[0]} />
          <CodeSide label={`B: ${p.b.displayName} · ${ist(p.b.at, "time")} IST`} source={b.data!.source} shared={shared[1]} />
        </div>
      )}
      <div className="row">
        <VerdictPill verdict={p.a.verdict} />
        <span className="notice small">A</span>
        <VerdictPill verdict={p.b.verdict} />
        <span className="notice small">B</span>
        <span className="spacer" />
        <button type="button" className="quiet" onClick={() => setCode(p.a.submissionId)}>
          A&apos;s tests
        </button>
        <button type="button" className="quiet" onClick={() => setCode(p.b.submissionId)}>
          B&apos;s tests
        </button>
      </div>
      {can.decide === "no" ? (
        <p className="notice small">Deciding a pair is for a Reviewer or Owner.</p>
      ) : (
        <div className="row ct-decide" role="group" aria-label="Decide the pair">
          {decide("cleared", "Clear", true)}
          {decide("case", "Open a case on both", can.intervene)}
          {decide("void_a", "Void A", can.void, true)}
          {decide("void_b", "Void B", can.void, true)}
          {decide("void_both", "Void both", can.void, true)}
        </div>
      )}
      {deciding === null ? null : (
        <ReasonDialog
          title={`${DECISION_WORDS[deciding]}: ${title}`}
          intro={
            deciding === "cleared"
              ? "The pair stays on the record as looked at and cleared."
              : deciding === "case"
                ? "A similarity case is opened on each side, for the integrity review."
                : "The submission stops counting; the board is worked out again."
          }
          confirm={DECISION_WORDS[deciding]}
          danger={deciding.startsWith("void")}
          maxReason={1000}
          placeholder={deciding === "cleared" ? "e.g. The same fast-IO template, nothing more" : "e.g. The same unusual variable names and structure throughout"}
          onSubmit={async (reason) => {
            await api.decidePair(contest.id, p.letter, p.a.submissionId, p.b.submissionId, deciding, reason);
            await queryClient.invalidateQueries({ queryKey: ["contest", contest.id] });
            toast(`Pair ${DECISION_WORDS[deciding].toLowerCase()}`, "success");
            onClose();
          }}
          onClose={() => setDeciding(null)}
        />
      )}
      {code === null ? null : <SubmissionDialog api={api} client={client} contest={contest} submissionId={code} can={can} onClose={() => setCode(null)} />}
    </Drawer>
  );
}

// --- integrity cases (§5.10) and appeals ---------------------------------------------------------------------------------

function Cases({
  api,
  client,
  contest,
  can,
  waitMs,
  minReviewers,
  onOpenCandidate,
  appeals = false,
}: {
  api: ContestApi;
  client: ConsoleClient;
  contest: Contest;
  can: ContestCan;
  waitMs: number;
  minReviewers: number;
  onOpenCandidate: (attemptId: string) => void;
  appeals?: boolean;
}) {
  const [state, setState] = useState<CaseState | "">(appeals ? "appealed" : "open");
  const [kind, setKind] = useState<IntegrityKind | "">("");
  const [severity, setSeverity] = useState<CaseSeverity | "">("");
  const [opened, setOpened] = useState<string | null>(null);
  const filter = { ...(state === "" ? {} : { state }), ...(kind === "" ? {} : { kind }), ...(severity === "" ? {} : { severity }) };
  const cases = useQuery({ queryKey: ["contest", contest.id, "cases", filter], queryFn: () => api.cases(contest.id, filter) });
  const label = appeals ? "Appeals" : "Integrity cases";
  return (
    <section className="card" aria-label={label}>
      <div className="bar filter-bar">
        <strong>{label}</strong>
        <span className="spacer" />
        {appeals ? null : (
          <>
            <label className="inline">
              State{" "}
              <select aria-label="State" value={state} onChange={(e) => setState(e.target.value as CaseState | "")}>
                <option value="">Any</option>
                {(Object.keys(CASE_WORDS) as CaseState[]).map((s) => (
                  <option key={s} value={s}>
                    {CASE_WORDS[s]}
                  </option>
                ))}
              </select>
            </label>
            <label className="inline">
              Kind{" "}
              <select aria-label="Kind" value={kind} onChange={(e) => setKind(e.target.value as IntegrityKind | "")}>
                <option value="">Any</option>
                {(Object.keys(KIND_WORDS) as IntegrityKind[]).map((k) => (
                  <option key={k} value={k}>
                    {KIND_WORDS[k]}
                  </option>
                ))}
              </select>
            </label>
            <label className="inline">
              Severity{" "}
              <select aria-label="Severity" value={severity} onChange={(e) => setSeverity(e.target.value as CaseSeverity | "")}>
                <option value="">Any</option>
                <option value="high">High</option>
                <option value="warn">Warn</option>
              </select>
            </label>
          </>
        )}
      </div>
      {minReviewers === 1 ? (
        <p className="notice small">
          <span className="pill attention">Single review</span> This organisation decides each case with one person: every case says so, to staff and to the learner.
        </p>
      ) : null}
      {cases.isPending ? (
        <SkeletonRows rows={4} columns={6} label="Loading cases…" />
      ) : cases.error !== null ? (
        <Banner tone="danger" title="Could not load the cases.">
          {failureText(cases.error)}
        </Banner>
      ) : cases.data.length === 0 ? (
        <EmptyState icon={ShieldCheck} compact>
          {appeals ? "No appeal waits." : state === "open" ? "No case waits for a decision." : "No cases here."}
        </EmptyState>
      ) : (
        <div className="scroll" tabIndex={0} role="region" aria-label={`${label} table`}>
          <table>
            <thead>
              <tr>
                <th scope="col">Who</th>
                <th scope="col">What</th>
                <th scope="col">Severity</th>
                <th scope="col">State</th>
                <th scope="col">Opened (IST)</th>
                <th scope="col">Told</th>
                <th scope="col">
                  <span className="visually-hidden">Open</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {cases.data.map((c) => (
                <tr key={c.id}>
                  <td>{c.displayName}</td>
                  <td>
                    {KIND_WORDS[c.kind]}
                    {c.round > 1 ? <span className="notice small"> · round {c.round}</span> : null}
                    <div className="notice small">{c.origin === "rule" ? "From a rule" : c.origin === "similarity" ? "From a similar pair" : "Opened by a person"}</div>
                  </td>
                  <td>
                    <span className={`pill${c.severity === "high" ? " bad" : " attention"}`}>{c.severity === "high" ? "High" : "Warn"}</span>
                  </td>
                  <td>{CASE_WORDS[c.state]}</td>
                  <td className="small">{ist(c.openedAt)}</td>
                  <td className="small">
                    <NoticeState summary={c} />
                  </td>
                  <td className="row-end">
                    <button type="button" className="secondary" aria-label={`Open the case about ${c.displayName}: ${KIND_WORDS[c.kind]}`} onClick={() => setOpened(c.id)}>
                      Open
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {opened === null ? null : (
        <CaseDrawer api={api} client={client} contest={contest} caseId={opened} can={can} waitMs={waitMs} minReviewers={minReviewers} onOpenCandidate={onOpenCandidate} onClose={() => setOpened(null)} />
      )}
    </section>
  );
}

/** Photos this long either side of an event are shown with it (§2.4: "±2 min"). */
export const AROUND_MS = 2 * 60_000;
/** The most photos shown with one event; the candidate's record has the rest. */
const NEAR_PHOTOS = 6;
const NEAR_KINDS: ReadonlySet<string> = new Set(["snapshot", "screen", "phone"]);

/** A pair's evidence id is `letter:submissionA:submissionB` (api/src/integrity.ts). */
export function pairOf(id: string): { readonly letter: string; readonly a: string; readonly b: string } | null {
  const [letter, a, b, ...rest] = id.split(":");
  return letter === undefined || a === undefined || b === undefined || rest.length > 0 ? null : { letter, a, b };
}

const detailText = (d: Readonly<Record<string, string | number | boolean | null>> | null) =>
  d === null
    ? ""
    : Object.entries(d)
        .map(([k, v]) => `${k} ${String(v)}`)
        .join(", ");

/**
 * What a case rests on (§2.4), each piece as itself: an event in words with where it came from, and the webcam,
 * screen and phone photos from two minutes either side of it; a photo; a submission's code; the similar pair side by
 * side; and where and on what the contest was taken. Read from the candidate's record, which the record drawer shares.
 */
function CaseEvidence({ api, client, contest, c, can, onCode }: { api: ContestApi; client: ConsoleClient; contest: Contest; c: IntegrityCase; can: ContestCan; onCode: (submissionId: string) => void }) {
  const record = useQuery({ queryKey: ["contest", contest.id, "candidate", c.attemptId], queryFn: () => api.candidate(contest.id, c.attemptId), enabled: can.watch, staleTime: 30_000 });
  const letters = [...new Set(c.evidence.flatMap((e) => (e.type === "pair" ? [pairOf(e.id)?.letter ?? ""] : [])))];
  const letter = letters.length === 1 ? letters[0]! : "";
  const pairs = useQuery({
    queryKey: ["contest", contest.id, "similarity", letter, ""],
    queryFn: () => api.similarity(contest.id, letter === "" ? {} : { letter }),
    enabled: letters.length > 0,
  });
  const [compare, setCompare] = useState<SimilarityPair | null>(null);
  const r = record.data;
  const events = new Map((r?.events ?? []).map((e) => [e.id, e]));
  const media = new Map((r?.media ?? []).map((m) => [m.id, m]));
  const submissions = new Map((r?.submissions ?? []).map((s) => [s.id, s]));
  const near = (at: string) =>
    (r?.media ?? [])
      .filter((m) => NEAR_KINDS.has(m.kind) && Math.abs(Date.parse(m.takenAt) - Date.parse(at)) <= AROUND_MS)
      .sort((x, y) => Date.parse(x.takenAt) - Date.parse(y.takenAt))
      .slice(0, NEAR_PHOTOS);
  const shownNear = new Set(c.evidence.flatMap((e) => (e.type === "event" && events.has(e.id) ? near(e.at).map((m) => m.id) : [])));
  const items = c.evidence.filter((e) => !(e.type === "media" && shownNear.has(e.id)));
  const photo = (m: { readonly id: string; readonly kind: MediaKind; readonly takenAt: string }) => (
    <figure key={m.id} className="ct-evidence-photo">
      <Photo client={client} attemptId={c.attemptId} mediaId={m.id} alt={`${MEDIA_WORDS[m.kind]} photo at ${ist(m.takenAt, "time")} IST`} className="thumb" />
      <figcaption className="notice small">
        {MEDIA_WORDS[m.kind]} · {ist(m.takenAt, "time")}
      </figcaption>
    </figure>
  );
  return (
    <>
      <h3>Evidence ({c.evidence.length})</h3>
      {can.watch ? null : <p className="notice small">Events and photos are read from the candidate&apos;s record, which this role does not open.</p>}
      {record.error === null ? null : <p className="error">{failureText(record.error)}</p>}
      {items.length === 0 ? (
        <p className="notice">None attached.</p>
      ) : (
        <ul className="ct-evidence" aria-label="Evidence">
          {items.map((e) => {
            const key = `${e.type}:${e.id}`;
            if (e.type === "event") {
              const ev = events.get(e.id);
              const photos = ev === undefined ? [] : near(e.at);
              return (
                <li key={key} className="ct-evidence-event">
                  <span className="mono small">{ist(e.at, "time")}</span>
                  <div>
                    {ev === undefined ? (
                      <span className="notice small">{record.isFetching ? "…" : can.watch ? "An event the candidate's record does not list (it lists the first 10,000)" : "An event"}</span>
                    ) : (
                      <span>
                        {EVENT_WORDS[ev.kind] ?? ev.kind} <span className="notice small">· {SOURCE_WORDS[ev.source]}</span>
                        {ev.detail === null ? null : <span className="notice small"> · {detailText(ev.detail)}</span>}
                      </span>
                    )}
                    {photos.length === 0 ? (
                      ev === undefined ? null : <p className="notice small">No webcam, screen or phone photo within two minutes.</p>
                    ) : (
                      <div className="ct-evidence-photos" role="group" aria-label={`Photos within two minutes of ${ist(e.at, "time")} IST`}>
                        {photos.map(photo)}
                      </div>
                    )}
                  </div>
                </li>
              );
            }
            if (e.type === "media") {
              const m = media.get(e.id);
              return (
                <li key={key}>
                  <span className="mono small">{ist(e.at, "time")}</span>
                  {m === undefined ? (
                    <Photo client={client} attemptId={c.attemptId} mediaId={e.id} alt={`Photo at ${ist(e.at, "time")} IST`} className="thumb" />
                  ) : (
                    photo(m)
                  )}
                </li>
              );
            }
            if (e.type === "submission") {
              const sub = submissions.get(e.id);
              return (
                <li key={key}>
                  <span className="mono small">{ist(e.at, "time")}</span>
                  <span>
                    {sub === undefined ? "A submission" : `Submission #${sub.seq}, problem ${sub.letter}, ${verdictWord(sub.verdict)}`}
                    {sub === undefined ? null : <span className="notice small"> · {sub.language}</span>}
                  </span>
                  {can.review ? (
                    <button type="button" className="crumb" onClick={() => onCode(e.id)}>
                      Code
                    </button>
                  ) : null}
                </li>
              );
            }
            if (e.type === "pair") {
              const ref = pairOf(e.id);
              const found = ref === null ? undefined : pairs.data?.find((p) => p.letter === ref.letter && new Set([p.a.submissionId, p.b.submissionId, ref.a, ref.b]).size === 2);
              return (
                <li key={key}>
                  <span className="mono small">{ist(e.at, "time")}</span>
                  {found === undefined ? (
                    <span className="notice small">{pairs.isFetching ? "…" : `A similar pair${ref === null ? "" : `, problem ${ref.letter}`}`}</span>
                  ) : (
                    <button type="button" className="crumb" onClick={() => setCompare(found)}>
                      Compare side by side: {found.a.displayName} and {found.b.displayName}, problem {found.letter} ({percent(found.similarity)} alike)
                    </button>
                  )}
                </li>
              );
            }
            return (
              <li key={key}>
                <span className="mono small">{ist(e.at, "time")}</span>
                <span>Note: {e.id}</span>
              </li>
            );
          })}
        </ul>
      )}
      {r === undefined ? null : <WhereTaken record={r} />}
      {compare === null ? null : <PairDrawer api={api} client={client} contest={contest} pair={compare} can={can} onClose={() => setCompare(null)} />}
    </>
  );
}

/** Where and on what the contest was taken (§2.4 "IP/device"): the real address and browser are a reviewer's (attempt:review). */
function WhereTaken({ record: r }: { record: CandidateRecord }) {
  if (r.devices.length === 0 && (r.origins ?? []).length === 0) return null;
  return (
    <details className="ct-origins">
      <summary>
        Where and on what: {plural(r.devices.length, "device")}
        {r.devices.some((d) => d.switches > 0) ? `, ${plural(r.devices.reduce((n, d) => n + d.switches, 0), "switch", "switches")}` : ""}
      </summary>
      <ul>
        {r.origins === null
          ? r.devices.map((d) => (
              <li key={`${d.ipHmac}|${d.uaHash}|${d.firstSeenAt}`}>
                Address <span className="mono">{d.ipHmac.slice(0, 6)}</span> · browser <span className="mono">{d.uaHash.slice(0, 6)}</span> · {ist(d.firstSeenAt, "time")}–{ist(d.lastSeenAt, "time")} IST
              </li>
            ))
          : r.origins.map((o) => (
              <li key={`${o.ip}|${o.userAgent}|${o.firstSeenAt}`}>
                <span className="mono">{o.ip}</span> · {o.userAgent} · from {ist(o.firstSeenAt, "time")} IST
              </li>
            ))}
      </ul>
    </details>
  );
}

function NoticeState({ summary: c }: { summary: CaseSummary }) {
  if (c.countersignedAt === null || (c.state !== "confirmed" && c.state !== "appealed" && c.state !== "upheld")) return <>—</>;
  if (c.notifiedAt !== null) return <>{`${ist(c.notifiedAt, "date")}${c.appealDeadline === null ? "" : ` · appeal by ${ist(c.appealDeadline, "date")}`}`}</>;
  return c.notifyTries >= 3 ? <span className="pill bad">Notice not delivered</span> : <span className="pill attention">Being told</span>;
}

type CaseStep = "clear" | "confirm" | "agree" | "disagree" | "upheld" | "overturned";

/** The people a case has had: a step is another person's when this organisation takes more than one. */
const sameAs = (me: ContestCan["me"], who: string | null) => me !== null && who !== null && (who === me.id || who === me.name);

function CaseDrawer({
  api,
  client,
  contest,
  caseId,
  can,
  waitMs,
  minReviewers,
  onOpenCandidate,
  onClose,
}: {
  api: ContestApi;
  client: ConsoleClient;
  contest: Contest;
  caseId: string;
  can: ContestCan;
  waitMs: number;
  minReviewers: number;
  onOpenCandidate: (attemptId: string) => void;
  onClose: () => void;
}) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const view = useQuery({ queryKey: ["contest", contest.id, "case", caseId], queryFn: () => api.case(contest.id, caseId) });
  const [step, setStep] = useState<CaseStep | null>(null);
  const [code, setCode] = useState<string | null>(null);
  const c = view.data;
  const act = async (s: CaseStep, reason: string): Promise<IntegrityCase> =>
    s === "clear" || s === "confirm"
      ? api.decide(contest.id, caseId, s, reason)
      : s === "agree" || s === "disagree"
        ? api.countersign(contest.id, caseId, s === "agree", reason)
        : api.decideAppeal(contest.id, caseId, s, reason);
  return (
    <Drawer label="Integrity case" onClose={onClose} className="ct-drawer">
      {view.isPending ? (
        <SkeletonRows rows={5} columns={2} label="Loading the case…" />
      ) : view.error !== null || c === undefined ? (
        <Banner tone="danger" title="Could not load the case.">
          {failureText(view.error)}
        </Banner>
      ) : (
        <>
          <div className="bar">
            <h2 className="dialog-title">
              {c.displayName}: {KIND_WORDS[c.kind]}
            </h2>
            <span className={`pill${c.severity === "high" ? " bad" : " attention"}`}>{c.severity === "high" ? "High" : "Warn"}</span>
            <span className="pill">{CASE_WORDS[c.state]}</span>
            {c.singleReview || c.minReviewers === 1 ? <span className="pill attention">Single review</span> : null}
            <span className="spacer" />
            <button type="button" className="quiet" onClick={onClose}>
              Close
            </button>
          </div>
          <p>{c.summary}</p>
          <p className="notice small">
            {c.origin === "rule" ? `Opened by a rule${c.rule === null ? "" : ` (${c.rule})`}` : c.origin === "similarity" ? "Opened from a similar pair" : `Opened by ${c.openedBy ?? "a person"}`},{" "}
            {ist(c.openedAt)} IST{c.round > 1 ? ` · round ${c.round}: new evidence after an earlier decision` : ""}. Undecided by {ist(c.evidenceUntil, "date")}, it is cleared by the system and never public.
          </p>
          {can.watch ? (
            <button type="button" className="crumb" onClick={() => onOpenCandidate(c.attemptId)}>
              Open {c.displayName}&apos;s record
            </button>
          ) : null}

          <CaseEvidence api={api} client={client} contest={contest} c={c} can={can} onCode={setCode} />

          <h3>Its path</h3>
          <ol className="ct-path">
            <li className="done">Opened {ist(c.openedAt)}</li>
            <li className={c.decidedAt === null ? undefined : "done"}>
              {c.decidedAt === null ? "Decision" : `${c.state === "cleared" ? "Cleared" : "Confirmed"} by ${c.decidedBy ?? "?"}, ${ist(c.decidedAt)}`}
              {c.decisionReason === null ? null : <span className="notice small"> — {c.decisionReason}</span>}
            </li>
            {c.state === "cleared" ? null : (
              <>
                <li className={c.countersignedAt === null ? undefined : "done"}>{c.countersignedAt === null ? "Countersign by another reviewer" : `Countersigned by ${c.countersignedBy ?? "?"}, ${ist(c.countersignedAt)}`}</li>
                <li className={c.notifiedAt === null ? undefined : "done"}>
                  {c.notifiedAt === null ? (c.notifyTries >= 3 ? "The learner's notice did not go: they are told when they next open Learn" : "The learner is told by email") : `Told ${ist(c.notifiedAt)}`}
                </li>
                <li className={c.appeal === null ? undefined : "done"}>{c.appeal === null ? (c.appealDeadline === null ? "Appeal window" : `Appeal by ${ist(c.appealDeadline)}`) : `Appealed ${ist(c.appeal.filedAt)}${c.appeal.late ? " (late)" : ""}`}</li>
                <li className={c.finalAt === null ? undefined : "done"}>{c.finalAt === null ? "Final" : `Final ${ist(c.finalAt)}`}</li>
              </>
            )}
          </ol>
          {c.history.length === 0 ? null : (
            <>
              <h3>Decisions disagreed with</h3>
              <ul className="ct-list-plain">
                {c.history.map((h) => (
                  <li key={`${h.decidedAt}|${h.disputedAt}`}>
                    <span>
                      {h.outcome === "confirmed" ? "Confirmed" : "Cleared"} by {h.decidedBy} ({ist(h.decidedAt)}): {h.reason}
                    </span>
                    <span className="notice small">
                      Disagreed by {h.disputedBy} ({ist(h.disputedAt)}): {h.disputeReason}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
          {c.appeal === null ? null : (
            <>
              <h3>The appeal{c.appeal.late ? " (filed late)" : ""}</h3>
              <blockquote className="ct-appeal">{c.appeal.body}</blockquote>
              {c.appeal.outcome === null ? null : (
                <p className="notice">
                  {c.appeal.outcome === "upheld" ? "Upheld" : "Overturned"} by {c.appeal.decidedBy ?? "?"}, {ist(c.appeal.decidedAt)}: {c.appeal.reason}
                </p>
              )}
            </>
          )}
          <Steps c={c} can={can} waitMs={waitMs} minReviewers={minReviewers} onStep={setStep} />
        </>
      )}
      {step === null || c === undefined ? null : (
        <ReasonDialog
          title={
            step === "clear"
              ? "Clear the case"
              : step === "confirm"
                ? "Confirm the case"
                : step === "agree"
                  ? "Agree with the decision"
                  : step === "disagree"
                    ? "Disagree with the decision"
                    : step === "upheld"
                      ? "Uphold the decision"
                      : "Overturn the decision"
          }
          intro={
            step === "clear"
              ? "Closed, and never shown to the learner."
              : step === "confirm"
                ? "Another reviewer countersigns before the learner is told. Write what you saw: the learner reads this."
                : step === "agree"
                  ? "The learner is told by email, and may appeal."
                  : step === "disagree"
                    ? "The case goes back to open; both decisions stay in its history."
                    : step === "upheld"
                      ? "The decision stands and becomes final."
                      : "The case is overturned and becomes final; nothing is published."
          }
          confirm={step === "agree" ? "Agree" : step === "disagree" ? "Disagree" : step === "clear" ? "Clear" : step === "confirm" ? "Confirm" : step === "upheld" ? "Uphold" : "Overturn"}
          minReason={step === "agree" || step === "disagree" ? 3 : 20}
          maxReason={2000}
          onSubmit={async (reason) => {
            const next = await act(step, reason);
            queryClient.setQueryData(["contest", contest.id, "case", caseId], next);
            await queryClient.invalidateQueries({ queryKey: ["contest", contest.id, "cases"] });
            toast("Recorded", "success");
          }}
          onClose={() => setStep(null)}
        />
      )}
      {code === null ? null : <SubmissionDialog api={api} client={client} contest={contest} submissionId={code} can={can} onClose={() => setCode(null)} />}
    </Drawer>
  );
}

/** The step the case waits for, if this account may take it; otherwise whose it is. */
function Steps({ c, can, waitMs, minReviewers, onStep }: { c: IntegrityCase; can: ContestCan; waitMs: number; minReviewers: number; onStep: (s: CaseStep) => void }) {
  if (can.decide === "no") return <p className="notice small">Deciding a case is for a Reviewer or Owner.</p>;
  const people = Math.max(minReviewers, c.minReviewers);
  const decidedByMe = sameAs(can.me, c.decidedBy);
  const signedByMe = sameAs(can.me, c.countersignedBy);
  const button = (s: CaseStep, label: string, danger = false, waits: string | null = null) =>
    waits === null ? (
      <Gate key={s} allowed={can.decide} needs={NEEDS.decide} className={danger ? "danger" : "secondary"} onClick={() => onStep(s)}>
        {label}
      </Gate>
    ) : (
      <button key={s} type="button" className="secondary" disabled title={waits}>
        {label}
        <span className="visually-hidden">. {waits}</span>
      </button>
    );
  if (c.state === "open")
    return (
      <div className="row ct-decide" role="group" aria-label="Decide the case">
        {button("clear", "Clear")}
        {button("confirm", "Confirm…", true)}
      </div>
    );
  if (c.state === "confirmed" && c.countersignedAt === null) {
    const waits = decidedByMe && people > 1 ? "Another reviewer countersigns: you decided this case." : null;
    return (
      <>
        <div className="row ct-decide" role="group" aria-label="Countersign the case">
          {button("agree", "Agree", false, waits)}
          {button("disagree", "Disagree", false, waits)}
        </div>
        {waits === null ? null : <p className="notice small">{waits}</p>}
      </>
    );
  }
  if (c.state === "appealed" && c.appeal !== null && c.appeal.outcome === null) {
    const third = people >= 3 && (decidedByMe || signedByMe) ? "A third person hears the appeal: you decided or countersigned this case." : null;
    const soon = Date.parse(c.appeal.filedAt) + waitMs;
    const early = people === 1 && Date.now() < soon ? `With a single reviewer, an appeal is heard no sooner than a day after it was filed: from ${ist(new Date(soon).toISOString())} IST.` : null;
    const waits = third ?? early;
    return (
      <>
        <div className="row ct-decide" role="group" aria-label="Hear the appeal">
          {button("upheld", "Uphold…", false, waits)}
          {button("overturned", "Overturn…", false, waits)}
        </div>
        {waits === null ? null : <p className="notice small">{waits}</p>}
      </>
    );
  }
  return null;
}

// --- identities (§2.4, §5.2 #38) ------------------------------------------------------------------------------------------------

/**
 * Rows a page. Each row asks for its candidate's proctoring record (GET /attempts/:id/proctoring, the one the review
 * drawer opens with, so opening a row costs nothing more): identity photos and the decision, with at most 1,000 events
 * and 500 photos listed, not the candidate's whole record. A page stays within the staff rate limit.
 */
const IDENTITY_PAGE = 25;
/** The most board pages read for the top of the board (100 rows a page, §5.8): 5,000 candidates. */
const BOARD_PAGES = 50;

/**
 * The board from the top down past rank `top`: the board comes a page at a time, and the top a rated contest must
 * review (`identity_review_top`, up to 100,000) can be longer than a page, ties at its last rank included.
 */
export async function boardTop(api: ContestApi, contestId: string, top: number): Promise<readonly StaffBoardRow[]> {
  const rows: StaffBoardRow[] = [];
  for (let page = 1; page <= BOARD_PAGES; page++) {
    const board = await api.board(contestId, page);
    rows.push(...board.rows);
    const deepest = board.rows.reduce((n, r) => (r.rank !== null && r.rank > n ? r.rank : n), 0);
    if (board.rows.length === 0 || rows.length >= board.total || deepest > top) break;
  }
  return rows;
}

type IdentityLine = { readonly attemptId: string; readonly name: string; readonly account: string | null; readonly rank: number | null; readonly why: string[] };

function Identities({ api, client, contest, can }: { api: ContestApi; client: ConsoleClient; contest: Contest; can: ContestCan }) {
  const board = useQuery({ queryKey: ["contest", contest.id, "board-top", contest.identityReviewTop], queryFn: () => boardTop(api, contest.id, contest.identityReviewTop) });
  const high = useQuery({ queryKey: ["contest", contest.id, "cases", { severity: "high" }], queryFn: () => api.cases(contest.id, { severity: "high" }) });
  const [reviewing, setReviewing] = useState<IdentityLine | null>(null);
  const [page, setPage] = useState(1);
  if (board.isPending || high.isPending) return <SkeletonRows rows={5} columns={4} label="Loading who needs an identity review…" />;
  if (board.error !== null || high.error !== null)
    return (
      <Banner tone="danger" title="Could not load the list.">
        {failureText(board.error ?? high.error)}
      </Banner>
    );
  const accounts = new Map(board.data.map((r) => [r.attemptId, r.learnerName]));
  const top = board.data.filter((r) => r.setAside === null && r.rank !== null && r.rank <= contest.identityReviewTop);
  const rows = new Map<string, IdentityLine>();
  for (const r of top) rows.set(r.attemptId, { attemptId: r.attemptId, name: r.displayName, account: r.learnerName, rank: r.rank, why: [`Top ${contest.identityReviewTop}`] });
  for (const c of high.data) {
    const had = rows.get(c.attemptId);
    if (had === undefined) rows.set(c.attemptId, { attemptId: c.attemptId, name: c.displayName, account: accounts.get(c.attemptId) ?? null, rank: null, why: ["High case"] });
    else if (!had.why.includes("High case")) had.why.push("High case");
  }
  const list = [...rows.values()].sort((a, b) => (a.rank ?? Number.MAX_SAFE_INTEGER) - (b.rank ?? Number.MAX_SAFE_INTEGER));
  return (
    <section className="card" aria-label="Identities to review">
      <div className="bar">
        <strong>Identities to review</strong>
        <span className="notice small">{plural(list.length, "person", "people")}</span>
      </div>
      <p className="notice small">
        {contest.rated
          ? `Before results are published, a person compares the photo and photo ID with the account's name for the top ${contest.identityReviewTop} and anyone with a high case.`
          : "An unrated contest's results do not wait on these, but a review is still on the record."}{" "}
        No photo goes to any AI.
      </p>
      <IdentityWho can={can} />
      {list.length === 0 ? (
        <EmptyState icon={Users} compact>
          Nobody to review yet: the list follows the board and the high cases.
        </EmptyState>
      ) : (
        <div className="scroll" tabIndex={0} role="region" aria-label="Identities table">
          <table>
            <thead>
              <tr>
                <th scope="col" className="num">
                  Rank
                </th>
                <th scope="col">Name</th>
                <th scope="col">Why</th>
                <th scope="col">Identity</th>
                <th scope="col">
                  <span className="visually-hidden">Review</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {list.slice((page - 1) * IDENTITY_PAGE, page * IDENTITY_PAGE).map((r) => (
                <IdentityRow key={r.attemptId} client={client} row={r} onReview={() => setReviewing(r)} />
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pager page={page} more={page * IDENTITY_PAGE < list.length} onPage={setPage} />
      {reviewing === null ? null : <IdentityDrawer api={api} client={client} contest={contest} row={reviewing} can={can} onClose={() => setReviewing(null)} />}
    </section>
  );
}

/** The photos beside the account's name, and the decision for whoever may take it (identityDecider). */
function IdentityDrawer({ api, client, contest, row, can, onClose }: { api: ContestApi; client: ConsoleClient; contest: Contest; row: IdentityLine; can: ContestCan; onClose: () => void }) {
  // Someone with a high case far down the board: their account's name comes from their record, read once, here.
  const record = useQuery({ queryKey: ["contest", contest.id, "candidate", row.attemptId], queryFn: () => api.candidate(contest.id, row.attemptId), enabled: row.account === null, staleTime: 30_000 });
  const account = row.account ?? record.data?.identity.accountName ?? null;
  return (
    <Drawer label={`Identity of ${row.name}`} onClose={onClose} className="proctoring-drawer ct-drawer">
      <div className="ct-identity-head">
        <p>
          Account name: <strong>{account ?? (record.isFetching ? "…" : "—")}</strong>
        </p>
        <p className="notice small">Compare the face with the photo ID, and the name on it with the account&apos;s.</p>
        <IdentityWho can={can} />
      </div>
      <ProctoringReview client={client} attemptId={row.attemptId} name={row.name} canDecide={identityDecider(can) === "yes"} onClose={onClose} />
    </Drawer>
  );
}

/** Where an identity stands, from the attempt's proctoring record (`review` null with both photos: a person has not looked). */
export function identityStatus(view: ProctoringView): "not_asked" | "not_taken" | "to_review" | "verified" | "rejected" {
  const review = view.identity.review;
  if (review !== null) return review.outcome;
  if (view.policy?.identity !== true) return "not_asked";
  return view.identity.selfie === null || view.identity.id === null ? "not_taken" : "to_review";
}

const IDENTITY_PILLS = {
  not_asked: ["", "No photos asked"],
  not_taken: [" attention", "Not taken"],
  to_review: [" attention", "To review"],
  verified: [" ok", "Confirmed"],
  rejected: [" bad", "Does not match"],
} as const;

function IdentityRow({ client, row, onReview }: { client: ConsoleClient; row: IdentityLine; onReview: () => void }) {
  const view = useQuery({ queryKey: ["proctoring", row.attemptId], queryFn: () => client.proctoring(row.attemptId), staleTime: 30_000 });
  const pill = view.data === undefined ? null : IDENTITY_PILLS[identityStatus(view.data)];
  return (
    <tr>
      <td className="num">{row.rank ?? "—"}</td>
      <td>
        {row.name}
        {row.account === null ? null : <div className="notice small">Account: {row.account}</div>}
      </td>
      <td>{row.why.join(", ")}</td>
      <td>
        {view.isPending ? <span className="notice small">…</span> : pill === null ? <span className="notice small">Could not load</span> : <span className={`pill${pill[0]}`}>{pill[1]}</span>}
      </td>
      <td className="row-end">
        <button type="button" className="secondary" aria-label={`Review the identity of ${row.name}`} onClick={onReview}>
          Review
        </button>
      </td>
    </tr>
  );
}

// --- how many people a case takes (§12.1) ---------------------------------------------------------------------------------------

function ReviewersCard({ api, can }: { api: ContestApi; can: ContestCan }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const reviewers = useQuery({ queryKey: ["integrity", "reviewers"], queryFn: () => api.reviewers() });
  const [chosen, setChosen] = useState<1 | 2 | 3 | null>(null);
  const save = useMutation({
    mutationFn: (n: 1 | 2 | 3) => api.setReviewers(n),
    onSuccess: async (next) => {
      queryClient.setQueryData(["integrity", "reviewers"], next);
      await queryClient.invalidateQueries({ queryKey: ["contest"] });
      setChosen(null);
      toast(`A case now takes ${plural(next.minReviewers, "person", "different people")}`, "success");
    },
  });
  if (reviewers.data === undefined) return null;
  const r = reviewers.data;
  const value = chosen ?? (r.minReviewers as 1 | 2 | 3);
  return (
    <section className="card" aria-label="Who decides a case">
      <div className="bar">
        <strong>Who decides a case</strong>
      </div>
      <p className="notice">
        Deciding, countersigning and hearing an appeal: {r.minReviewers === 1 ? "one person may take all three (single review)" : `${r.minReviewers} different people`}.{" "}
        {plural(r.eligible, "person", "people")} here may decide now (Owner or Reviewer, with two-step sign-in).
      </p>
      {r.eligible < r.minReviewers ? (
        <Banner tone="warning" title="Not enough people to decide">
          A rated contest cannot be scheduled until {plural(r.minReviewers, "person", "people")} may decide cases.
        </Banner>
      ) : null}
      {can.manageOrg ? (
        <div className="row">
          <label className="inline">
            A case takes{" "}
            <select aria-label="People a case takes" value={value} onChange={(e) => setChosen(Number(e.target.value) as 1 | 2 | 3)}>
              <option value={1}>1 person (single review)</option>
              <option value={2}>2 different people</option>
              <option value={3}>3 different people</option>
            </select>
          </label>
          {/* The server asks an owner who may decide cases themselves, so with two-step sign-in (§12.1). */}
          <Gate allowed={can.decide} needs={NEEDS.decide} className="secondary" disabled={save.isPending || value === r.minReviewers} onClick={() => save.mutate(value)}>
            Save
          </Gate>
          {save.error === null ? null : <span className="error">{failureText(save.error)}</span>}
        </div>
      ) : null}
    </section>
  );
}
