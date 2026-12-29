import { lazy, Suspense, useMemo, useState, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Search } from "lucide-react";
import { Dialog, useToast } from "@parikshaa/brand/ui";
import type { ProctoringPolicy, Question } from "@parikshaa/core/browser";
import type { ConsoleClient, Difficulty, PracticeProblem } from "../api.ts";
import type {
  Contest,
  ContestApi,
  ContestChecks,
  ContestDraft,
  ContestGroup,
  ContestPatch,
  ContestSettings,
  EligibilityRule,
  FeedbackMode,
  ProblemCheck,
  ProctoringPreset,
  ResultsVisibility,
  StaffProblem,
} from "../contest-api.ts";
import { Banner, PageActions, PageStatus, SkeletonRows } from "./kit.tsx";
import { Checklist, ContestStateBadge, failureText, Gate, ist, lengthOf, NEEDS, plural, PRESET_LINES, PRESET_WORDS, ScheduleRefusal, type ContestCan, type ContestRules } from "./Contests.tsx";

/**
 * Setting a contest up (docs/learn/CONTEST.md §2.2, §3.3 A2): four steps (Basics with who may enter, Problems, Rules &
 * proctoring with scoring folded under its defaults, Review & schedule), each checked as it is filled, saved as a draft
 * at any point, and scheduled from the last one by a person with two-step sign-in. Every time is entered and shown in
 * IST. The proctoring step starts from a level and lets each field change; it shows what the candidate's notice will
 * say and what will happen by itself, so nothing proctoring does comes as a surprise to anyone.
 *
 * The phone camera (Maximum, lane C7) is on since the lanes were joined (§8.1): Standard, Strict, Maximum, or a mix.
 */

// The contest's own checks (P3): their own chunk, loaded on the Rules step.
const ChecksStep = lazy(() => import("./ContestChecksStep.tsx").then((m) => ({ default: m.ChecksStep })));
// contest CB (MCQs): its own chunk, loaded on the Problems step.
const McqStep = lazy(() => import("./ContestMcqStep.tsx").then((m) => ({ default: m.McqStep })));

/** The phone as a second camera (lane C7): on now that it ships; false shows Maximum and the phone as "Soon". */
export const THIRD_EYE_READY = true;

const STEPS = [
  { id: "basics", label: "Basics" },
  { id: "problems", label: "Problems" },
  { id: "rules", label: "Rules & proctoring" },
  { id: "review", label: "Review & schedule" },
] as const;
type Step = (typeof STEPS)[number]["id"];
/** The parts the steps hold: Basics holds who may enter; Rules holds scoring and proctoring. */
type Part = "basics" | "scoring" | "proctoring" | "eligibility";
const PARTS: Readonly<Record<Step, readonly Part[]>> = { basics: ["basics", "eligibility"], problems: [], rules: ["proctoring", "scoring"], review: [] };

/** The judge's languages a contest may allow (core CODE_LANGUAGES but SQL; see ContestRules on why not imported). */
export const CONTEST_LANGUAGES: readonly string[] = ["cpp", "c", "java", "python", "javascript"];
const LANGUAGE_NAMES: Readonly<Record<string, string>> = { cpp: "C++", c: "C", java: "Java", python: "Python", javascript: "JavaScript" };

// --- times in IST ---------------------------------------------------------------------------------------------------

/** "2027-01-10T10:00" in IST, for a datetime-local field. */
export function toIstInput(iso: string | null): string {
  if (iso === null || Number.isNaN(Date.parse(iso))) return "";
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date(iso))
      .map((p) => [p.type, p.value]),
  );
  return `${parts["year"]}-${parts["month"]}-${parts["day"]}T${parts["hour"]}:${parts["minute"]}`;
}

/** A datetime-local value read as IST, with its offset, as the API asks (so nobody schedules in UTC by mistake). */
export const fromIstInput = (local: string): string => `${local}:00+05:30`;

// --- the form -------------------------------------------------------------------------------------------------------

interface Form {
  readonly title: string;
  readonly slug: string;
  readonly description: string;
  readonly visibility: "listed" | "unlisted";
  readonly rated: boolean;
  readonly startsAt: string;
  readonly length: string;
  readonly lobbyMinutes: string;
  readonly lateEntryMinutes: string;
  readonly scoring: "icpc" | "ioi";
  readonly penaltyMinutes: string;
  readonly wrongPenaltyPoints: string;
  readonly freezeMinutes: string;
  readonly results: ResultsVisibility;
  readonly feedback: FeedbackMode;
  readonly maxSubmitsPerProblem: string;
  readonly languages: readonly string[];
  readonly proctoring: ProctoringPolicy;
  readonly labNetworks: string;
  readonly startTogether: boolean;
  readonly eligibility: EligibilityRule["kind"];
  readonly domains: string;
  readonly emails: string;
  readonly classId: string;
  readonly registrationOpensAt: string;
  readonly registrationClosesAt: string;
  readonly capacity: string;
  readonly adultsOnly: boolean;
  readonly identityReviewTop: string;
  readonly appealDays: string;
  readonly mediaKeepDays: string;
  readonly checks: ContestChecks;
}

const NO_CHECKS: ContestChecks = { order: false, watermark: false, hiddenNumbers: false, codeQuestions: false };

const blankForm = (rules: ContestRules): Form => ({
  title: "",
  slug: "",
  description: "",
  visibility: "listed",
  // Unrated by default: the practice bank's coding problems are mostly published, and only an unrated contest takes those.
  rated: false,
  startsAt: "",
  length: "120",
  lobbyMinutes: "30",
  lateEntryMinutes: "15",
  scoring: "icpc",
  penaltyMinutes: "20",
  wrongPenaltyPoints: "0",
  freezeMinutes: "0",
  results: "after_review",
  feedback: "first_failure",
  maxSubmitsPerProblem: "50",
  languages: ["cpp", "java", "python"],
  proctoring: rules.presets.strict,
  labNetworks: "",
  startTogether: false,
  eligibility: "open",
  domains: "",
  emails: "",
  classId: "",
  registrationOpensAt: "",
  registrationClosesAt: "",
  capacity: "",
  adultsOnly: false,
  identityReviewTop: "100",
  appealDays: "7",
  mediaKeepDays: "90",
  checks: NO_CHECKS,
});

function formOf(c: Contest): Form {
  const e = c.eligibility;
  return {
    title: c.title,
    slug: c.slug,
    description: c.description,
    visibility: c.visibility,
    rated: c.rated,
    startsAt: toIstInput(c.startsAt),
    length: String(Math.round((Date.parse(c.endsAt) - Date.parse(c.startsAt)) / 60_000)),
    lobbyMinutes: String(c.lobbyMinutes),
    lateEntryMinutes: String(c.lateEntryMinutes),
    scoring: c.scoring,
    penaltyMinutes: String(c.penaltyMinutes),
    wrongPenaltyPoints: String(c.wrongPenaltyPoints),
    freezeMinutes: String(c.freezeMinutes),
    results: c.results,
    feedback: c.feedback,
    maxSubmitsPerProblem: String(c.maxSubmitsPerProblem),
    languages: c.languages,
    proctoring: c.proctoring,
    labNetworks: c.lab.networks.join("\n"),
    startTogether: c.lab.startTogether,
    eligibility: e.kind,
    domains: e.kind === "domains" ? e.domains.join("\n") : "",
    emails: e.kind === "list" ? e.emails.join("\n") : "",
    classId: e.kind === "class" ? e.classId : "",
    registrationOpensAt: toIstInput(c.registrationOpensAt),
    registrationClosesAt: toIstInput(c.registrationClosesAt),
    capacity: c.capacity === null ? "" : String(c.capacity),
    adultsOnly: c.adultsOnly,
    identityReviewTop: String(c.identityReviewTop),
    appealDays: String(c.appealDays),
    mediaKeepDays: String(c.mediaKeepDays),
    checks: { ...NO_CHECKS, ...c.checks },
  };
}

const lines = (text: string) =>
  text
    .split(/[\n,;]+/)
    .map((l) => l.trim())
    .filter((l) => l !== "");
const whole = (text: string) => (/^\d+$/.test(text.trim()) ? Number(text.trim()) : Number.NaN);
const SLUG = /^[a-z0-9][a-z0-9-]{0,78}[a-z0-9]$/;
const slugOf = (title: string) =>
  title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DOMAIN = /^@?[a-z0-9-]+(\.[a-z0-9-]+)+$/i;
const NETWORK = /^[0-9a-f:.]+(\/\d{1,3})?$/i;

type Problems = Partial<Record<string, string>>;

/** What is wrong with each step, field by field: empty when the step is whole. */
export function stepProblems(f: Form, step: Step, rules: ContestRules, now = Date.now()): Problems {
  return Object.assign({}, ...PARTS[step].map((part) => partProblems(f, part, rules, now))) as Problems;
}

