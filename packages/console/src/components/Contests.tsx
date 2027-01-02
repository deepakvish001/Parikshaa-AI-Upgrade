import { lazy, Suspense, useEffect, useMemo, useState, type ComponentType, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, CalendarClock, Mail, Pencil, Plus, Trophy, Users } from "lucide-react";
import { Tabs, useToast } from "@parikshaa/brand/ui";
import type { ConsoleClient } from "../api.ts";
import { ContestApi, type Contest, type ContestState, type ContestSummary, type RegistrationState, type StaffRegistration } from "../contest-api.ts";
import { Banner, EmptyState, FigureStrip, PageActions, PageMeta, PageStatus, RowMenu, SkeletonRows } from "./kit.tsx";
import { CandidateDrawer } from "./ContestCandidate.tsx";
import {
  ago,
  canOf,
  Checklist,
  ContestStateBadge,
  failureText,
  Gate,
  ist,
  lengthOf,
  minutesBetween,
  NEEDS,
  Pager,
  plural,
  PRESET_LINES,
  PRESET_WORDS,
  ReasonDialog,
  RULES,
  ScheduleRefusal,
  waitsOnTwoStep,
  type ContestCan,
  type ContestTab,
  type ReviewTab,
} from "./ContestKit.tsx";
import { ContestResults } from "./ContestResults.tsx";
import "./Contests.css";

// The pages loaded after the section take the shared pieces from here, so the bundler keeps them in this chunk.
export * from "./ContestKit.tsx";

/**
 * The console's Contests section (docs/learn/CONTEST.md §3.3; lane C4): the list of proctored contests (A1), one
 * contest's overview (A3) and registrations (A4), its results (A8), and the doors to the wizard (A2), the live wall
 * (A5), review (A7) and the downloads center (A9), each a chunk of its own, loaded when opened (§6.8).
 *
 * What proctoring records is an observation for a person to weigh, never a finding: nothing on these pages decides
 * anyone's result by itself, and nothing here says cheating is impossible. Every step is the server's to allow; the
 * page shows a step only to someone whose role has it, and says "Needs two-step sign-in" where only that is missing.
 *
 * The small pieces the contest pages share are in ContestKit.tsx, re-exported here for the pages loaded after this one.
 */

// --- the section -----------------------------------------------------------------------------------------------------------


/** What the downloads center is given (lane C5a builds it, C5b adds its jobs). */
export interface ContestDownloadsProps {
  readonly api: ContestApi;
  readonly contest: Contest;
  readonly can: ContestCan;
}

// Each loaded when opened: most staff open one or two of them (§6.8).
const ContestWizard = lazy(() => import("./ContestWizard.tsx").then((m) => ({ default: m.ContestWizard })));
const ContestLive = lazy(() => import("./ContestLive.tsx").then((m) => ({ default: m.ContestLive })));
const ContestReview = lazy(() => import("./ContestReview.tsx").then((m) => ({ default: m.ContestReview })));
const ContestDownloads = lazy<ComponentType<ContestDownloadsProps>>(() => import("./ContestDownloads.tsx").then((m) => ({ default: m.ContestDownloads })));


type Route =
  | { readonly name: "list" }
  | { readonly name: "wizard"; readonly contestId: string | null }
  | { readonly name: "contest"; readonly contestId: string; readonly tab: ContestTab; readonly review?: ReviewTab };

/**
 * The section: the list, or a contest, or the wizard. The account is read from the same query the console's shell
 * keeps (["me"]), so nothing is asked twice.
 */
export function ContestsPanel({ client }: { client: ConsoleClient }) {
  const api = useMemo(() => new ContestApi(client), [client]);
  const me = useQuery({ queryKey: ["me"], queryFn: () => client.me() });
  const can = canOf(me.data);
  const [route, setRoute] = useState<Route>({ name: "list" });
  const open = (contestId: string, tab: ContestTab = "overview", review?: ReviewTab) =>
    setRoute({ name: "contest", contestId, tab, ...(review === undefined ? {} : { review }) });

  return (
    <section aria-label="Contests" className="contests">
      {route.name === "list" ? <ContestList api={api} can={can} onOpen={(id) => open(id)} onNew={() => setRoute({ name: "wizard", contestId: null })} /> : null}
      {route.name === "wizard" ? (
        <Suspense fallback={<SkeletonRows rows={6} columns={2} label="Loading the contest setup…" />}>
          <ContestWizard
            api={api}
            client={client}
            can={can}
            rules={RULES}
            contestId={route.contestId}
            onClose={(contestId) => (contestId === null ? setRoute({ name: "list" }) : open(contestId))}
          />
        </Suspense>
      ) : null}
      {route.name === "contest" ? (
        <ContestPage
          api={api}
          client={client}
          can={can}
          contestId={route.contestId}
          tab={route.tab}
          review={route.review ?? "integrity"}
          onTab={(tab, review) => open(route.contestId, tab, review)}
          onBack={() => setRoute({ name: "list" })}
          onEdit={() => setRoute({ name: "wizard", contestId: route.contestId })}
        />
      ) : null}
    </section>
  );
}

