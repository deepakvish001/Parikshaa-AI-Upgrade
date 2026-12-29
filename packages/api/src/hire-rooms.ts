import type { OrgId } from "@parikshaa/core";
import type { CodeRunner, Language, TestStatus } from "@parikshaa/runner";
import { RunnerUnavailable } from "@parikshaa/runner";
import type { CandidateAccount, HireRoomStore, IdentityStore, Interview, InterviewStore, RoomEntry, RoomRun } from "@parikshaa/store";
import type { Candidates } from "./candidates.js";
import { HireRefused } from "./hire.js";
import { OPEN_AFTER, OPENS_BEFORE } from "./live-video.js";
import { reached, type Managed } from "./interview-reach.js";
import { RateLimiter } from "./rate-limit.js";
import { Forbidden } from "./service.js";
import { can, type Actor } from "./staff-auth.js";

/**
 * Running the code and writing to each other in an applicant's live interview (docs/HIRE-V2.md §10 B25, mock `live-you`).
 *
 * The candidate and the interview's panel, and nobody else, around the interview's time. A run is the candidate's code as
 * it stands, on the runner that tests use, with the input whoever ran it gave; both sides see what it printed. What was
 * run and said is kept with the interview, sealed, and goes with it.
 */

const MINUTE = 60_000;
export const ROOM_LIMITS = {
  /** A run each few seconds, a handful at once: enough to try things, not to load the runner. */
  runs: { perSecond: 0.2, burst: 6 },
  messages: { perSecond: 1, burst: 10 },
  runsInAll: 150,
  messagesInAll: 500,
} as const;
export const MAX_INPUT = 10_000;
export const MAX_MESSAGE = 1_000;
/** What is kept of what a program printed. */
export const MAX_OUTPUT = 8_000;

const RUNS: readonly string[] = ["python", "javascript", "java", "cpp", "c", "sql"] satisfies Language[];
const APPLICANT = "applicant";

const OUTCOME: Readonly<Partial<Record<TestStatus, RoomRun["outcome"]>>> = { runtime_error: "failed", time_limit: "too_slow", memory_limit: "too_big", output_limit: "too_big" };
const cut = (text: string) => (text.length <= MAX_OUTPUT ? text : `${text.slice(0, MAX_OUTPUT)}\n… (the rest is not shown)`);

export interface EntryView {
  readonly seq: number;
  readonly at: string;
  /** Whether whoever asks did it. */
  readonly mine: boolean;
  readonly name: string;
  readonly run: RoomRun | null;
  readonly text: string | null;
}
export interface LogView {
  /** Whether this server can run code. */
  readonly runs: boolean;
  readonly entries: readonly EntryView[];
}

export interface HireRoomsOptions {
  readonly store: HireRoomStore;
  /** Null: this server runs no code. */
  readonly runner: CodeRunner | null;
  readonly interviews: Pick<InterviewStore, "get">;
  /** The applications of the jobs a hiring manager manages (B47). */
  readonly managed: Managed;
  /** The applicant's own interview, booked and still to be held; refuses in Hire's words. */
  readonly booked: (account: CandidateAccount, orgId: OrgId, applicationId: string) => Promise<Interview>;
  /** Keep the applicant's code, as when they type. */
  readonly writeCode: (account: CandidateAccount, orgId: OrgId, applicationId: string, code: string, language: string) => Promise<unknown>;
  readonly identity: Pick<IdentityStore, "listUsers" | "getOrganisation">;
  /** Mail a link to the candidate's own address, a few a day (candidates.ts). */
  readonly mailLink: Candidates["mailLink"];
  readonly publicUrl: string;
  readonly now?: () => number;
}

export class HireRooms {
  readonly #o: HireRoomsOptions;
  readonly #now: () => number;
  readonly #runs: RateLimiter;
  readonly #messages: RateLimiter;
  /** Interviews whose code is running now. */
  readonly #going = new Set<string>();

  constructor(o: HireRoomsOptions) {
    this.#o = o;
    this.#now = o.now ?? (() => Date.now());
    this.#runs = new RateLimiter(ROOM_LIMITS.runs, this.#now);
    this.#messages = new RateLimiter(ROOM_LIMITS.messages, this.#now);
  }