function partProblems(f: Form, step: Part, rules: ContestRules, now: number): Problems {
  const p: Problems = {};
  const range = (field: keyof Form, value: string, min: number, max: number, what: string) => {
    const n = whole(value);
    if (!(n >= min && n <= max)) p[field] = `${what}: a whole number from ${min} to ${max}.`;
  };
  if (step === "basics") {
    if (f.title.trim() === "" || f.title.trim().length > 160) p["title"] = "A title of 1 to 160 characters.";
    if (!SLUG.test(f.slug)) p["slug"] = "2 to 80 small letters, digits and '-', not at either end.";
    if (f.description.length > 20_000) p["description"] = "At most 20,000 characters.";
    if (f.startsAt === "") p["startsAt"] = "When it starts, in IST.";
    else if (Date.parse(fromIstInput(f.startsAt)) <= now) p["startsAt"] = "The start is in the past.";
    range("length", f.length, 10, 720, "Length in minutes");
    range("lobbyMinutes", f.lobbyMinutes, 10, 120, "Lobby minutes");
    range("lateEntryMinutes", f.lateEntryMinutes, 0, 60, "Late entry minutes");
  }
  if (step === "scoring") {
    range("penaltyMinutes", f.penaltyMinutes, 0, 120, "Penalty minutes");
    range("wrongPenaltyPoints", f.wrongPenaltyPoints, 0, 1000, "Points off");
    range("freezeMinutes", f.freezeMinutes, 0, 720, "Freeze minutes");
    if (p["freezeMinutes"] === undefined && whole(f.freezeMinutes) >= whole(f.length)) p["freezeMinutes"] = "The freeze is shorter than the contest.";
    range("maxSubmitsPerProblem", f.maxSubmitsPerProblem, 1, 200, "Submits per problem");
    if (f.languages.length === 0) p["languages"] = "At least one language.";
    if (f.feedback === "all_verdicts" && f.rated) p["feedback"] = "Every test's verdict letter tells a program about the hidden tests: for unrated contests only.";
  }
  if (step === "proctoring") {
    for (const problem of rules.proctoringProblems(f.proctoring)) p[problem.path.replace("policy.proctoring.", "")] = problem.message;
    if (!THIRD_EYE_READY && (f.proctoring.thirdEye ?? null) !== null) p["thirdEye"] = "The phone camera is not ready yet.";
    const nets = lines(f.labNetworks);
    if (nets.length > 50) p["labNetworks"] = "At most 50 networks.";
    else if (nets.some((n) => !NETWORK.test(n))) p["labNetworks"] = `Not an address or range: ${nets.find((n) => !NETWORK.test(n))}.`;
  }
  if (step === "eligibility") {
    if (f.eligibility === "domains") {
      const d = lines(f.domains);
      if (d.length === 0) p["domains"] = "At least one domain, such as college.edu.in.";
      else if (d.some((x) => !DOMAIN.test(x))) p["domains"] = `Not a domain: ${d.find((x) => !DOMAIN.test(x))}.`;
    }
    if (f.eligibility === "list") {
      const e = lines(f.emails);
      if (e.length === 0) p["emails"] = "At least one address.";
      else if (e.length > 10_000) p["emails"] = "At most 10,000 addresses.";
      else if (e.some((x) => !EMAIL.test(x))) p["emails"] = `Not an email address: ${e.find((x) => !EMAIL.test(x))}.`;
    }
    if (f.eligibility === "class" && f.classId.trim() === "") p["classId"] = "Choose the class.";
    const opens = f.registrationOpensAt === "" ? null : Date.parse(fromIstInput(f.registrationOpensAt));
    const closes = f.registrationClosesAt === "" ? null : Date.parse(fromIstInput(f.registrationClosesAt));
    const ends = f.startsAt === "" ? null : Date.parse(fromIstInput(f.startsAt)) + whole(f.length) * 60_000;
    if (opens !== null && closes !== null && opens >= closes) p["registrationClosesAt"] = "Registration closes after it opens.";
    else if (closes !== null && ends !== null && closes > ends) p["registrationClosesAt"] = "Registration closes before the contest ends.";
    if (f.capacity.trim() !== "") range("capacity", f.capacity, 1, 100_000, "Capacity");
    range("identityReviewTop", f.identityReviewTop, 0, 100_000, "Identities reviewed");
    range("appealDays", f.appealDays, 3, 30, "Appeal days");
    range("mediaKeepDays", f.mediaKeepDays, 30, 365, "Days photos are kept");
  }
  return p;
}

function settingsOf(f: Form, rules: ContestRules): Omit<ContestSettings, "preset"> & { readonly preset: ProctoringPreset } {
  const starts = fromIstInput(f.startsAt);
  const eligibility: EligibilityRule =
    f.eligibility === "domains"
      ? { kind: "domains", domains: lines(f.domains).map((d) => d.replace(/^@/, "").toLowerCase()) }
      : f.eligibility === "list"
        ? { kind: "list", emails: lines(f.emails) }
        : f.eligibility === "class"
          ? { kind: "class", classId: f.classId.trim() }
          : { kind: "open" };
  return {
    title: f.title.trim(),
    description: f.description,
    visibility: f.visibility,
    rated: f.rated,
    registrationOpensAt: f.registrationOpensAt === "" ? null : fromIstInput(f.registrationOpensAt),
    registrationClosesAt: f.registrationClosesAt === "" ? null : fromIstInput(f.registrationClosesAt),
    lobbyMinutes: whole(f.lobbyMinutes),
    startsAt: starts,
    endsAt: new Date(Date.parse(starts) + whole(f.length) * 60_000).toISOString().replace(".000Z", "Z"),
    lateEntryMinutes: whole(f.lateEntryMinutes),
    scoring: f.scoring,
    penaltyMinutes: whole(f.penaltyMinutes),
    wrongPenaltyPoints: whole(f.wrongPenaltyPoints),
    freezeMinutes: whole(f.freezeMinutes),
    results: f.results,
    feedback: f.feedback,
    maxSubmitsPerProblem: whole(f.maxSubmitsPerProblem),
    languages: f.languages,
    preset: rules.presetOf(f.proctoring),
    proctoring: f.proctoring,
    eligibility,
    capacity: f.capacity.trim() === "" ? null : whole(f.capacity),
    adultsOnly: f.adultsOnly,
    appealDays: whole(f.appealDays),
    mediaKeepDays: whole(f.mediaKeepDays),
    identityReviewTop: whole(f.identityReviewTop),
    ...(Object.values(f.checks).some(Boolean) ? { checks: f.checks } : {}),
  };
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const sameInstant = (a: string | null, b: string | null) => (a === null || b === null ? a === b : Date.parse(a) === Date.parse(b));

/** Only what changed, so a scheduled contest's times or scoring are sent (and need content:publish) only when they did. */
function patchOf(f: Form, c: Contest, rules: ContestRules): ContestPatch {
  const next = settingsOf(f, rules);
  const changed: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(next)) {
    const was = (c as unknown as Record<string, unknown>)[key];
    const time = key === "startsAt" || key === "endsAt" || key === "registrationOpensAt" || key === "registrationClosesAt";
    if (time ? !sameInstant(value as string | null, was as string | null) : !same(value, was)) changed[key] = value;
  }
  const own = { ...NO_CHECKS, ...c.checks };
  delete changed["checks"];
  if ((Object.keys(own) as (keyof ContestChecks)[]).some((id) => own[id] !== f.checks[id])) changed["checks"] = f.checks;
  const nets = lines(f.labNetworks);
  if (!same(nets, c.lab.networks)) changed["labNetworks"] = nets;
  if (f.startTogether !== c.lab.startTogether) changed["startTogether"] = f.startTogether;
  return { seen: c.updatedAt, ...changed } as ContestPatch;
}

// --- what the candidate is told (§7.3), and what happens by itself ---------------------------------------------------

/** What heads the automatic lines in the candidate's notice (api/src/privacy.ts AUTOMATIC_HEADING, English). */
export const AUTOMATIC_HEADING = "In this contest, these things happen by themselves:";

/** The contest's settings its notice depends on besides the policy (api/src/privacy.ts NoticeContest). */
export interface NoticeContest {
  readonly mediaKeepDays: number;
  /** The organisation's number of reviewers (§12.1): 1 makes the record line say it is a single review. Unknown: "reviewers". */
  readonly minReviewers?: number;
}

/** What the contest's own checks add to the notice: api/src/privacy.ts contestCheckLines, English (ContestChecksStep.test.tsx holds the copy). */
export function checkNoticeLines(checks: ContestChecks): readonly string[] {
  return [
    ...(checks.watermark ? ["A faint code across the contest's page that stands for you. If a photo of the page turns up, a reviewer can find whose page it was."] : []),
    ...(checks.codeQuestions ? ["After you finish, your answers to two short questions about your own accepted code, kept locked with your other data for a reviewer to read. They change no score."] : []),
  ];
}

const AUDIO =
  "Your microphone: how loud it is around you is measured on your own device. No sound is recorded or sent; only that speech or noise was heard, and when, is kept for a reviewer.";
const ERASURE =
  "If you delete your account, your name goes at once. What this contest recorded of you is kept until its review ends (its results published and every finding about you decided), and never more than 180 days after the contest; then it is deleted.";

/** What becomes of a confirmed finding, as the organisation's number of reviewers makes it true. */
function recordLine(minReviewers: number | undefined): string {
  if (minReviewers === 1) {
    return "If the organisation's reviewer confirms that a rule was broken (it has one reviewer, who decides and checks a finding alone, and the record says it was a single review), you are told by email and can appeal. The finding is kept with this contest's records, where you, the reviewers and the contest's organisers can read it. It is not published. An appeal is heard no sooner than a day after you make it.";
  }
  if (minReviewers !== undefined && minReviewers >= 2) {
    return "If a reviewer confirms that a rule was broken and a second reviewer agrees, you are told by email and can appeal. The finding is kept with this contest's records, where you, the reviewers and the contest's organisers can read it. It is not published.";
  }
  return "If reviewers confirm that a rule was broken, you are told by email and can appeal. The finding is kept with this contest's records, where you, the reviewers and the contest's organisers can read it. It is not published.";
}

/**
 * The lines this contest's proctoring adds to the organisation's notice, in English, exactly as the candidate reads and
 * agrees to them in the lobby (§7.3): `automatic` under {@link AUTOMATIC_HEADING}, then `lines` before the
 * organisation's own. A copy of the API's `contestLines` (api/src/privacy.ts, lane C1c), word for word and condition
 * for condition, so the console bundle carries no server code: ContestNotice.test.ts holds the copy to the source.
 */
export function noticeLines(policy: ProctoringPolicy, contest: NoticeContest): { readonly lines: readonly string[]; readonly automatic: readonly string[] } {
  const lines: string[] = [];
  const photos =
    policy.identity || policy.snapshotEverySeconds !== null || (policy.screenShare === true && (policy.screenSnapshotEverySeconds ?? null) !== null) || (policy.thirdEye ?? null) !== null || policy.faceCheck === true;
  if (policy.screenShare === true && (policy.screenSnapshotEverySeconds ?? null) !== null) {
    lines.push("Your whole screen, shared for the whole contest. A picture of it is taken every few minutes and when you leave this page. Close anything personal before you start.");
  }
  if (policy.faceCheck === true) {
    lines.push(
      "Your camera's picture is checked on your own device for no face, more than one face, or a face turned away. When it finds one, a camera photo is taken and kept for a reviewer, with what it found and when.",
    );
  }
  const eye = policy.thirdEye ?? null;
  if (eye !== null) {
    const every = eye.everySeconds === 30 ? "every half minute" : `every ${eye.everySeconds} seconds`;
    lines.push(`A second camera: your phone, placed to see your desk, screen and hands. It takes a photo ${every}, and four photos of the room before you start.`);
  }
  if (policy.audio === true) lines.push(AUDIO);
  if (policy.blockKeys === true || policy.clipboard === "block_outside" || policy.devtools === true) {
    lines.push("Which keys and menus were blocked (copy, paste from outside, right-click, print, developer tools), and when.");
  }
  lines.push(
    "Your network address and your browser's name, kept locked with your other data and shown only to the reviewers, so the contest runs on one device at a time and a reviewer can see where it was taken from.",
  );
  lines.push("How your code was typed: a very large amount appearing at once is shown to a reviewer.");
  lines.push(recordLine(contest.minReviewers));
  if (photos) {
    const n = contest.mediaKeepDays;
    lines.push(
      `Photos and screen pictures are deleted ${n} days after the results are published. Those a reviewer is still looking at are kept until the review ends, and never more than 180 days after the contest. Your scores and confirmed findings stay.`,
    );
  }
  lines.push(ERASURE);
  const automatic: string[] = [];
  const exits = policy.fullscreen?.autoSubmitAfter ?? null;
  if (exits !== null) automatic.push(`Automatic: if you leave full screen ${exits} times, your contest is submitted. An invigilator can reopen it.`);
  const switches = policy.tabSwitchAutoSubmitAfter ?? null;
  if (switches !== null) automatic.push(`Automatic: if you switch to another tab or window ${switches} times, your contest is submitted. An invigilator can reopen it.`);
  if (policy.singleScreen === "require") automatic.push("Automatic: the contest does not start while a second screen or a virtual camera is connected.");
  return { lines, automatic };
}