/** Said once on a contest page when some of this account's steps wait on two-step sign-in. */
function TwoStepNote({ can }: { can: ContestCan }) {
  const waiting = [
    waitsOnTwoStep(can.publish) ? "scheduling and publishing" : null,
    waitsOnTwoStep(can.decide) ? "deciding cases" : null,
    waitsOnTwoStep(can.export) || waitsOnTwoStep(can.evidence) ? "downloads" : null,
  ].filter((w): w is string => w !== null);
  if (waiting.length === 0) return null;
  const again = [can.publish, can.decide, can.export, can.evidence].includes("sign-in-again");
  return (
    <Banner tone="warning" title={again ? "Some steps need a sign-in with your code" : "Some steps need two-step sign-in"}>
      {again ? "This sign-in did not use your authenticator app. Sign out and sign in again with a code" : "Turn on two-step sign-in in Account settings"} for{" "}
      {waiting.join(", ")}. Until then you can read everything else.
    </Banner>
  );
}

// --- A1: the list ---------------------------------------------------------------------------------------------------------

type ListTab = "all" | "upcoming" | "live" | "review" | "past";
const LIST_TABS: readonly { readonly id: ListTab; readonly label: string; readonly states: readonly ContestState[] | null }[] = [
  { id: "all", label: "All", states: null },
  { id: "upcoming", label: "Upcoming", states: ["draft", "scheduled"] },
  { id: "live", label: "Live", states: ["live"] },
  { id: "review", label: "Review", states: ["ended", "reviewing"] },
  { id: "past", label: "Past", states: ["published", "cancelled"] },
];