  async #panel(actor: Actor, interviewId: string): Promise<Interview> {
    const found = await this.#o.interviews.get(actor.orgId, interviewId);
    const [interview] = await reached(actor, found === null ? [] : [found], this.#o.managed);
    if (interview === undefined || interview.hireApplication === null) throw new HireRefused("not_found", "There is no such interview");
    if (actor.kind !== "user" || !interview.panel.includes(actor.id)) throw new HireRefused("conflict", "Only the interview's panel enters its room", ["not_on_panel"]);
    return interview;
  }

  #open(i: Interview, side: keyof typeof OPENS_BEFORE): void {
    const at = Date.parse(i.scheduledAt);
    if (i.status !== "scheduled" || this.#now() >= at + i.minutes * MINUTE + OPEN_AFTER) throw new HireRefused("conflict", "This interview is over", ["over"]);
    if (this.#now() < at - OPENS_BEFORE[side]) throw new HireRefused("conflict", "The room opens shortly before the interview", ["too_early"]);
  }

  async #see(orgId: OrgId, i: Interview, entries: readonly RoomEntry[], me: string): Promise<readonly EntryView[]> {
    if (entries.length === 0) return [];
    const names = new Map((await this.#o.identity.listUsers(orgId)).map((u) => [u.id, u.name]));
    return entries.map((e) => ({
      seq: e.seq,
      at: e.at,
      mine: e.by === me,
      name: e.by === APPLICANT ? i.candidateName : (names.get(e.by) ?? "Interviewer"),
      run: e.kind === "run" ? e.run : null,
      text: e.kind === "message" ? e.text : null,
    }));
  }

  async #log(orgId: OrgId, i: Interview, after: number, me: string): Promise<LogView> {
    return { runs: this.#o.runner !== null, entries: await this.#see(orgId, i, await this.#o.store.after(orgId, i.id, after), me) };
  }

  async #run(orgId: OrgId, i: Interview, program: { readonly code: string; readonly language: string }, input: string, me: string): Promise<EntryView> {
    const { runner } = this.#o;
    if (runner === null) throw new HireRefused("unavailable", "Code cannot be run here: talk it through", ["no_runner"]);
    if (!RUNS.includes(program.language)) throw new HireRefused("conflict", "This language cannot be run: choose another", ["not_a_language"]);
    if (program.code.trim() === "") throw new HireRefused("conflict", "There is no code to run yet", ["no_code"]);
    const room = `${orgId}/${i.id}`;
    if (this.#going.has(room)) throw new HireRefused("conflict", "It is running already", ["running"]);
    if (!this.#runs.take(`${room}/${me}`).ok) throw new HireRefused("limit", "That is a lot of runs: wait a few seconds", ["too_fast"]);
    this.#going.add(room);
    try {
      const full = new HireRefused("limit", "This interview has used all its runs: talk the rest through", ["no_runs_left"]);
      if ((await this.#o.store.count(orgId, i.id, "run")) >= ROOM_LIMITS.runsInAll) throw full;
      const said = await runner.run({ language: program.language as Language, source: program.code, tests: [{ id: "1", input, expected: "" }] }).catch((error: unknown) => {
        if (error instanceof RunnerUnavailable) throw new HireRefused("unavailable", "The code did not run: try again in a moment", ["runner_busy"]);
        throw error;
      });
      const { language } = program;
      const [t] = said.compiled ? said.tests : [];
      const run: RoomRun =
        t === undefined
          ? { language, input, outcome: "did_not_compile", output: "", errors: cut(said.compiled ? "" : said.compileOutput), timeMs: null }
          : // Nothing is expected of it: a program that ended by itself has run, whatever it printed.
            { language, input, outcome: OUTCOME[t.status] ?? "ran", output: cut(t.stdout), errors: cut(t.stderr), timeMs: t.timeMs };
      const entry = await this.#o.store.add(orgId, i.id, me, { kind: "run", run }, ROOM_LIMITS.runsInAll, new Date(this.#now()));
      // Ended while it ran.
      if (entry === null) throw new HireRefused("conflict", "This interview is over", ["over"]);
      return (await this.#see(orgId, i, [entry], me))[0]!;
    } finally {
      this.#going.delete(room);
    }
  }

  async #say(orgId: OrgId, i: Interview, text: string, me: string): Promise<EntryView> {
    const words = text.trim();
    if (words === "") throw new HireRefused("invalid", "Write something first", ["empty"]);
    if (words.length > MAX_MESSAGE) throw new HireRefused("invalid", `Keep it under ${MAX_MESSAGE} characters`, ["too_long"]);
    if (!this.#messages.take(`${orgId}/${i.id}/${me}`).ok) throw new HireRefused("limit", "That is a lot of messages: wait a few seconds", ["too_fast"]);
    const entry = await this.#o.store.add(orgId, i.id, me, { kind: "message", text: words }, ROOM_LIMITS.messagesInAll, new Date(this.#now()));
    if (entry === null) throw new HireRefused("limit", "This interview's chat is full: say it in the call", ["chat_full"]);
    return (await this.#see(orgId, i, [entry], me))[0]!;
  }

  // --- the applicant -----------------------------------------------------------------------------------

  async #mine(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<Interview> {
    const i = await this.#o.booked(account, orgId, applicationId);
    this.#open(i, "applicant");
    return i;
  }

  async log(account: CandidateAccount, orgId: OrgId, applicationId: string, after: number): Promise<LogView> {
    return this.#log(orgId, await this.#mine(account, orgId, applicationId), after, APPLICANT);
  }

  /** Run what they have now: it is kept first, so what ran is what the panel sees. */
  async run(account: CandidateAccount, orgId: OrgId, applicationId: string, program: { readonly code: string; readonly language: string; readonly input: string }): Promise<EntryView> {
    const i = await this.#mine(account, orgId, applicationId);
    await this.#o.writeCode(account, orgId, applicationId, program.code, program.language);
    return this.#run(orgId, i, program, program.input, APPLICANT);
  }

  async say(account: CandidateAccount, orgId: OrgId, applicationId: string, text: string): Promise<EntryView> {
    return this.#say(orgId, await this.#mine(account, orgId, applicationId), text, APPLICANT);
  }

  /** "Email me the link" (P12): their application's page, for a computer. It opens nothing without signing in. */
  async mailLink(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<{ readonly sentTo: string }> {
    const org = await this.#o.identity.getOrganisation(orgId);
    if (org === null || org.suspended !== null) throw new HireRefused("conflict", "This company's account is paused: your application waits", ["paused"]);
    await this.#o.mailLink(account, {
      subject: `Your application to ${org.name}: open it on a computer`,
      url: `${this.#o.publicUrl.replace(/\/$/, "")}/my/${encodeURIComponent(applicationId)}`,
      lines: [
        `You asked for the link to your application to ${org.name}, to open on a computer:`,
        "Sign in there with this email address. The link opens nothing for anyone else.",
        "If you did not ask for it, someone is signed in to your account: open Profile on Parikshaa and sign out everywhere.",
      ],
    });
    return { sentTo: account.email };
  }

  // --- the panel -----------------------------------------------------------------------------------------

  /** Also once it is over: it is part of what they judge by. */
  async panelLog(actor: Actor, interviewId: string, after: number): Promise<LogView> {
    return this.#log(actor.orgId, await this.#panel(actor, interviewId), after, actor.id);
  }

  async panelRun(actor: Actor, interviewId: string, input: string): Promise<EntryView> {
    const i = await this.#panel(actor, interviewId);
    this.#open(i, "panel");
    return this.#run(actor.orgId, i, i, input, actor.id);
  }

  async panelSay(actor: Actor, interviewId: string, text: string): Promise<EntryView> {
    const i = await this.#panel(actor, interviewId);
    this.#open(i, "panel");
    return this.#say(actor.orgId, i, text, actor.id);
  }

  async eraseLeft(orgId: OrgId): Promise<void> {
    await this.#o.store.eraseLeft(orgId);
  }
}