/**
 * What proctoring does by itself, said plainly (§2.2 step 4): everything else waits on a person. The shuffle is said
 * only for a contest with multiple-choice questions (`mcq`): it reorders nothing else, and a code-only contest has none.
 */
export function automatic(policy: ProctoringPolicy, { mcq = false }: { readonly mcq?: boolean } = {}): readonly string[] {
  const out: string[] = [];
  const n = policy.fullscreen?.autoSubmitAfter ?? null;
  if (n !== null) out.push(`If you leave full screen ${n} times, your contest is submitted. An invigilator can reopen it.`);
  const t = policy.tabSwitchAutoSubmitAfter ?? null;
  if (t !== null) out.push(`If you switch to another tab or window ${t} times, your contest is submitted. An invigilator can reopen it.`);
  if (policy.startPin === true) out.push("A first entry needs the start PIN shown on the invigilator's screen.");
  if (policy.shuffle === true && mcq) out.push("Each candidate gets the multiple-choice questions in an order of their own.");
  if (policy.singleScreen === "require") out.push("The contest does not start while a second screen or a virtual camera is connected.");
  if (policy.singleDevice === true) out.push("It is open on one device at a time; opening it on another asks first, and the move is recorded.");
  if (policy.clipboard === "block_outside") out.push("A paste of anything not copied inside the contest page is refused.");
  return out;
}

// --- the wizard ------------------------------------------------------------------------------------------------------

export function ContestWizard({
  api,
  client,
  can,
  rules,
  contestId,
  onClose,
}: {
  api: ContestApi;
  client: ConsoleClient;
  can: ContestCan;
  rules: ContestRules;
  contestId: string | null;
  onClose: (contestId: string | null) => void;
}) {
  const loaded = useQuery({ queryKey: ["contest", contestId], queryFn: () => api.get(contestId!), enabled: contestId !== null });
  if (contestId !== null && loaded.isPending) return <SkeletonRows rows={6} columns={2} label="Loading the contest…" />;
  if (contestId !== null && loaded.error !== null)
    return (
      <Banner tone="danger" title="Could not load the contest.">
        {failureText(loaded.error)}
      </Banner>
    );
  return <Wizard key={loaded.data?.id ?? "new"} api={api} client={client} can={can} rules={rules} initial={loaded.data ?? null} onClose={onClose} />;
}

function Wizard({
  api,
  client,
  can,
  rules,
  initial,
  onClose,
}: {
  api: ContestApi;
  client: ConsoleClient;
  can: ContestCan;
  rules: ContestRules;
  initial: Contest | null;
  onClose: (contestId: string | null) => void;
}) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const [contest, setContest] = useState<Contest | null>(initial);
  const [form, setForm] = useState<Form>(() => (initial === null ? blankForm(rules) : formOf(initial)));
  const [saved, setSaved] = useState<Form>(form);
  const [slugTouched, setSlugTouched] = useState(initial !== null);
  const [step, setStep] = useState<Step>("basics");
  const [shown, setShown] = useState<ReadonlySet<Step>>(new Set());
  const [refusal, setRefusal] = useState<Error | null>(null);
  const [leaving, setLeaving] = useState(false);
  const readOnly = contest !== null && contest.state !== "draft" && contest.state !== "scheduled";
  const mayEdit = can.edit === "yes" && !readOnly;
  const dirty = !same(form, saved);
  const problems = stepProblems(form, step, rules);
  const set = <K extends keyof Form>(key: K, value: Form[K]) => setForm((f) => ({ ...f, [key]: value }));

  const save = useMutation({
    mutationFn: async (): Promise<Contest> => {
      if (contest === null) {
        const draft: ContestDraft = { slug: form.slug, ...settingsOf(form, rules) };
        return api.create(draft);
      }
      return api.update(contest.id, patchOf(form, contest, rules));
    },
    onMutate: () => setRefusal(null),
    onSuccess: async (next) => {
      setContest(next);
      setSaved(form);
      queryClient.setQueryData(["contest", next.id], next);
      await queryClient.invalidateQueries({ queryKey: ["contests"] });
    },
    onError: (e) => setRefusal(e),
  });
  const schedule = useMutation({
    mutationFn: async () => {
      if (dirty) await save.mutateAsync();
      return api.schedule((contest ?? (await save.mutateAsync())).id);
    },
    onMutate: () => setRefusal(null),
    onSuccess: async (next) => {
      queryClient.setQueryData(["contest", next.id], next);
      await queryClient.invalidateQueries({ queryKey: ["contests"] });
      toast("Scheduled: registration is open", "success");
      onClose(next.id);
    },
    onError: (e) => setRefusal(e),
  });

  const at = STEPS.findIndex((s) => s.id === step);
  // Forward only from a step with nothing to fix; a changed step is saved on leaving it. Read only, anywhere.
  const go = async (to: Step) => {
    if (!mayEdit) {
      setStep(to);
      return;
    }
    setShown((s) => new Set([...s, step]));
    const ready = Object.keys(problems).length === 0;
    if (!ready && STEPS.findIndex((s) => s.id === to) > at) return;
    if (ready && (dirty || contest === null) && step !== "review" && (contest !== null || step === "basics")) {
      try {
        await save.mutateAsync();
      } catch {
        return;
      }
    }
    setStep(to);
  };
  const showProblems = shown.has(step) ? problems : {};
  const next = STEPS[at + 1];
  const back = STEPS[at - 1];

  return (
    <div className="ct-wizard">
      {contest === null ? null : (
        <PageStatus>
          <ContestStateBadge state={contest.state} />
        </PageStatus>
      )}
      <PageActions>
        <button type="button" className="quiet" onClick={() => (dirty && mayEdit ? setLeaving(true) : onClose(contest?.id ?? null))}>
          <ArrowLeft aria-hidden="true" />
          {contest === null ? "All contests" : "Back to the contest"}
        </button>
      </PageActions>
      <nav className="ct-rail" aria-label="Setup steps">
        <ol>
          {STEPS.map((s, i) => (
            <li key={s.id}>
              <button type="button" className={`ct-rail-step${s.id === step ? " on" : ""}`} aria-current={s.id === step ? "step" : undefined} onClick={() => void go(s.id)}>
                <span className="ct-rail-n" aria-hidden="true">
                  {i < at ? "✓" : i + 1}
                </span>
                {s.label}
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <form
        className="ct-wizard-form card"
        aria-label={STEPS[at]!.label}
        onSubmit={(e) => {
          e.preventDefault();
          if (next !== undefined) void go(next.id);
        }}
      >
        <h2>{STEPS[at]!.label}</h2>
        {readOnly ? (
          <Banner tone="info" title="This contest has started">
            Its setup can no longer change. This is what it was set up with.
          </Banner>
        ) : can.edit !== "yes" ? (
          <Banner tone="info" title="Read only">
            Setting up a contest needs: {NEEDS.edit}.
          </Banner>
        ) : contest?.state === "scheduled" ? (
          <Banner tone="info" title="Scheduled">
            Changing its times, scoring or lab now needs a content reviewer or owner, with two-step sign-in.
          </Banner>
        ) : null}
        <fieldset disabled={!mayEdit} className="ct-fields">
          <legend className="visually-hidden">{STEPS[at]!.label}</legend>
          {step === "basics" ? (
            <>
              <Basics form={form} set={set} problems={showProblems} slugTouched={slugTouched} onSlug={() => setSlugTouched(true)} />
              <More
                summary={`Who can enter: ${whoOf(form)}`}
                open={form.eligibility !== "open" || Object.keys(pick(showProblems, partProblems(form, "eligibility", rules, Date.now()))).length > 0}
              >
                <Eligibility client={client} form={form} set={set} problems={showProblems} />
              </More>
            </>
          ) : null}
          {step === "rules" ? (
            <>
              <Proctoring form={form} set={set} problems={showProblems} rules={rules} minReviewers={contest?.minReviewers} client={client} examId={contest?.examId ?? null} contestId={contest?.id ?? null} api={api} />
              <Suspense fallback={null}>
                <ChecksStep api={api} checks={form.checks} problems={contest?.problems ?? []} onChange={(next) => set("checks", next)} />
              </Suspense>
              <More summary={`Scoring: ${form.scoring.toUpperCase()}, ${form.maxSubmitsPerProblem} submits a problem`} open={Object.keys(pick(showProblems, partProblems(form, "scoring", rules, Date.now()))).length > 0}>
                <Rules form={form} set={set} problems={showProblems} />
              </More>
            </>
          ) : null}
        </fieldset>
        {step === "problems" ? <ProblemsStep api={api} client={client} contest={contest} can={can} rules={rules} rated={form.rated} readOnly={!mayEdit} onChange={setContest} /> : null}
        {step === "problems" && contest !== null ? <Suspense fallback={<p className="notice">Loading the MCQs…</p>}><McqStep client={client} contestId={contest.id} readOnly={!mayEdit} /></Suspense> : null}{/* contest CB (MCQs) */}
        {step === "review" ? <Review form={form} contest={contest} rules={rules} dirty={dirty} onStep={(s) => void go(s)} /> : null}
        {refusal === null ? null : step === "review" ? <ScheduleRefusal error={refusal} minReviewers={contest?.minReviewers ?? 3} /> : <Banner tone="danger" title="Not saved">{failureText(refusal)}</Banner>}
        {Object.keys(showProblems).length > 0 ? (
          <p className="error" role="alert">
            {plural(Object.keys(showProblems).length, "thing")} to fix on this step.
          </p>
        ) : null}
        <div className="ct-wizard-foot">
          {back === undefined ? null : (
            <button type="button" className="quiet" onClick={() => void go(back.id)}>
              <ArrowLeft aria-hidden="true" />
              Back
            </button>
          )}
          <span className="spacer" />
          {mayEdit ? (
            <button
              type="button"
              className="secondary"
              disabled={save.isPending || (!dirty && contest !== null) || Object.keys(stepProblems(form, "basics", rules)).length > 0}
              onClick={() => {
                setShown((s) => new Set([...s, step]));
                save.mutate(undefined, { onSuccess: () => toast("Draft saved", "success") });
              }}
            >
              {save.isPending ? "Saving…" : dirty || contest === null ? "Save draft" : "Saved"}
            </button>
          ) : null}
          {next !== undefined ? (
            <button type="submit" disabled={save.isPending}>
              Next: {next.label}
            </button>
          ) : contest?.state === "draft" || contest === null ? (
            can.publish === "no" ? (
              <span className="notice small">Scheduling needs: {NEEDS.publish}.</span>
            ) : (
              <Gate allowed={can.publish} needs={NEEDS.publish} disabled={schedule.isPending || save.isPending || contest === null} onClick={() => schedule.mutate()}>
                {schedule.isPending ? "Scheduling…" : "Schedule"}
              </Gate>
            )
          ) : (
            <button type="button" onClick={() => onClose(contest?.id ?? null)}>
              Done
            </button>
          )}
        </div>
      </form>
      {leaving ? (
        <Dialog label="Leave without saving?" onClose={() => setLeaving(false)}>
          <h2 className="dialog-title">Leave without saving?</h2>
          <p className="notice">What you changed since the last save will be lost.</p>
          <div className="dialog-actions">
            <button type="button" className="quiet" onClick={() => setLeaving(false)}>
              Stay
            </button>
            <button type="button" className="danger" onClick={() => onClose(contest?.id ?? null)}>
              Leave
            </button>
          </div>
        </Dialog>
      ) : null}
    </div>
  );
}

type Setter = <K extends keyof Form>(key: K, value: Form[K]) => void;

/** A field with its label, its note, and its problem, tied together for a screen reader. */
function Field({ id, label, note, problem, children }: { id: string; label: string; note?: ReactNode; problem?: string | undefined; children: (described: { readonly id: string; readonly "aria-invalid": boolean; readonly "aria-describedby"?: string }) => ReactNode }) {
  const describedBy = [note === undefined ? null : `${id}-note`, problem === undefined ? null : `${id}-problem`].filter((x) => x !== null).join(" ");
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children({ id, "aria-invalid": problem !== undefined, ...(describedBy === "" ? {} : { "aria-describedby": describedBy }) })}
      {note === undefined ? null : (
        <p id={`${id}-note`} className="notice small">
          {note}
        </p>
      )}
      {problem === undefined ? null : (
        <p id={`${id}-problem`} className="field-error">
          {problem}
        </p>
      )}
    </div>
  );
}