function ContestList({ api, can, onOpen, onNew }: { api: ContestApi; can: ContestCan; onOpen: (id: string) => void; onNew: () => void }) {
  const list = useQuery({ queryKey: ["contests", "list"], queryFn: () => api.list(), refetchInterval: 30_000 });
  const [tab, setTab] = useState<ListTab>("all");
  const newButton =
    can.edit === "no" ? null : (
      <Gate allowed={can.edit} needs={NEEDS.edit} onClick={onNew}>
        <Plus aria-hidden="true" />
        New contest
      </Gate>
    );
  const actions = newButton === null ? null : <PageActions>{newButton}</PageActions>;
  if (list.isPending)
    return (
      <>
        {actions}
        <section className="card">
          <SkeletonRows rows={5} columns={6} label="Loading contests…" />
        </section>
      </>
    );
  if (list.error !== null)
    return (
      <>
        {actions}
        <Banner tone="danger" title="Could not load the contests." action={<button type="button" className="secondary" onClick={() => void list.refetch()}>Try again</button>}>
          {failureText(list.error)}
        </Banner>
      </>
    );
  const contests = list.data;
  const of = (t: (typeof LIST_TABS)[number]) => (t.states === null ? contests : contests.filter((c) => t.states!.includes(c.state)));
  const current = LIST_TABS.find((t) => t.id === tab)!;
  const shown = [...of(current)].sort((a, b) => Date.parse(b.startsAt) - Date.parse(a.startsAt));
  return (
    <>
      {actions}
      {contests.length === 0 ? (
        <section className="card">
          <EmptyState icon={Trophy} {...(can.edit === "yes" ? { action: { label: "New contest", onClick: onNew, icon: Plus } } : {})}>
            No proctored contests yet. A contest opens like Learn&apos;s problem workspace, in full screen and proctored; you set it up here, watch it live, and download every detail.
          </EmptyState>
        </section>
      ) : (
        <section className="card ct-list" aria-label="Every contest">
          <Tabs
            label="Contests by state"
            idBase="ct-list"
            value={tab}
            onChange={setTab}
            items={LIST_TABS.map((t) => ({ id: t.id, label: <>{t.label} <span className="ct-count">{of(t).length}</span></> }))}
          />
          <div role="tabpanel" id={`ct-list-panel-${tab}`} aria-labelledby={`ct-list-tab-${tab}`}>
            {shown.length === 0 ? (
              <EmptyState icon={Trophy} compact>
                No contest is {current.label.toLowerCase()} just now.
              </EmptyState>
            ) : (
              <div className="scroll" tabIndex={0} role="region" aria-label="Contests table">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Contest</th>
                      <th scope="col">When (IST)</th>
                      <th scope="col" className="num">
                        Registered
                      </th>
                      <th scope="col" className="num">
                        Problems
                      </th>
                      <th scope="col">Level</th>
                      <th scope="col">State</th>
                      <th scope="col">
                        <span className="visually-hidden">Open</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {shown.map((c) => (
                      <ListRow key={c.id} contest={c} onOpen={() => onOpen(c.id)} />
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}

function ListRow({ contest: c, onOpen }: { contest: ContestSummary; onOpen: () => void }) {
  return (
    <tr>
      <td>
        <strong>{c.title}</strong>
        <div className="notice small ct-tags">
          <span className="mono">{c.slug}</span>
          {c.rated ? null : <span className="pill">Unrated</span>}
          {c.visibility === "unlisted" ? <span className="pill">Unlisted</span> : null}
        </div>
      </td>
      <td>
        {ist(c.startsAt)}
        <div className="notice small">{lengthOf(minutesBetween(c.startsAt, c.endsAt))}</div>
      </td>
      <td className="num">{c.registered.toLocaleString("en-IN")}</td>
      <td className="num">{c.problems}</td>
      <td>
        <span className="pill" title={PRESET_LINES[c.preset]}>
          {PRESET_WORDS[c.preset]}
        </span>
      </td>
      <td>
        <span className="ct-tags">
          <ContestStateBadge state={c.state} paused={c.pausedAt !== null} />
          {c.openCases > 0 ? <span className="pill attention">{plural(c.openCases, "open case")}</span> : null}
        </span>
      </td>
      <td className="row-end">
        <button type="button" className="secondary" aria-label={`Open ${c.title}`} onClick={onOpen}>
          Open
        </button>
      </td>
    </tr>
  );
}

// --- A3: one contest -------------------------------------------------------------------------------------------------------

function ContestPage({
  api,
  client,
  can,
  contestId,
  tab,
  review,
  onTab,
  onBack,
  onEdit,
}: {
  api: ContestApi;
  client: ConsoleClient;
  can: ContestCan;
  contestId: string;
  tab: ContestTab;
  review: ReviewTab;
  onTab: (tab: ContestTab, review?: ReviewTab) => void;
  onBack: () => void;
  onEdit: () => void;
}) {
  const query = useQuery({
    queryKey: ["contest", contestId],
    queryFn: () => api.get(contestId),
    refetchInterval: (q) => (q.state.data?.state === "live" || q.state.data?.state === "scheduled" ? 15_000 : false),
  });
  const [candidate, setCandidate] = useState<string | null>(null);
  const back = (
    <button type="button" className="quiet" onClick={onBack}>
      <ArrowLeft aria-hidden="true" />
      All contests
    </button>
  );
  if (query.isPending)
    return (
      <>
        <PageActions>{back}</PageActions>
        <SkeletonRows rows={6} columns={3} label="Loading the contest…" />
      </>
    );
  if (query.error !== null)
    return (
      <>
        <PageActions>{back}</PageActions>
        <Banner tone="danger" title="Could not load this contest." action={<button type="button" className="secondary" onClick={() => void query.refetch()}>Try again</button>}>
          {failureText(query.error)}
        </Banner>
      </>
    );
  const contest = query.data;
  const editable = contest.state === "draft" || contest.state === "scheduled";
  const downloads = can.export !== "no" || can.evidence !== "no";
  const tabs: readonly { readonly id: ContestTab; readonly label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "registrations", label: "Registrations" },
    ...(can.watch ? [{ id: "live" as const, label: "Live" }] : []),
    ...(can.review ? [{ id: "review" as const, label: "Review" }] : []),
    { id: "results", label: "Results" },
    ...(downloads ? [{ id: "downloads" as const, label: "Downloads" }] : []),
  ];
  const shown = tabs.some((t) => t.id === tab) ? tab : "overview";
  const minutes = minutesBetween(contest.startsAt, contest.endsAt);
  return (
    <>
      <PageStatus>
        <ContestStateBadge state={contest.state} paused={contest.pausedAt !== null} />
      </PageStatus>
      <PageMeta>
        <span className="ct-meta">
          <strong>{contest.title}</strong> · {ist(contest.startsAt)} IST · {lengthOf(minutes)} · {plural(contest.problems.length, "problem")} ·{" "}
          {plural(contest.registrations.registered, "registered", "registered")}
          {contest.rated ? null : " · Unrated"}
        </span>
      </PageMeta>
      <PageActions>
        {back}
        {editable && can.edit !== "no" ? (
          <Gate allowed={can.edit} needs={NEEDS.edit} className="secondary" onClick={onEdit}>
            <Pencil aria-hidden="true" />
            {contest.state === "draft" ? "Continue setup" : "Edit setup"}
          </Gate>
        ) : null}
      </PageActions>
      <TwoStepNote can={can} />
      <Tabs label={`${contest.title}: pages`} idBase="ct-page" value={shown} onChange={(t) => onTab(t)} items={tabs} className="ct-tabs" />
      <div role="tabpanel" id={`ct-page-panel-${shown}`} aria-labelledby={`ct-page-tab-${shown}`} className="ct-tabpanel">
        {shown === "overview" ? <Overview api={api} contest={contest} can={can} onTab={onTab} onEdit={onEdit} /> : null}
        {shown === "registrations" ? <Registrations api={api} contest={contest} can={can} onOpenCandidate={setCandidate} /> : null}
        {shown === "live" ? (
          <Suspense fallback={<SkeletonRows rows={4} columns={4} label="Loading the live wall…" />}>
            <ContestLive api={api} client={client} contest={contest} can={can} onOpenCandidate={setCandidate} />
          </Suspense>
        ) : null}
        {shown === "review" ? (
          <Suspense fallback={<SkeletonRows rows={4} columns={4} label="Loading review…" />}>
            <ContestReview api={api} client={client} contest={contest} can={can} rules={RULES} tab={review} onTab={(r) => onTab("review", r)} onOpenCandidate={setCandidate} />
          </Suspense>
        ) : null}
        {shown === "results" ? <ContestResults api={api} contest={contest} can={can} onReview={(r) => onTab("review", r)} onOpenCandidate={can.watch ? setCandidate : null} /> : null}
        {shown === "downloads" ? (
          <Suspense fallback={<SkeletonRows rows={3} columns={3} label="Loading downloads…" />}>
            <ContestDownloads api={api} contest={contest} can={can} />
          </Suspense>
        ) : null}
      </div>
      {candidate === null ? null : <CandidateDrawer api={api} client={client} contest={contest} attemptId={candidate} can={can} onClose={() => setCandidate(null)} />}
    </>
  );
}

/** The contest's life as a strip (§2.5): what has happened, what is now, and when the rest is due. */
function Timeline({ contest, now }: { contest: Contest; now: number }) {
  const freeze = contest.freezeMinutes > 0 ? new Date(Date.parse(contest.endsAt) - contest.freezeMinutes * 60_000).toISOString() : null;
  const after = (states: readonly ContestState[]) => states.includes(contest.state);
  const opened = (iso: string | null) => contest.state !== "draft" && contest.state !== "cancelled" && (iso === null || Date.parse(iso) <= now);
  const steps: readonly { readonly label: string; readonly when: string | null; readonly done: boolean }[] = [
    { label: "Registration", when: contest.registrationOpensAt ?? contest.scheduledAt, done: opened(contest.registrationOpensAt) },
    { label: "Lobby opens", when: contest.lobbyOpensAt, done: opened(contest.lobbyOpensAt) },
    { label: "Start", when: contest.startsAt, done: after(["live", "ended", "reviewing", "published"]) },
    ...(freeze === null ? [] : [{ label: "Board freezes", when: freeze, done: after(["ended", "reviewing", "published"]) || (contest.state === "live" && Date.parse(freeze) <= now) }]),
    { label: "End", when: contest.endedAt ?? contest.endsAt, done: after(["ended", "reviewing", "published"]) },
    { label: "Review", when: null, done: after(["published"]) },
    { label: "Results", when: contest.resultsPublishedAt, done: after(["published"]) },
  ];
  const current = contest.state === "cancelled" ? -1 : steps.findIndex((s) => !s.done);
  return (
    <ol className="ct-timeline" aria-label="The contest's timeline">
      {steps.map((s, i) => (
        <li key={s.label} className={s.done ? "done" : i === current ? "now" : undefined} aria-current={i === current ? "step" : undefined}>
          <span className="ct-timeline-dot" aria-hidden="true" />
          <span className="ct-timeline-label">{s.label}</span>
          <span className="notice small">{s.when === null ? (s.done ? "Done" : "—") : ist(s.when)}</span>
        </li>
      ))}
    </ol>
  );
}

/** A step on the whole contest that waits on a person. */
type ContestStep = "schedule" | "unschedule" | "postpone" | "cancel" | "end";

function Overview({ api, contest, can, onTab, onEdit }: { api: ContestApi; contest: Contest; can: ContestCan; onTab: (tab: ContestTab, review?: ReviewTab) => void; onEdit: () => void }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const [asking, setAsking] = useState<"postpone" | "cancel" | "end" | null>(null);
  const [refusal, setRefusal] = useState<Error | null>(null);
  const settle = async (next: Contest, said: string) => {
    queryClient.setQueryData(["contest", contest.id], next);
    await queryClient.invalidateQueries({ queryKey: ["contests"] });
    toast(said, "success");
  };
  const schedule = useMutation({
    mutationFn: (step: "schedule" | "unschedule") => (step === "schedule" ? api.schedule(contest.id) : api.unschedule(contest.id)),
    onMutate: () => setRefusal(null),
    onSuccess: (next, step) => settle(next, step === "schedule" ? "Scheduled: registration is open" : "Back to a draft"),
    onError: (e) => setRefusal(e),
  });
  const [invited, setInvited] = useState<string | null>(null);
  const invite = useMutation({
    mutationFn: () => api.sendInvites(contest.id),
    onMutate: () => setRefusal(null),
    onSuccess: (r) => {
      const said = !r.mailer
        ? "This server sends no email: nobody was mailed. Each address still sees the contest in Learn once signed in."
        : (r.queued ?? 0) > 0
          ? `${r.queued} invitations are being sent. The audit log records how many went.`
          : `Invitations sent ${r.sent}, failed ${r.failed}.`;
      setInvited(said);
      toast(said, r.mailer && r.failed === 0 ? "success" : "info");
    },
    onError: (e) => setRefusal(e),
  });
  const c = contest.registrations;
  const missing = contest.checklist.filter((i) => !i.ok);
  const publishButton = (label: string, step: ContestStep, icon?: ReactNode, danger = false) =>
    can.publish === "no" ? null : (
      <Gate
        key={step}
        allowed={can.publish}
        needs={NEEDS.publish}
        className={danger ? "danger" : step === "schedule" ? undefined : "secondary"}
        disabled={schedule.isPending}
        onClick={() => (step === "schedule" || step === "unschedule" ? schedule.mutate(step) : setAsking(step))}
      >
        {icon}
        {label}
      </Gate>
    );
  const actions: ReactNode[] = [];
  if (contest.state === "draft") {
    if (can.edit !== "no")
      actions.push(
        <Gate key="setup" allowed={can.edit} needs={NEEDS.edit} className="secondary" onClick={onEdit}>
          <Pencil aria-hidden="true" />
          Continue setup
        </Gate>,
      );
    actions.push(publishButton("Schedule", "schedule", <CalendarClock aria-hidden="true" />), publishButton("Cancel…", "cancel"));
  }
  if (contest.state === "scheduled") {
    actions.push(publishButton("Postpone…", "postpone", <CalendarClock aria-hidden="true" />));
    if (contest.eligibility.kind === "list" && can.publish !== "no")
      actions.push(
        <Gate key="invites" allowed={can.publish} needs={NEEDS.publish} className="secondary" disabled={invite.isPending} onClick={() => invite.mutate()}>
          <Mail aria-hidden="true" />
          {invite.isPending ? "Sending…" : "Send invitations again"}
        </Gate>,
      );
    if (c.registered === 0) actions.push(publishButton("Back to draft", "unschedule"));
    actions.push(publishButton("Cancel…", "cancel", undefined, true));
  }
  if (contest.state === "live") {
    if (can.watch)
      actions.push(
        <button key="wall" type="button" onClick={() => onTab("live")}>
          Open the live wall
        </button>,
      );
    actions.push(publishButton("End now…", "end", undefined, true));
  }
  if ((contest.state === "ended" || contest.state === "reviewing") && can.review)
    actions.push(
      <button key="review" type="button" onClick={() => onTab("review")}>
        Review cases and similarity
      </button>,
    );
  if (contest.state === "ended" || contest.state === "reviewing" || contest.state === "published")
    actions.push(
      <button key="results" type="button" className="secondary" onClick={() => onTab("results")}>
        Results
      </button>,
    );
  const shownActions = actions.filter((a) => a !== null);

  return (
    <>
      <section className="card" aria-label="Where the contest stands">
        <Timeline contest={contest} now={Date.now()} />
        {contest.state === "cancelled" ? (
          <Banner tone="danger" title="Cancelled">
            {contest.endReason ?? "This contest was cancelled before it started."}
          </Banner>
        ) : null}
        {contest.pausedAt === null ? null : (
          <Banner tone="warning" title={`Paused since ${ist(contest.pausedAt, "clock")} IST`}>
            Run and Submit wait; the time paused is given back to everyone when it resumes.
          </Banner>
        )}
        {shownActions.length === 0 ? null : <div className="row ct-actions">{shownActions}</div>}
        {contest.state === "scheduled" && contest.eligibility.kind === "list" ? (
          <p className="notice small" aria-live="polite">
            {invited ?? `Only the ${plural(contest.eligibility.emails.length, "address", "addresses")} on its list see it: each was emailed an invitation when it was scheduled, and sees it in Learn once signed in with that address, mailed or not.`}
          </p>
        ) : null}
        {refusal === null ? null : <ScheduleRefusal error={refusal} minReviewers={contest.minReviewers} />}
      </section>

      <FigureStrip
        label="Registrations"
        figures={[
          { label: "Registered", value: c.registered.toLocaleString("en-IN"), icon: Users, onOpen: () => onTab("registrations") },
          { label: "System checked", value: c.checked.toLocaleString("en-IN"), tone: c.registered > 0 && c.checked < c.registered ? "attention" : "ok" },
          { label: "Entered", value: c.entered.toLocaleString("en-IN") },
          { label: "Disqualified", value: c.disqualified.toLocaleString("en-IN"), ...(c.disqualified > 0 ? { tone: "bad" as const } : {}) },
        ]}
        line={[
          { label: "Withdrew", value: c.withdrawn.toLocaleString("en-IN") },
          { label: "Capacity", value: contest.capacity === null ? "None" : contest.capacity.toLocaleString("en-IN") },
          { label: "Lobby opens", value: `${ist(contest.lobbyOpensAt)} IST` },
        ]}
      />

      {contest.state === "draft" || contest.state === "scheduled" ? (
        <section className="card" aria-label="Ready to schedule">
          <div className="bar">
            <strong>Ready to schedule</strong>
            <span className="spacer" />
            <span className={`pill${missing.length === 0 ? " ok" : " attention"}`}>{missing.length === 0 ? "All set" : `${missing.length} to do`}</span>
          </div>
          <Checklist items={contest.checklist} />
        </section>
      ) : null}

      <section className="card" aria-label="Problems">
        <div className="bar">
          <strong>Problems</strong>
        </div>
        {contest.problems.length === 0 ? (
          <EmptyState icon={Trophy} compact>
            No problems yet. Add them in the setup, from the private pool or written new.
          </EmptyState>
        ) : (
          <div className="scroll" tabIndex={0} role="region" aria-label="Problems table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Letter</th>
                  <th scope="col">Title</th>
                  <th scope="col" className="num">
                    Points
                  </th>
                  <th scope="col" className="num">
                    Tests
                  </th>
                  <th scope="col">Solution tried</th>
                  <th scope="col">Hinglish</th>
                </tr>
              </thead>
              <tbody>
                {contest.problems.map((p) => (
                  <tr key={p.letter}>
                    <td className="mono">{p.letter}</td>
                    <td>{p.title}</td>
                    <td className="num">{p.points}</td>
                    <td className="num">{p.testCount}</td>
                    <td>{p.checkedAt === null ? "—" : <span className="pill ok">{ist(p.checkedAt)}</span>}</td>
                    <td>{p.hinglish ? "Yes" : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <Settings contest={contest} />

      {asking === null ? null : (
        <ReasonDialog
          {...(asking === "postpone"
            ? {
                title: "Postpone the start",
                intro: "The start, the end, the lobby and registration all move later by this much. Everyone registered is emailed, and anyone already in the lobby keeps their place.",
                confirm: "Postpone",
                minutes: { label: "Minutes later", min: 5, max: 1440, initial: 30 },
                placeholder: "e.g. The judge is being moved to bigger machines",
              }
            : asking === "cancel"
              ? {
                  title: "Cancel the contest",
                  intro: "Registration closes and everyone registered is told. A cancelled contest cannot be scheduled again.",
                  confirm: "Cancel the contest",
                  danger: true,
                  placeholder: "e.g. Clashes with the university exams",
                }
              : {
                  title: "End the contest now",
                  intro: "Every attempt still open is submitted at once, whatever time it had left. Use this for a leak or a judge that cannot recover.",
                  confirm: "End now",
                  danger: true,
                  placeholder: "e.g. Problem B's statement leaked",
                })}
          onSubmit={async (reason, minutes) => {
            const next =
              asking === "postpone" ? await api.postpone(contest.id, minutes, reason) : asking === "cancel" ? await api.cancel(contest.id, reason) : await api.end(contest.id, reason);
            await settle(next, asking === "postpone" ? `Postponed by ${lengthOf(minutes)}` : asking === "cancel" ? "Cancelled" : "Ended");
          }}
          onClose={() => setAsking(null)}
        />
      )}
    </>
  );
}

const FEEDBACK_WORDS = { first_failure: "The first failed test's number", all_verdicts: "Every test's verdict letter", samples_only: "The samples only" } as const;
const RESULTS_WORDS = { live: "As it happens", after_end: "Once it ends", after_review: "Once staff publish them" } as const;

function Settings({ contest: c }: { contest: Contest }) {
  const p = c.proctoring;
  const on = (v: boolean | undefined) => (v === true ? "On" : "Off");
  const eligibility =
    c.eligibility.kind === "open"
      ? "Anyone signed in"
      : c.eligibility.kind === "domains"
        ? `Addresses at ${c.eligibility.domains.join(", ")}`
        : c.eligibility.kind === "list"
          ? `A list of ${plural(c.eligibility.emails.length, "address", "addresses")}`
          : "A class's members";
  const rows: readonly (readonly [string, ReactNode])[] = [
    ["Scoring", c.scoring === "icpc" ? `ICPC: problems solved, then time; ${c.penaltyMinutes} min for each wrong try` : `IOI: points${c.wrongPenaltyPoints > 0 ? `, ${c.wrongPenaltyPoints} off for each wrong try` : ""}`],
    ["Board freezes", c.freezeMinutes === 0 ? "Never" : `${c.freezeMinutes} min before the end`],
    ["Results", RESULTS_WORDS[c.results]],
    ["A Submit tells", FEEDBACK_WORDS[c.feedback]],
    ["Submits per problem", c.maxSubmitsPerProblem],
    ["Languages", c.languages.join(", ")],
    ["Late entry", c.lateEntryMinutes === 0 ? "None after the start" : `Up to ${c.lateEntryMinutes} min after the start`],
    ["Proctoring", `${PRESET_WORDS[c.preset]}: ${PRESET_LINES[c.preset]}`],
    ["Camera photos", p.snapshotEverySeconds === null ? "None" : `Every ${p.snapshotEverySeconds} s`],
    ["Screen", p.screenShare === true ? (p.screenSnapshotEverySeconds == null ? "Shared, no pictures" : `Shared, a picture every ${p.screenSnapshotEverySeconds} s`) : "Not shared"],
    ["Full screen", p.fullscreen?.enforce === true ? (p.fullscreen.autoSubmitAfter === null ? "Asked for; exits recorded" : `Asked for; submitted at ${p.fullscreen.autoSubmitAfter} exits`) : "Not asked for"],
    ["Face check · Sound · One device", `${on(p.faceCheck)} · ${on(p.audio)} · ${on(p.singleDevice)}`],
    ["Lab networks", c.lab.networks.length === 0 ? "Anywhere" : c.lab.networks.join(", ")],
    ["Who may take it", eligibility],
    ["Under 18", c.adultsOnly ? "Not allowed" : "With a guardian's consent"],
    ["Identity reviewed", `The top ${c.identityReviewTop}, and anyone with a high case`],
    ["Appeals · Photos kept", `${c.appealDays} days · ${c.mediaKeepDays} days after results`],
  ];
  return (
    <section className="card" aria-label="Settings">
      <div className="bar">
        <strong>Settings</strong>
      </div>
      <dl className="ct-settings">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// --- A4: registrations ---------------------------------------------------------------------------------------------------

const REGISTRATION_WORDS: Readonly<Record<RegistrationState, string>> = { registered: "Registered", withdrawn: "Withdrew", disqualified: "Disqualified" };
/** Where a guardian's consent stands for a learner under 18 (§12.2). */
const GUARDIAN_WORDS: Readonly<Record<StaffRegistration["guardian"], string>> = {
  none: "not asked yet",
  pending: "asked",
  given: "agreed",
  refused: "refused",
  expired: "did not answer in time",
  revoked: "withdrew consent",
};

function Registrations({ api, contest, can, onOpenCandidate }: { api: ContestApi; contest: Contest; can: ContestCan; onOpenCandidate: (attemptId: string) => void }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const [state, setState] = useState<RegistrationState | "all">("all");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(0);
  const [disqualifying, setDisqualifying] = useState<StaffRegistration | null>(null);
  const askAgain = useMutation({
    mutationFn: (r: StaffRegistration) => api.letGuardianBeAsked(contest.id, r.id),
    onSuccess: (_, r) => toast(`${r.displayName} may ask a guardian once more`, "success"),
    onError: (error) => toast(failureText(error), "error"),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["contest", contest.id, "registrations"] }),
  });
  const list = useQuery({
    queryKey: ["contest", contest.id, "registrations", state, page],
    queryFn: () => api.registrations(contest.id, { page, ...(state === "all" ? {} : { state }) }),
  });
  useEffect(() => {
    if (list.data !== undefined) setPerPage((n) => Math.max(n, list.data.registrations.length));
  }, [list.data]);
  const rows = list.data?.registrations ?? [];
  const total = list.data?.total ?? 0;
  const more = perPage > 0 && (page - 1) * perPage + rows.length < total;
  return (
    <section className="card" aria-label="Registrations">
      <div className="bar filter-bar">
        <strong>Registrations</strong>
        <span className="notice small">{plural(total, "person", "people")}</span>
        <span className="spacer" />
        <label className="inline">
          Show{" "}
          <select
            aria-label="Show registrations"
            value={state}
            onChange={(e) => {
              setState(e.target.value as RegistrationState | "all");
              setPage(1);
            }}
          >
            <option value="all">Everyone</option>
            <option value="registered">Registered</option>
            <option value="withdrawn">Withdrew</option>
            <option value="disqualified">Disqualified</option>
          </select>
        </label>
      </div>
      {list.isPending ? (
        <SkeletonRows rows={5} columns={7} label="Loading registrations…" />
      ) : list.error !== null ? (
        <Banner tone="danger" title="Could not load the registrations.">
          {failureText(list.error)}
        </Banner>
      ) : rows.length === 0 ? (
        <EmptyState icon={Users} compact>
          {state === "all" ? "Nobody has registered yet. Learners register on the contest's page once it is scheduled." : "Nobody in this state."}
        </EmptyState>
      ) : (
        <>
          <div className="scroll" tabIndex={0} role="region" aria-label="Registrations table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">On the board</th>
                  <th scope="col">Eligible by</th>
                  <th scope="col">System check</th>
                  <th scope="col">Age</th>
                  <th scope="col">State</th>
                  <th scope="col">Device</th>
                  <th scope="col">Address</th>
                  <th scope="col">
                    <span className="visually-hidden">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className={r.state === "disqualified" ? "ct-set-aside" : undefined}>
                    <td>
                      {r.learnerName}
                      <div className="notice small">{r.learnerEmail}</div>
                    </td>
                    <td>{r.displayName}</td>
                    <td className="small">{r.eligibilityBasis}</td>
                    <td>
                      {r.checkedAt === null ? (
                        <span className="pill attention">Not yet</span>
                      ) : r.checkResult?.["ok"] === false ? (
                        <span className="pill bad" title={ist(r.checkedAt)}>
                          Failed
                        </span>
                      ) : (
                        <span className="pill ok" title={ist(r.checkedAt)}>
                          Passed
                        </span>
                      )}
                    </td>
                    <td className="small">
                      {r.adultDeclared ? "18+" : `Under 18 · guardian ${GUARDIAN_WORDS[r.guardian]}`}
                      {r.guardian !== "refused" || r.state !== "registered" ? null : r.guardianAskAgain === true ? (
                        <div className="notice">May ask once more</div>
                      ) : can.void ? (
                        <div>
                          <button
                            type="button"
                            className="quiet"
                            aria-label={`Let ${r.displayName} ask a guardian again`}
                            disabled={askAgain.isPending}
                            onClick={() => window.confirm(`The guardian refused. Let ${r.displayName} ask a parent or guardian once more?`) && askAgain.mutate(r)}
                          >
                            Let them ask again
                          </button>
                        </div>
                      ) : null}
                    </td>
                    <td>
                      <span className={`pill${r.state === "disqualified" ? " bad" : ""}`}>{REGISTRATION_WORDS[r.state]}</span>
                      {r.attemptState === null ? null : <div className="notice small">Attempt: {r.attemptState.replace("_", " ")}</div>}
                      {r.disqualifiedReason === null ? null : <div className="notice small">{r.disqualifiedReason}</div>}
                    </td>
                    <td className="small">{r.device === null ? "—" : `${r.device.state === "active" ? "Active" : r.device.state === "superseded" ? "Taken over" : "Released"} · ${ago(r.device.lastSeenAt)}`}</td>
                    <td className="mono small">{r.ip ?? "—"}</td>
                    <td className="row-end">
                      {can.watch && r.attemptId !== null ? (
                        <button type="button" className="quiet" aria-label={`Open ${r.displayName}`} onClick={() => onOpenCandidate(r.attemptId!)}>
                          Open
                        </button>
                      ) : null}
                      <RowMenu
                        of={r.displayName}
                        keepPlace
                        items={[can.void && r.state === "registered" && { label: "Disqualify…", danger: true, onSelect: () => setDisqualifying(r) }]}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pager page={page} more={more} onPage={setPage} />
        </>
      )}
      {disqualifying === null ? null : (
        <ReasonDialog
          title={`Disqualify ${disqualifying.displayName}`}
          intro="At once: their attempt is set aside, their device is shut out, and they leave the board. It is on the record with your name."
          confirm="Disqualify"
          danger
          placeholder="e.g. The same person registered twice"
          onSubmit={async (reason) => {
            await api.disqualify(contest.id, disqualifying.id, reason);
            await queryClient.invalidateQueries({ queryKey: ["contest", contest.id] });
            toast(`${disqualifying.displayName} disqualified`, "success");
          }}
          onClose={() => setDisqualifying(null)}
        />
      )}
    </section>
  );
}