function Basics({ form: f, set, problems: p, slugTouched, onSlug }: { form: Form; set: Setter; problems: Problems; slugTouched: boolean; onSlug: () => void }) {
  return (
    <>
      <Field id="ct-title" label="Title" problem={p["title"]}>
        {(a) => (
          <input
            {...a}
            value={f.title}
            maxLength={160}
            onChange={(e) => {
              set("title", e.target.value);
              if (!slugTouched) set("slug", slugOf(e.target.value));
            }}
          />
        )}
      </Field>
      <Field id="ct-slug" label="Link name" note={`The contest's address: /practice/<site>/contest/${f.slug === "" ? "…" : f.slug}`} problem={p["slug"]}>
        {(a) => (
          <input
            {...a}
            className="mono"
            value={f.slug}
            maxLength={80}
            onChange={(e) => {
              onSlug();
              set("slug", e.target.value.toLowerCase());
            }}
          />
        )}
      </Field>
      <Field id="ct-description" label="About the contest" note="Markdown, on the contest's page before it starts. No problem's content goes here." problem={p["description"]}>
        {(a) => <textarea {...a} value={f.description} maxLength={20_000} onChange={(e) => set("description", e.target.value)} />}
      </Field>
      <div className="grid">
        <Field id="ct-starts" label="Starts (IST)" problem={p["startsAt"]}>
          {(a) => <input {...a} type="datetime-local" value={f.startsAt} onChange={(e) => set("startsAt", e.target.value)} />}
        </Field>
        <Field id="ct-length" label="Length (minutes)" note={whole(f.length) > 0 ? lengthOf(whole(f.length)) : undefined} problem={p["length"]}>
          {(a) => <input {...a} inputMode="numeric" value={f.length} onChange={(e) => set("length", e.target.value)} />}
        </Field>
        <Field id="ct-lobby" label="Lobby opens (minutes before)" note="Consent, devices and identity happen in the lobby." problem={p["lobbyMinutes"]}>
          {(a) => <input {...a} inputMode="numeric" value={f.lobbyMinutes} onChange={(e) => set("lobbyMinutes", e.target.value)} />}
        </Field>
        <Field id="ct-late" label="Late entry (minutes after the start)" note="A first entry later than this is refused." problem={p["lateEntryMinutes"]}>
          {(a) => <input {...a} inputMode="numeric" value={f.lateEntryMinutes} onChange={(e) => set("lateEntryMinutes", e.target.value)} />}
        </Field>
      </div>
      <fieldset className="field">
        <legend>Who finds it</legend>
        <label className="inline">
          <input type="radio" name="ct-visibility" checked={f.visibility === "listed"} onChange={() => set("visibility", "listed")} /> Listed on the practice site
        </label>{" "}
        <label className="inline">
          <input type="radio" name="ct-visibility" checked={f.visibility === "unlisted"} onChange={() => set("visibility", "unlisted")} /> By its link only
        </label>
      </fieldset>
      <label className="inline ct-check">
        <input type="checkbox" checked={f.rated} onChange={(e) => set("rated", e.target.checked)} aria-describedby="ct-rated-note" /> Rated
      </label>
      <p id="ct-rated-note" className="notice small">
        A rated contest takes problems from the private pool only, and counts for contest ratings where the site has them on. Unrated: published problems are allowed (learners
        could have solved them already), and nobody&apos;s rating changes.
      </p>
    </>
  );
}

function Rules({ form: f, set, problems: p }: { form: Form; set: Setter; problems: Problems }) {
  return (
    <>
      <fieldset className="field">
        <legend>Scoring</legend>
        <label className="inline">
          <input type="radio" name="ct-scoring" checked={f.scoring === "icpc"} onChange={() => set("scoring", "icpc")} /> ICPC: problems solved, then time
        </label>{" "}
        <label className="inline">
          <input type="radio" name="ct-scoring" checked={f.scoring === "ioi"} onChange={() => set("scoring", "ioi")} /> IOI: points, by groups of tests or the share passed
        </label>
      </fieldset>
      <div className="grid">
        {f.scoring === "icpc" ? (
          <Field id="ct-penalty" label="Minutes for each wrong try" note="Added to the time of a solved problem; ties go to the earlier last solve." problem={p["penaltyMinutes"]}>
            {(a) => <input {...a} inputMode="numeric" value={f.penaltyMinutes} onChange={(e) => set("penaltyMinutes", e.target.value)} />}
          </Field>
        ) : (
          <Field id="ct-wrong-points" label="Points off for each wrong try" note="Up to the best submission; 0 for none." problem={p["wrongPenaltyPoints"]}>
            {(a) => <input {...a} inputMode="numeric" value={f.wrongPenaltyPoints} onChange={(e) => set("wrongPenaltyPoints", e.target.value)} />}
          </Field>
        )}
        <Field id="ct-freeze" label="Board freezes (minutes before the end)" note="0: never. Staff always see it unfrozen; each learner sees their own row." problem={p["freezeMinutes"]}>
          {(a) => <input {...a} inputMode="numeric" value={f.freezeMinutes} onChange={(e) => set("freezeMinutes", e.target.value)} />}
        </Field>
        <Field id="ct-submits" label="Submits per problem" problem={p["maxSubmitsPerProblem"]}>
          {(a) => <input {...a} inputMode="numeric" value={f.maxSubmitsPerProblem} onChange={(e) => set("maxSubmitsPerProblem", e.target.value)} />}
        </Field>
      </div>
      <Field id="ct-results" label="Learners see the final board">
        {(a) => (
          <select {...a} value={f.results} onChange={(e) => set("results", e.target.value as ResultsVisibility)}>
            <option value="after_review">Once staff publish it after review</option>
            <option value="after_end">Once the contest ends</option>
            <option value="live">As it happens</option>
          </select>
        )}
      </Field>
      <Field id="ct-feedback" label="A Submit tells the learner" note="Never a hidden test's input, output, time or memory." problem={p["feedback"]}>
        {(a) => (
          <select {...a} value={f.feedback} onChange={(e) => set("feedback", e.target.value as FeedbackMode)}>
            <option value="first_failure">The first failed test&apos;s number</option>
            <option value="samples_only">The samples only</option>
            <option value="all_verdicts" disabled={f.rated}>
              Every test&apos;s verdict letter{f.rated ? " (unrated contests only)" : ""}
            </option>
          </select>
        )}
      </Field>
      <fieldset className="field" aria-describedby={p["languages"] === undefined ? undefined : "ct-languages-problem"}>
        <legend>Languages</legend>
        <div className="ct-checks">
          {CONTEST_LANGUAGES.map((l) => (
            <label key={l} className="inline">
              <input
                type="checkbox"
                checked={f.languages.includes(l)}
                onChange={(e) => set("languages", e.target.checked ? [...f.languages, l] : f.languages.filter((x) => x !== l))}
              />{" "}
              {LANGUAGE_NAMES[l] ?? l}
            </label>
          ))}
        </div>
        {p["languages"] === undefined ? null : (
          <p id="ct-languages-problem" className="field-error">
            {p["languages"]}
          </p>
        )}
      </fieldset>
    </>
  );
}

const SECONDS = [null, 30, 60, 120, 300] as const;
/** Exits from full screen that submit: the server takes 2 to 20 (core `proctoringProblems`). */
const AUTO_SUBMIT_AT = [2, 3, 5, 10, 15, 20] as const;
/** Custom's starting points below Standard: the browser recorded and nothing asked of the candidate, or nothing at all. */
const RECORD_ONLY: ProctoringPolicy = {
  identity: false,
  snapshotEverySeconds: null,
  browserEvents: true,
  screenShare: false,
  audio: false,
  fullscreen: { enforce: false, autoSubmitAfter: null },
  clipboard: "record",
  blockKeys: false,
  devtools: false,
  faceCheck: false,
  screenSnapshotEverySeconds: null,
  singleDevice: false,
  thirdEye: null,
};
const NO_PROCTORING: ProctoringPolicy = { ...RECORD_ONLY, browserEvents: false };

/** Each check of a policy, as Required (asked of the candidate or enforced), Recorded (kept for a person), or Off. */
export function customSummary(p: ProctoringPolicy): readonly (readonly [string, "Required" | "Recorded" | "Off"])[] {
  const on = (v: boolean, as: "Required" | "Recorded") => (v ? as : "Off");
  return [
    ["Photo ID", on(p.identity, "Required")],
    ["Camera photos", on(p.snapshotEverySeconds !== null, "Recorded")],
    ["Face check", on(p.faceCheck === true, "Recorded")],
    ["Talking", on(p.audio === true, "Recorded")],
    ["Whole screen shared", on(p.screenShare === true, "Required")],
    ["Full screen", on(p.fullscreen?.enforce === true, "Required")],
    ["Tabs, copies and pastes", on(p.browserEvents, "Recorded")],
    ["Pastes from outside", p.clipboard === "block_outside" ? "Required" : "Off"],
    ["Keys refused", on(p.blockKeys === true, "Required")],
    ["Developer tools", on(p.devtools === true, "Recorded")],
    ["One device", on(p.singleDevice === true, "Required")],
    ["Phone camera", on((p.thirdEye ?? null) !== null, "Recorded")],
    ["Submit at tab switches", on((p.tabSwitchAutoSubmitAfter ?? null) !== null, "Required")],
    ["Start PIN", on(p.startPin === true, "Required")],
    ["Shuffled questions", on(p.shuffle === true, "Required")],
  ];
}
const every = (s: number | null) => (s === null ? "None" : s < 60 ? `Every ${s} seconds` : `Every ${s / 60} minute${s === 60 ? "" : "s"}`);

/** What a classroom contest needs besides its checks, said once where it is chosen. */
function ClassroomHelp() {
  return (
    <section className="ct-auto" aria-label="Classroom">
      <h3>A classroom, without cameras</h3>
      <ul>
        <li>Add the room&apos;s network below, so it is taken from the room only.</li>
        <li>Show the start PIN from the contest&apos;s Live page on the room&apos;s screen; entering asks for it.</li>
        <li>One device a student; leaving full screen or switching tabs three times submits, and the Live page shows each student&apos;s flags.</li>
      </ul>
    </section>
  );
}

/** Adds the address this console is using (the room's network, when the invigilator is in it) to the lab networks. */
function RoomNetwork({ client, examId, value, onAdd }: { client: ConsoleClient; examId: string; value: string; onAdd: (v: string) => void }) {
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  return (
    <div className="row">
      <button
        type="button"
        className="secondary"
        disabled={busy}
        onClick={() => {
          setBusy(true);
          setError(null);
          client
            .lab(examId)
            .then((lab) => {
              const have = value.split("\n").map((l) => l.trim()).filter((l) => l !== "");
              if (!have.includes(lab.yourAddress)) onAdd([...have, lab.yourAddress].join("\n"));
            })
            .catch((e: unknown) => setError(failureText(e)))
            .finally(() => setBusy(false));
        }}
      >
        Add this room&apos;s network
      </button>
      {error === null ? null : <p className="error">{error}</p>}
    </div>
  );
}

function Proctoring({
  form: f,
  set,
  problems: p,
  rules,
  minReviewers,
  client,
  examId,
  contestId,
  api,
}: {
  form: Form;
  set: Setter;
  problems: Problems;
  rules: ContestRules;
  minReviewers: number | undefined;
  client: ConsoleClient;
  examId: string | null;
  contestId: string | null;
  api: ContestApi;
}) {
  const policy = f.proctoring;
  // The contest's MCQs (the Problems step's list, the same query): the shuffle line shows only when there are some.
  const mcqList = useQuery({ queryKey: ["contest-mcqs", contestId] as const, queryFn: () => api.mcqs(contestId!), enabled: contestId !== null });
  const hasMcqs = (mcqList.data?.mcqs.length ?? 0) > 0;
  const preset = rules.presetOf(policy);
  // Custom is chosen, not only fallen into: once chosen it stays, even when the checks happen to match a level.
  const [chosen, setChosen] = useState(preset === "custom");
  const custom = chosen || preset === "custom";
  const put = (next: Partial<ProctoringPolicy>) => set("proctoring", { ...policy, ...next });
  const check = (id: string, label: string, value: boolean, onChange: (v: boolean) => void, note?: string, disabled = false) => (
    <div className="ct-toggle">
      <label className="inline" htmlFor={id}>
        <input id={id} type="checkbox" checked={value} disabled={disabled} onChange={(e) => onChange(e.target.checked)} /> {label}
      </label>
      {note === undefined ? null : <p className="notice small">{note}</p>}
      {p[id.replace("ct-p-", "")] === undefined ? null : <p className="field-error">{p[id.replace("ct-p-", "")]}</p>}
    </div>
  );
  const auto = automatic(policy, { mcq: hasMcqs });
  // The organisation's number of reviewers, once the draft is saved: before, the record line says "reviewers", true either way.
  const told = noticeLines(policy, { mediaKeepDays: whole(f.mediaKeepDays) || 90, ...(minReviewers === undefined ? {} : { minReviewers }) });
  return (
    <>
      <fieldset className="field">
        <legend>Level</legend>
        <div className="ct-presets" role="radiogroup" aria-label="Level">
          {(["classroom", "standard", "strict", "maximum"] as const).map((name) => {
            const off = name === "maximum" && !THIRD_EYE_READY;
            const on = !custom && preset === name;
            return (
              <label key={name} className={`ct-preset${on ? " on" : ""}${off ? " off" : ""}`}>
                <input
                  type="radio"
                  name="ct-preset"
                  checked={on}
                  disabled={off}
                  onChange={() => {
                    setChosen(false);
                    set("proctoring", rules.presets[name]);
                  }}
                />
                <strong>
                  {PRESET_WORDS[name]}
                  {off ? <span className="pill">Soon</span> : null}
                </strong>
                <span className="notice small">{PRESET_LINES[name]}</span>
              </label>
            );
          })}
          <label className={`ct-preset${custom ? " on" : ""}`}>
            <input type="radio" name="ct-preset" checked={custom} onChange={() => setChosen(true)} />
            <strong>Custom</strong>
            <span className="notice small">Choose each check yourself: camera, screen, browser and phone, one by one.</span>
          </label>
        </div>
        {custom ? (
          <div className="ct-custom" role="group" aria-label="Start custom from">
            <p className="notice small">Custom: changed from a level, field by field.</p>
            <p className="notice small">Start from a level&apos;s checks or from none, then turn each one on or off below.</p>
            <div className="row">
              {(["classroom", "standard", "strict"] as const).map((name) => (
                <button key={name} type="button" className="secondary" onClick={() => set("proctoring", rules.presets[name])}>
                  {PRESET_WORDS[name]}&apos;s checks
                </button>
              ))}
              <button type="button" className="secondary" onClick={() => set("proctoring", RECORD_ONLY)}>
                Only record the browser
              </button>
              <button type="button" className="secondary" onClick={() => set("proctoring", NO_PROCTORING)}>
                No checks
              </button>
            </div>
            <ul className="ct-custom-sum" aria-label="Checks chosen">
              {customSummary(policy).map(([what, state]) => (
                <li key={what}>
                  {what}: <span className={`pill${state === "Off" ? "" : state === "Required" ? " attention" : " ok"}`}>{state}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </fieldset>
      {preset === "classroom" && !custom ? <ClassroomHelp /> : null}
      <details className="ct-checks" open={custom}>
        <summary>{custom ? "Each check" : "See or change each check"}</summary>
      <div className="ct-toggle-groups">
        <fieldset>
          <legend>Camera</legend>
          {check("ct-p-identity", "Photo and photo ID before the start", policy.identity, (v) => put({ identity: v }))}
          <div className="ct-toggle">
            <label htmlFor="ct-p-snapshot">Camera photos</label>
            <select id="ct-p-snapshot" value={String(policy.snapshotEverySeconds)} onChange={(e) => put({ snapshotEverySeconds: e.target.value === "null" ? null : Number(e.target.value) })}>
              {SECONDS.map((s) => (
                <option key={String(s)} value={String(s)}>
                  {every(s)}
                </option>
              ))}
            </select>
          </div>
          {check("ct-p-faceCheck", "Check the face on the device", policy.faceCheck === true, (v) => put({ faceCheck: v }), "No face, more than one, or turned away: a photo for the reviewer.")}
          {check("ct-p-audio", "Listen for talking (loudness only)", policy.audio === true, (v) => put({ audio: v }))}
        </fieldset>
        <fieldset>
          <legend>Screen</legend>
          {check("ct-p-screenShare", "Share the whole screen", policy.screenShare === true, (v) => put({ screenShare: v }))}
          <div className="ct-toggle">
            <label htmlFor="ct-p-screenSnapshot">Pictures of the screen</label>
            <select
              id="ct-p-screenSnapshot"
              value={String(policy.screenSnapshotEverySeconds ?? null)}
              onChange={(e) => put({ screenSnapshotEverySeconds: e.target.value === "null" ? null : Number(e.target.value) })}
              aria-invalid={p["screenSnapshotEverySeconds"] !== undefined}
            >
              {SECONDS.map((s) => (
                <option key={String(s)} value={String(s)}>
                  {every(s)}
                </option>
              ))}
            </select>
            {p["screenSnapshotEverySeconds"] === undefined ? null : <p className="field-error">{p["screenSnapshotEverySeconds"]}</p>}
          </div>
          <div className="ct-toggle">
            <label htmlFor="ct-p-singleScreen">A second screen</label>
            <select
              id="ct-p-singleScreen"
              value={policy.singleScreen ?? "none"}
              onChange={(e) => {
                const { singleScreen: _, ...rest } = policy;
                set("proctoring", e.target.value === "none" ? rest : { ...rest, singleScreen: e.target.value as "flag" | "require" });
              }}
            >
              <option value="none">Not looked for</option>
              <option value="flag">Recorded</option>
              <option value="require">Keeps the contest from starting</option>
            </select>
            {p["singleScreen"] === undefined ? null : <p className="field-error">{p["singleScreen"]}</p>}
          </div>
        </fieldset>
        <fieldset>
          <legend>Browser</legend>
          {check("ct-p-fullscreen", "Ask for full screen", policy.fullscreen?.enforce === true, (v) => put({ fullscreen: { enforce: v, autoSubmitAfter: v ? (policy.fullscreen?.autoSubmitAfter ?? null) : null } }))}
          <div className="ct-toggle">
            <label htmlFor="ct-p-autoSubmit">Submit at exits from full screen</label>
            <select
              id="ct-p-autoSubmit"
              value={String(policy.fullscreen?.autoSubmitAfter ?? null)}
              disabled={policy.fullscreen?.enforce !== true}
              onChange={(e) => put({ fullscreen: { enforce: true, autoSubmitAfter: e.target.value === "null" ? null : Number(e.target.value) } })}
            >
              <option value="null">Never</option>
              {AUTO_SUBMIT_AT.map((n) => (
                <option key={n} value={String(n)}>
                  At {n} exits
                </option>
              ))}
            </select>
          </div>
          {check("ct-p-browserEvents", "Record tabs, copies and pastes", policy.browserEvents, (v) => put({ browserEvents: v }))}
          <div className="ct-toggle">
            <label htmlFor="ct-p-clipboard">Pastes</label>
            <select id="ct-p-clipboard" value={policy.clipboard ?? "record"} onChange={(e) => put({ clipboard: e.target.value as "record" | "block_outside" })}>
              <option value="record">Recorded (a large one flagged)</option>
              <option value="block_outside">From outside the page refused</option>
            </select>
          </div>
          {check("ct-p-blockKeys", "Refuse right-click, print and developer-tools keys", policy.blockKeys === true, (v) => put({ blockKeys: v }))}
          {check("ct-p-devtools", "Record developer tools opened", policy.devtools === true, (v) => put({ devtools: v }))}
          {check("ct-p-singleDevice", "One device at a time", policy.singleDevice === true, (v) => put({ singleDevice: v }))}
          <div className="ct-toggle">
            <label htmlFor="ct-p-tabSwitch">Submit at tab or window switches</label>
            <select
              id="ct-p-tabSwitch"
              value={String(policy.tabSwitchAutoSubmitAfter ?? null)}
              disabled={!policy.browserEvents}
              aria-invalid={p["tabSwitchAutoSubmitAfter"] !== undefined}
              onChange={(e) => put({ tabSwitchAutoSubmitAfter: e.target.value === "null" ? null : Number(e.target.value) })}
            >
              <option value="null">Never</option>
              {AUTO_SUBMIT_AT.map((n) => (
                <option key={n} value={String(n)}>
                  At {n} switches
                </option>
              ))}
            </select>
            {p["tabSwitchAutoSubmitAfter"] === undefined ? null : <p className="field-error">{p["tabSwitchAutoSubmitAfter"]}</p>}
          </div>
        </fieldset>
        <fieldset>
          <legend>Room</legend>
          {check("ct-p-startPin", "Start PIN from the invigilator's screen", policy.startPin === true, (v) => put({ startPin: v }), "Only those in the room can read it: entering asks for it.")}
          {check("ct-p-shuffle", "Shuffle the multiple-choice questions for each candidate", policy.shuffle === true, (v) => put({ shuffle: v }), "Neighbours see them in different orders. Only multiple-choice questions are reordered, not code problems; each question's options follow that question's own \"Shuffle the options for each candidate\" setting.")}
        </fieldset>
        <fieldset>
          <legend>Phone</legend>
          {check(
            "ct-p-thirdEye",
            "A phone on the desk as a second camera",
            (policy.thirdEye ?? null) !== null,
            (v) => put({ thirdEye: v ? { everySeconds: 30 } : null }),
            THIRD_EYE_READY ? "A photo every 30 seconds and four of the room." : "Soon: the phone camera is not ready yet.",
            !THIRD_EYE_READY,
          )}
        </fieldset>
      </div>
      </details>
      <section className="ct-auto" aria-label="What happens by itself">
        <h3>What happens by itself</h3>
        {auto.length === 0 ? (
          <p className="notice">Nothing: every signal waits for a person.</p>
        ) : (
          <ul>
            {auto.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        )}
        <p className="notice small">Everything else proctoring records is for a person to look at; it decides nothing.</p>
      </section>
      <section className="ct-notice" aria-label="What the candidate is told">
        <h3>What the candidate is told</h3>
        <p className="notice small">
          The lines this contest adds to your organisation&apos;s privacy notice, as the candidate reads and agrees to them in the lobby (there in English and Hindi), before your
          organisation&apos;s own.
        </p>
        {told.automatic.length === 0 ? null : (
          <>
            <h4>{AUTOMATIC_HEADING}</h4>
            <ul aria-label="Automatic, as the candidate reads it">
              {told.automatic.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </>
        )}
        <h4>What is collected</h4>
        <ul aria-label="What is collected, as the candidate reads it">
          {[...told.lines, ...checkNoticeLines(f.checks)].map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </section>
      <Field
        id="ct-lab"
        label="Lab networks"
        note="Addresses or ranges (CIDR), one a line: candidates may take it only from these. Empty: anywhere. Include your own, or you cannot check it from here."
        problem={p["labNetworks"]}
      >
        {(a) => <textarea {...a} className="mono" value={f.labNetworks} onChange={(e) => set("labNetworks", e.target.value)} placeholder={"203.0.113.0/24"} />}
      </Field>
      {examId === null ? null : <RoomNetwork client={client} examId={examId} value={f.labNetworks} onAdd={(v) => set("labNetworks", v)} />}
      <label className="inline ct-check">
        <input type="checkbox" checked={f.startTogether} onChange={(e) => set("startTogether", e.target.checked)} /> Everyone starts together, when an invigilator starts the sitting
      </label>
    </>
  );
}

function Eligibility({ client, form: f, set, problems: p }: { client: ConsoleClient; form: Form; set: Setter; problems: Problems }) {
  const classes = useQuery({ queryKey: ["classes"], queryFn: () => client.classes(), enabled: f.eligibility === "class" });
  return (
    <>
      <fieldset className="field">
        <legend>Who may take it</legend>
        {(
          [
            ["open", "Anyone signed in to the practice site, with a confirmed address"],
            ["domains", "Addresses at some domains"],
            ["list", "A list of addresses"],
            ["class", "A class's members"],
          ] as const
        ).map(([kind, label]) => (
          <label key={kind} className="inline ct-radio-line">
            <input type="radio" name="ct-eligibility" checked={f.eligibility === kind} onChange={() => set("eligibility", kind)} /> {label}
          </label>
        ))}
        <p className="notice small">A learner is told only whether they may; the list stays with you.</p>
      </fieldset>
      {f.eligibility === "domains" ? (
        <Field id="ct-domains" label="Domains" note="One a line, such as college.edu.in: an address there exactly, not its subdomains." problem={p["domains"]}>
          {(a) => <textarea {...a} value={f.domains} onChange={(e) => set("domains", e.target.value)} />}
        </Field>
      ) : null}
      {f.eligibility === "list" ? (
        <Field
          id="ct-emails"
          label="Addresses"
          note={`One a line, or pasted from a spreadsheet's column. ${plural(lines(f.emails).length, "address", "addresses")}. Only these may take it and see it: when it is scheduled each is emailed an invitation (one added later gets its own), and sees it in Learn's contests once signed in with that address, even if the email never arrives. Listed or unlisted, nobody else sees it.`}
          problem={p["emails"]}
        >
          {(a) => <textarea {...a} value={f.emails} onChange={(e) => set("emails", e.target.value)} />}
        </Field>
      ) : null}
      {f.eligibility === "class" ? (
        <Field id="ct-class" label="Class" problem={p["classId"]}>
          {(a) =>
            classes.data === undefined ? (
              <input {...a} value={f.classId} onChange={(e) => set("classId", e.target.value)} placeholder={classes.isPending ? "Loading classes…" : "The class's id"} />
            ) : (
              <select {...a} value={f.classId} onChange={(e) => set("classId", e.target.value)}>
                <option value="">Choose…</option>
                {classes.data.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} · {c.cohort.name}
                  </option>
                ))}
              </select>
            )
          }
        </Field>
      ) : null}
      <div className="grid">
        <Field id="ct-reg-opens" label="Registration opens (IST)" note="Empty: when it is scheduled." problem={p["registrationOpensAt"]}>
          {(a) => <input {...a} type="datetime-local" value={f.registrationOpensAt} onChange={(e) => set("registrationOpensAt", e.target.value)} />}
        </Field>
        <Field id="ct-reg-closes" label="Registration closes (IST)" note="Empty: when the lobby opens." problem={p["registrationClosesAt"]}>
          {(a) => <input {...a} type="datetime-local" value={f.registrationClosesAt} onChange={(e) => set("registrationClosesAt", e.target.value)} />}
        </Field>
        <Field id="ct-capacity" label="Capacity" note="Empty: no limit." problem={p["capacity"]}>
          {(a) => <input {...a} inputMode="numeric" value={f.capacity} onChange={(e) => set("capacity", e.target.value)} />}
        </Field>
      </div>
      <label className="inline ct-check">
        <input type="checkbox" checked={f.adultsOnly} onChange={(e) => set("adultsOnly", e.target.checked)} aria-describedby="ct-adults-note" /> 18 and over only
      </label>
      <p id="ct-adults-note" className="notice small">
        Off: a learner under 18 takes it once a parent or guardian agrees, by a one-time link sent to their email.
      </p>
      <div className="grid">
        <Field id="ct-identity-top" label="Identities reviewed before results" note="From the top of the board; anyone with a high case is reviewed too." problem={p["identityReviewTop"]}>
          {(a) => <input {...a} inputMode="numeric" value={f.identityReviewTop} onChange={(e) => set("identityReviewTop", e.target.value)} />}
        </Field>
        <Field id="ct-appeal-days" label="Days to appeal" note="From when the learner is told." problem={p["appealDays"]}>
          {(a) => <input {...a} inputMode="numeric" value={f.appealDays} onChange={(e) => set("appealDays", e.target.value)} />}
        </Field>
        <Field id="ct-media-days" label="Photos kept (days after results)" problem={p["mediaKeepDays"]}>
          {(a) => <input {...a} inputMode="numeric" value={f.mediaKeepDays} onChange={(e) => set("mediaKeepDays", e.target.value)} />}
        </Field>
      </div>
    </>
  );
}

function Review({ form: f, contest, rules, dirty, onStep }: { form: Form; contest: Contest | null; rules: ContestRules; dirty: boolean; onStep: (s: Step) => void }) {
  const bad = (["basics", "rules"] as const).filter((s) => Object.keys(stepProblems(f, s, rules)).length > 0);
  const policy = f.proctoring;
  const rows: readonly (readonly [string, ReactNode, Step])[] = [
    ["Contest", `${f.title || "—"} · ${f.rated ? "Rated" : "Unrated"} · ${f.visibility === "listed" ? "Listed" : "By link only"}`, "basics"],
    ["When", f.startsAt === "" ? "—" : `${ist(fromIstInput(f.startsAt))} IST · ${lengthOf(whole(f.length) || 0)} · lobby ${f.lobbyMinutes} min before`, "basics"],
    ["Problems", contest === null ? "Saved with the draft" : `${plural(contest.problems.length, "problem")}${contest.problems.some((x) => x.testCount === 0) ? ", some without tests" : ""}`, "problems"],
    ["Scoring", `${f.scoring.toUpperCase()} · ${f.maxSubmitsPerProblem} submits a problem · ${f.languages.map((l) => LANGUAGE_NAMES[l] ?? l).join(", ")}`, "rules"],
    ["Proctoring", `${PRESET_WORDS[rules.presetOf(policy)]}: ${PRESET_LINES[rules.presetOf(policy)]}`, "rules"],
    ...(Object.values(f.checks).some(Boolean) ? [["Own checks", [f.checks.order && "own order", f.checks.watermark && "page code", f.checks.hiddenNumbers && "different hidden tests", f.checks.codeQuestions && "questions on their code"].filter(Boolean).join(", "), "rules"] as const] : []),
    ["Who", `${whoOf(f)}${f.adultsOnly ? " · 18+" : ""}`, "basics"],
  ];
  return (
    <>
      {bad.length === 0 ? null : (
        <Banner tone="warning" title="Some steps need a fix">
          {bad.map((s) => STEPS.find((x) => x.id === s)!.label).join(", ")}.
        </Banner>
      )}
      <dl className="ct-settings ct-review-list">
        {rows.map(([k, v, s]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>
              {v}{" "}
              <button type="button" className="crumb" onClick={() => onStep(s)} aria-label={`Change ${k.toLowerCase()}`}>
                Change
              </button>
            </dd>
          </div>
        ))}
      </dl>
      <h3>What scheduling needs</h3>
      {contest === null ? <p className="notice">Save the draft to see what the server asks for.</p> : <Checklist items={contest.checklist} />}
      {dirty ? <p className="notice small">Your changes are saved first.</p> : null}
      <p className="notice small">
        Scheduling opens registration and fixes the exam&apos;s window. The organisation&apos;s privacy notice must exist, and a rated contest needs enough people to decide its cases.
      </p>
    </>
  );
}

// --- problems (§2.2 step 2) ---------------------------------------------------------------------------------------------

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function ProblemsStep({
  api,
  client,
  contest,
  can,
  rules,
  rated,
  readOnly,
  onChange,
}: {
  api: ContestApi;
  client: ConsoleClient;
  contest: Contest | null;
  can: ContestCan;
  rules: ContestRules;
  rated: boolean;
  readOnly: boolean;
  onChange: (c: Contest) => void;
}) {
  if (contest === null)
    return (
      <Banner tone="info" title="Save the basics first">
        Problems are added to a saved draft.
      </Banner>
    );
  return (
    <>
      <p className="notice">
        Problems come from the private pool: practice problems not shown to learners and in no practice contest. Each is copied in with its tests and a new random id, so nothing about it can
        be guessed before the start. Write a new one under Practice → Problems and keep it unpublished.
      </p>
      {contest.problems.length === 0 ? <p className="notice">No problems yet.</p> : null}
      <ul className="ct-problems">
        {contest.problems.map((p) => (
          <ProblemRow key={p.letter} api={api} contest={contest} problem={p} can={can} rules={rules} readOnly={readOnly} onChange={onChange} />
        ))}
      </ul>
      {readOnly || !can.readContent ? null : <Pool api={api} client={client} contest={contest} unsavedRated={rated} onChange={onChange} />}
    </>
  );
}

function ProblemRow({
  api,
  contest,
  problem: p,
  can,
  rules,
  readOnly,
  onChange,
}: {
  api: ContestApi;
  contest: Contest;
  problem: StaffProblem;
  can: ContestCan;
  rules: ContestRules;
  readOnly: boolean;
  onChange: (c: Contest) => void;
}) {
  const toast = useToast();
  const [points, setPoints] = useState(String(p.points));
  const [groups, setGroups] = useState<readonly ContestGroup[]>(p.groups);
  const [checking, setChecking] = useState(false);
  const [removing, setRemoving] = useState(false);
  const n = whole(points);
  const groupIssues = useMemo(() => (contest.scoring === "ioi" ? rules.groupProblems(groups, p.testCount, n) : []), [contest.scoring, groups, p.testCount, n, rules]);
  const changed = n !== p.points || !same(groups, p.groups);
  const save = useMutation({
    mutationFn: () => api.setProblem(contest.id, p.letter, { points: n, ...(contest.scoring === "ioi" ? { groups } : {}) }),
    onSuccess: (next) => {
      onChange(next);
      toast(`Problem ${p.letter} saved`, "success");
    },
  });
  const remove = useMutation({
    mutationFn: async () => {
      await api.removeProblem(contest.id, p.letter);
      return api.get(contest.id);
    },
    onSuccess: (next) => {
      setRemoving(false);
      onChange(next);
    },
  });
  return (
    <li className="ct-problem">
      <div className="bar">
        <span className="ct-letter" aria-hidden="true">
          {p.letter}
        </span>
        <strong>
          <span className="visually-hidden">Problem {p.letter}: </span>
          {p.title}
        </strong>
        <span className="notice small">
          {plural(p.testCount, "test")}
          {p.hinglish ? " · Hinglish" : ""}
        </span>
        {p.checkedAt === null ? null : <span className="pill ok">Reference passed {ist(p.checkedAt, "date")}</span>}
        <span className="spacer" />
        {can.readContent ? (
          <button type="button" className="ghost" onClick={() => setChecking(!checking)} aria-expanded={checking}>
            Try a solution (optional)
          </button>
        ) : null}
        {readOnly ? null : (
          <button type="button" className="quiet" onClick={() => setRemoving(true)} aria-label={`Remove problem ${p.letter}`}>
            Remove
          </button>
        )}
      </div>
      <div className="row">
        <label className="inline" htmlFor={`ct-points-${p.letter}`}>
          Points
        </label>
        <input id={`ct-points-${p.letter}`} className="ct-num" inputMode="numeric" value={points} disabled={readOnly} onChange={(e) => setPoints(e.target.value)} aria-invalid={!(n >= 1 && n <= 10_000)} />
        {contest.scoring === "ioi" ? <Groups groups={groups} tests={p.testCount} readOnly={readOnly} onChange={setGroups} /> : null}
        {readOnly || !changed ? null : (
          <button type="button" className="secondary" disabled={save.isPending || !(n >= 1 && n <= 10_000) || groupIssues.length > 0} onClick={() => save.mutate()}>
            Save {p.letter}
          </button>
        )}
      </div>
      {groupIssues.length === 0 ? null : (
        <ul className="field-error">
          {groupIssues.map((g) => (
            <li key={g.path + g.message}>{g.message}</li>
          ))}
        </ul>
      )}
      {save.error === null ? null : <p className="error">{failureText(save.error)}</p>}
      {checking ? <CheckPanel api={api} contest={contest} letter={p.letter} /> : null}
      {removing ? (
        <Dialog label={`Remove problem ${p.letter}`} onClose={() => setRemoving(false)}>
          <h2 className="dialog-title">Remove problem {p.letter}?</h2>
          <p className="notice">Its copy leaves this contest; the practice problem it came from stays as it is.</p>
          {remove.error === null ? null : <p className="error">{failureText(remove.error)}</p>}
          <div className="dialog-actions">
            <button type="button" className="quiet" onClick={() => setRemoving(false)}>
              Keep it
            </button>
            <button type="button" className="danger" disabled={remove.isPending} onClick={() => remove.mutate()}>
              Remove
            </button>
          </div>
        </Dialog>
      ) : null}
    </li>
  );
}

function Groups({ groups, tests, readOnly, onChange }: { groups: readonly ContestGroup[]; tests: number; readOnly: boolean; onChange: (g: readonly ContestGroup[]) => void }) {
  const put = (i: number, patch: Partial<ContestGroup>) => onChange(groups.map((g, j) => (j === i ? { ...g, ...patch } : g)));
  return (
    <fieldset className="ct-groups">
      <legend>Groups (all tests in a group pass, or no points)</legend>
      {groups.length === 0 ? <p className="notice small">None: points by the share of tests passed.</p> : null}
      {groups.map((g, i) => (
        <div key={i} className="row">
          <input aria-label={`Group ${i + 1} name`} value={g.label} disabled={readOnly} onChange={(e) => put(i, { label: e.target.value })} />
          <input aria-label={`Group ${i + 1} points`} className="ct-num" inputMode="numeric" value={String(g.points)} disabled={readOnly} onChange={(e) => put(i, { points: whole(e.target.value) || 0 })} />
          <input aria-label={`Group ${i + 1} from test`} className="ct-num" inputMode="numeric" value={String(g.from)} disabled={readOnly} onChange={(e) => put(i, { from: whole(e.target.value) || 0 })} />
          <input aria-label={`Group ${i + 1} to test`} className="ct-num" inputMode="numeric" value={String(g.to)} disabled={readOnly} onChange={(e) => put(i, { to: whole(e.target.value) || 0 })} />
          {readOnly ? null : (
            <button type="button" className="quiet" onClick={() => onChange(groups.filter((_, j) => j !== i))} aria-label={`Remove group ${i + 1}`}>
              Remove
            </button>
          )}
        </div>
      ))}
      {readOnly ? null : (
        <button
          type="button"
          className="quiet"
          onClick={() => {
            const from = (groups.at(-1)?.to ?? 0) + 1;
            onChange([...groups, { label: `Subtask ${groups.length + 1}`, points: 0, from, to: Math.max(from, tests) }]);
          }}
        >
          Add a group
        </button>
      )}
    </fieldset>
  );
}

/** Optional: a solution run on every test in the judge, to see the tests behave. Scheduling never asks for it. */
function CheckPanel({ api, contest, letter }: { api: ContestApi; contest: Contest; letter: string }) {
  const queryClient = useQueryClient();
  const [language, setLanguage] = useState(contest.languages[0] ?? "cpp");
  const [source, setSource] = useState("");
  const run = useMutation({
    mutationFn: () => api.checkProblem(contest.id, letter, language, source),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["contest", contest.id] });
    },
  });
  const r: ProblemCheck | undefined = run.data;
  return (
    <div className="ct-check-panel">
      <p className="notice small">Optional. The problem&apos;s tests are enough to schedule; run a solution here only if you want to see them pass.</p>
      <div className="grid">
        <div className="field">
          <label htmlFor={`ct-check-lang-${letter}`}>Language</label>
          <select id={`ct-check-lang-${letter}`} value={language} onChange={(e) => setLanguage(e.target.value)}>
            {contest.languages.map((l) => (
              <option key={l} value={l}>
                {LANGUAGE_NAMES[l] ?? l}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor={`ct-check-src-${letter}`}>Solution</label>
        <textarea id={`ct-check-src-${letter}`} className="mono" value={source} onChange={(e) => setSource(e.target.value)} />
      </div>
      <button type="button" className="secondary" disabled={run.isPending || source.trim() === ""} onClick={() => run.mutate()}>
        {run.isPending ? "Running every test…" : "Run on every test"}
      </button>
      {run.error === null ? null : <p className="error">{failureText(run.error)}</p>}
      {r === undefined ? null : !r.compiled ? (
        <Banner tone="danger" title="Did not compile">
          <pre className="code">{r.compileOutput ?? ""}</pre>
        </Banner>
      ) : (
        <>
          <p className={r.passed === r.total ? "notice" : "error"}>
            {r.passed} of {r.total} passed{r.checkedAt === null ? "" : ": checked"}.
          </p>
          <ol className="ct-cases">
            {r.cases.map((c) => (
              <li key={c.number} className={c.status === "passed" ? "ok" : "bad"}>
                <span className="mono">{c.number}</span> {c.status.replace("_", " ")} <span className="notice small">{c.timeMs === null ? "" : `${c.timeMs} ms`}</span>
              </li>
            ))}
          </ol>
        </>
      )}
    </div>
  );
}

const POOL_PAGE = 50;
const LEVEL_WORDS: Readonly<Record<Difficulty, string>> = { easy: "Easy", medium: "Medium", hard: "Hard" };
const LANGUAGE_WORDS: Readonly<Record<string, string>> = { cpp: "C++", c: "C", java: "Java", python: "Python", javascript: "JavaScript", typescript: "TypeScript", go: "Go", rust: "Rust", sql: "SQL", csharp: "C#", kotlin: "Kotlin" };

/** A coding question's facts, for the picker: languages, how many tests, its limits. */
export function poolFacts(p: PracticeProblem): { languages: readonly string[]; tests: number; timeMs: number | null; memoryMb: number | null } | null {
  const q = p.question as Question | undefined;
  if (q === undefined || q.kind !== "code") return null;
  const tests = q.tests?.length ?? q.storedTests?.count ?? 0;
  return { languages: q.languages ?? [q.language], tests, timeMs: q.limits?.timeMs ?? null, memoryMb: q.limits?.memoryMb ?? null };
}

/**
 * The practice bank's coding problems, with what may go into this contest marked (§1.1): published or contest problems
 * only when unrated. Rated is the saved contest's, as the server checks it. Every coding problem can be found: by title,
 * slug or tag, by level and by tag, a page at a time. A row is the whole click target, and a row that cannot be added
 * says why.
 */
function Pool({ api, client, contest, unsavedRated, onChange }: { api: ContestApi; client: ConsoleClient; contest: Contest; unsavedRated: boolean; onChange: (c: Contest) => void }) {
  const toast = useToast();
  const rated = contest.rated;
  const problems = useQuery({ queryKey: ["practice", "problems"], queryFn: () => client.practiceProblems() });
  const contests = useQuery({ queryKey: ["practice", "contests"], queryFn: () => client.practiceContests() });
  const [find, setFind] = useState("");
  const [level, setLevel] = useState<Difficulty | "">("");
  const [tag, setTag] = useState("");
  const [show, setShow] = useState<"all" | "private">("all");
  const [pages, setPages] = useState(1);
  const [picked, setPicked] = useState<readonly string[]>([]);
  const add = useMutation({
    mutationFn: () => {
      const free = LETTERS.filter((l) => !contest.problems.some((p) => p.letter === l));
      return api.addProblems(
        contest.id,
        picked.map((problemId, i) => ({ problemId, letter: free[i]!, points: 100 })),
      );
    },
    onSuccess: (next) => {
      toast(`${plural(picked.length, "problem")} added`, "success");
      setPicked([]);
      onChange(next);
    },
  });
  const coding = useMemo(() => (problems.data ?? []).filter((p) => poolFacts(p) !== null), [problems.data]);
  const tags = useMemo(() => [...new Set(coding.flatMap((p) => p.tags))].sort((a, b) => a.localeCompare(b)), [coding]);
  if (problems.isPending || contests.isPending) return <SkeletonRows rows={3} columns={3} label="Loading the practice problems…" />;
  if (problems.error !== null)
    return (
      <Banner tone="danger" title="Could not load the practice problems.">
        {failureText(problems.error)}
      </Banner>
    );
  const inContest = new Set((contests.data ?? []).flatMap((c) => c.problemIds));
  const already = new Set(contest.problems.map((p) => p.sourceProblemId).filter((x): x is string => x !== null));
  const room = 26 - contest.problems.length;
  const words = find.trim().toLowerCase();
  const matching = coding.filter(
    (p) =>
      !already.has(p.id) &&
      (level === "" || p.difficulty === level) &&
      (tag === "" || p.tags.includes(tag)) &&
      (show === "all" || !(p.published || inContest.has(p.id))) &&
      (words === "" || p.title.toLowerCase().includes(words) || p.slug.toLowerCase().includes(words) || p.tags.some((t) => t.toLowerCase().includes(words))),
  );
  const shown = matching.slice(0, pages * POOL_PAGE);
  const toggle = (id: string, on: boolean) => setPicked(on ? [...picked, id] : picked.filter((x) => x !== id));
  return (
    <section className="ct-pool" aria-label="Add problems">
      <h3>Add problems</h3>
      <p className="notice">
        {plural(coding.length, "coding problem")} in the practice bank. {rated ? "This contest is rated: only private problems can go in, since learners could have solved a published one already." : "This contest is unrated: any coding problem can go in."}
      </p>
      {unsavedRated !== rated ? (
        <Banner tone="warning" title="Rated is changed but not saved">
          Save the draft first. Problems are checked against the saved setting: {rated ? "rated" : "unrated"}.
        </Banner>
      ) : null}
      <div className="filter-toolbar" role="group" aria-label="Filter problems">
        <label className="search">
          <Search aria-hidden="true" />
          <input
            id="ct-pool-find"
            type="search"
            aria-label="Find"
            value={find}
            onChange={(e) => {
              setFind(e.target.value);
              setPages(1);
            }}
            placeholder="Title, slug or tag"
          />
        </label>
        <select
          aria-label="Tag"
          value={tag}
          onChange={(e) => {
            setTag(e.target.value);
            setPages(1);
          }}
        >
          <option value="">Any tag</option>
          {tags.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <select
          aria-label="Which problems"
          value={show}
          onChange={(e) => {
            setShow(e.target.value as "all" | "private");
            setPages(1);
          }}
        >
          <option value="all">Published and private</option>
          <option value="private">Private pool only</option>
        </select>
      </div>
      <div className="row" role="radiogroup" aria-label="Level">
        {(["", "easy", "medium", "hard"] as const).map((d) => (
          <label key={d} className={`ct-level-chip${level === d ? " on" : ""}`}>
            <input
              type="radio"
              name="ct-pool-level"
              className="visually-hidden"
              checked={level === d}
              onChange={() => {
                setLevel(d);
                setPages(1);
              }}
            />
            {d === "" ? "Any level" : LEVEL_WORDS[d]}
          </label>
        ))}
      </div>
      <p className="notice small" aria-live="polite">
        {matching.length === 0 ? "" : `Showing ${shown.length} of ${plural(matching.length, "problem")}.`}
        {picked.length === 0 ? "" : ` ${plural(picked.length, "problem")} chosen.`}
      </p>
      {shown.length === 0 ? (
        <p className="notice">No coding problem to add{words === "" && level === "" && tag === "" && show === "all" ? "" : " with these filters"}.</p>
      ) : (
        <ul className="ct-pool-list">
          {shown.map((p) => {
            const facts = poolFacts(p)!;
            const isPublic = p.published || inContest.has(p.id);
            const why = p.published ? "Published" : inContest.has(p.id) ? "In a practice contest" : "Private";
            const blocked = rated && isPublic;
            const untested = facts.tests === 0;
            const checked = picked.includes(p.id);
            const full = !checked && picked.length >= room;
            const titleId = `ct-pool-${p.id}`;
            return (
              <li key={p.id} className={`ct-pool-row${blocked || untested ? " blocked" : ""}${checked ? " picked" : ""}`}>
                <label className="ct-pool-hit">
                  <input type="checkbox" aria-labelledby={titleId} checked={checked} disabled={blocked || untested || full} onChange={(e) => toggle(p.id, e.target.checked)} />
                  <span className="ct-pool-main">
                    <span className="ct-pool-title">
                      <strong id={titleId}>{p.title}</strong> <span className="mono notice small">{p.slug}</span>
                    </span>
                    <span className="ct-pool-facts">
                      <span className={`pill ct-level ${p.difficulty}`}>{LEVEL_WORDS[p.difficulty]}</span>
                      <span className={`pill${isPublic ? " attention" : " ok"}`}>{why}</span>
                      {p.tags.slice(0, 5).map((t) => (
                        <span key={t} className="pill">
                          {t}
                        </span>
                      ))}
                    </span>
                    <span className="notice small">
                      {facts.languages.map((l) => LANGUAGE_WORDS[l] ?? l).join(", ")} · {plural(facts.tests, "test")}
                      {facts.timeMs === null ? "" : ` · ${facts.timeMs} ms`}
                      {facts.memoryMb === null ? "" : ` · ${facts.memoryMb} MB`} · solved by {p.solvedBy} of {plural(p.submissions, "submission")}
                    </span>
                    {blocked ? <span className="notice small">Only in an unrated contest: learners could have solved it already. Untick Rated in Basics and save to use it.</span> : null}
                    {untested ? <span className="notice small">It has no tests yet, so it cannot be judged. Add tests under Practice → Problems first.</span> : null}
                    {full ? <span className="notice small">A contest holds 26 problems at most.</span> : null}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      )}
      {shown.length < matching.length ? (
        <button type="button" className="quiet" onClick={() => setPages(pages + 1)}>
          Show {Math.min(POOL_PAGE, matching.length - shown.length)} more
        </button>
      ) : null}
      <div className="row">
        <button type="button" disabled={picked.length === 0 || add.isPending} onClick={() => add.mutate()}>
          {add.isPending ? "Adding…" : `Add ${picked.length === 0 ? "problems" : plural(picked.length, "problem")}`}
        </button>
        {picked.length === 0 ? null : (
          <button type="button" className="quiet" onClick={() => setPicked([])}>
            Clear choice
          </button>
        )}
      </div>
      {add.error === null ? null : (
        <Banner tone="danger" title="Not added">
          {failureText(add.error)}
        </Banner>
      )}
    </section>
  );
}

/** Who may enter, in words. */
const whoOf = (f: Form) => (f.eligibility === "open" ? "Anyone signed in" : f.eligibility === "domains" ? "Some domains" : f.eligibility === "list" ? "A list of addresses" : "A class");

/** The shown problems that belong to a part (its fields), to open its folded section when one needs fixing. */
const pick = (shown: Problems, part: Problems): Problems => Object.fromEntries(Object.keys(part).filter((k) => shown[k] !== undefined).map((k) => [k, shown[k]]));

/** A section folded under its defaults: opened by a click, or by itself when it has something to fix. */
function More({ summary, open, children }: { readonly summary: string; readonly open: boolean; readonly children: ReactNode }) {
  const [wanted, setWanted] = useState(false);
  return (
    <details className="ct-more" open={open || wanted} onToggle={(e) => setWanted((e.currentTarget as HTMLDetailsElement).open)}>
      <summary>{summary}</summary>
      <div className="ct-more-body">{children}</div>
    </details>
  );
}
