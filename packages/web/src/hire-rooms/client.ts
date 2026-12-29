import { useMemo } from "react";
import type { Drawing } from "@parikshaa/brand/drawing";
import type { RoomEntry, RoomLog } from "@parikshaa/brand/room-log";
import type { Briefing } from "../api.ts";
import { HireError, wordsOf, type HireClient } from "../hire/client.ts";
import type { WayIn } from "../safe-browser/seb.ts";

/**
 * What an applicant's rooms ask of the API (docs/HIRE-V2.md §10 B23, B25, B31; lane L4): the AI interview, the
 * interview with people, the door to the test and the offer, each under `/candidate/applications/{id}/`, over the
 * portal's own client, which carries the session. contract.test.ts holds the shapes to docs/openapi.json.
 */

export interface AiTurn {
  readonly speaker: "interviewer" | "candidate";
  readonly kind: "question" | "follow_up" | "answer" | "closing";
  readonly body: string;
  readonly code: string | null;
  readonly language: string | null;
  readonly at: string;
  readonly drawing: Drawing | null;
}
export interface AiRoomView {
  readonly title: string;
  readonly candidateName: string;
  readonly minutes: number;
  readonly questions: number;
  readonly asked: number;
  readonly status: "invited" | "in_progress" | "done" | "cancelled";
  readonly startedAt: string | null;
  readonly endsAt: string | null;
  readonly turns: readonly AiTurn[];
}
/** What the page counted while an answer was written (B38). The candidate is told, before and during. */
export interface AnswerSignals {
  readonly pastes: number;
  readonly pastedChars: number;
  readonly awayMs: number;
}
export interface AiAnswer {
  readonly text: string;
  readonly code: string | null;
  readonly language: string | null;
  readonly drawing: Drawing | null;
  readonly signals: AnswerSignals;
}

export interface MyInterview {
  readonly state: "choose" | "asked" | "scheduled";
  readonly slots: readonly string[];
  readonly scheduledAt: string | null;
  readonly minutes: number;
  readonly interviewer: string | null;
  readonly meetingUrl: string | null;
}
export interface LiveRoomView {
  readonly title: string;
  readonly candidateName: string;
  readonly interviewer: string;
  readonly scheduledAt: string;
  readonly minutes: number;
  readonly meetingUrl: string;
  readonly problem: string;
  readonly language: string;
  readonly code: string;
  readonly status: "scheduled" | "done" | "cancelled" | "no_show";
}

export interface RoomProblem {
  readonly n: number;
  readonly problem: string;
  readonly language: string;
  readonly code: string;
  /** How many tests the company gave with it. */
  readonly tests: number;
}

export type DeclineReason = "ctc" | "another_offer" | "location" | "joining_date" | "personal" | "other";
export interface MyOffer {
  readonly id: string;
  readonly company: string;
  readonly title: string;
  readonly ctcLpa: number;
  readonly fixedLpa: number | null;
  readonly variableLpa: number | null;
  readonly joiningDate: string | null;
  readonly location: string;
  readonly expiresOn: string;
  readonly note: string;
  readonly status: "sent" | "accepted" | "declined" | "withdrawn" | "expired";
  readonly respondedAt: string | null;
}

export interface TestOpening {
  readonly consent?: { readonly noticeVersion: number; readonly noticeHash?: string };
  readonly camera?: boolean;
  /** This tab's own id, for a test that runs on one device at a time (strict/device.ts). */
  readonly deviceId?: string;
  /** Bring here a test that is open on another device; both are recorded. */
  readonly takeover?: boolean;
}

/** Why a call did not do what was asked, sorted by what a candidate can do about it. */
export class RoomError extends Error {
  constructor(
    readonly kind: "offline" | "signed_out" | "refused" | "server",
    readonly code: string,
    message: string,
    readonly problems: readonly string[] = [],
    readonly detail: Readonly<Record<string, unknown>> = {},
  ) {
    super(message);
    this.name = "RoomError";
  }
  /** Refused for this reason, by the refusal's code or one of its problems. */
  is(reason: string): boolean {
    return this.code === reason || this.problems.includes(reason);
  }
}
export function roomError(error: unknown): RoomError {
  if (error instanceof RoomError) return error;
  if (!(error instanceof HireError)) return new RoomError("server", "unexpected", wordsOf(error));
  const kind = error.status === 0 ? "offline" : error.status === 401 ? "signed_out" : error.status >= 500 || error.status === 429 || error.code === "browser_check" || error.code === "bad_answer" ? "server" : "refused";
  return new RoomError(kind, error.code, error.message, error.problems, error.detail);
}

export interface RoomsClient {
  /** The server's clock, as its last answer told it: what an interview's end is measured against. */
  now(): number;
  ai(id: string): Promise<AiRoomView>;
  startAi(id: string): Promise<AiRoomView>;
  answerAi(id: string, answer: AiAnswer): Promise<AiRoomView>;
  /** End it now, for good. */
  finishAi(id: string): Promise<AiRoomView>;
  interview(id: string): Promise<MyInterview>;
  choose(id: string, slot: string): Promise<MyInterview>;
  askAnotherTime(id: string, note: string): Promise<MyInterview>;
  room(id: string): Promise<LiveRoomView>;
  saveCode(id: string, code: string, language: string): Promise<{ readonly savedAt: string }>;
  /** What was run and said in the room after this one. */
  log(id: string, after: number): Promise<RoomLog>;
  /** Keep the code and run it, for the panel to see too. */
  run(id: string, program: { readonly code: string; readonly language: string; readonly input: string; readonly problem: number }): Promise<RoomEntry>;
  /** The interview's problems, each with the code written so far. */
  problems(id: string): Promise<{ readonly problems: readonly RoomProblem[] }>;
  /** The code of a problem after the first. */
  saveProblem(id: string, n: number, code: string, language: string): Promise<{ readonly savedAt: string }>;
  say(id: string, text: string): Promise<RoomEntry>;
  /** The link to the application, to the account's own address. */
  mailLink(id: string): Promise<{ readonly sentTo: string }>;
  briefing(id: string): Promise<Briefing>;
  openTest(id: string, opening: TestOpening): Promise<{ readonly token: string; readonly attemptId: string; readonly resumed: boolean }>;
  /** A way into the test in Safe Exam Browser, good once and for a quarter of an hour. */
  safeBrowser(id: string): Promise<WayIn>;
  offer(id: string): Promise<MyOffer>;
  letter(id: string): Promise<Blob>;
  /** Mail me a code to confirm the next step with. */
  stepUp(): Promise<unknown>;
  answerOffer(id: string, answer: { readonly offerId: string; readonly accept: boolean; readonly reason?: DeclineReason; readonly code: string }): Promise<MyOffer>;
  joining(id: string, coming: boolean, note: string): Promise<unknown>;
}

/** How far the server's clock is ahead of this device's; kept for the page, as the client is made anew with the session. */
let ahead = 0;

/** {@link RoomsClient} over the portal's client. Every failure is a {@link RoomError}. */
export function roomsOf(client: Pick<HireClient, "fetch" | "stepUp">): RoomsClient {
  const ask = async (method: string, path: string, body?: object): Promise<Response> => {
    const asked = Date.now();
    try {
      const response = await client.fetch(method, path, body);
      // The header counts whole seconds; a clock that agrees within two is taken as right.
      const said = Date.parse(response.headers.get("date") ?? "");
      if (!Number.isNaN(said)) {
        const off = said + 500 - (asked + Date.now()) / 2;
        ahead = Math.abs(off) > 2_000 ? off : 0;
      }
      return response;
    } catch (error) {
      throw roomError(error);
    }
  };
  const json = async <T>(method: string, path: string, body?: object): Promise<T> => {
    const response = await ask(method, path, body);
    return (await response.json().catch((error: unknown) => Promise.reject(roomError(error)))) as T;
  };
  const of = (id: string, rest: string) => `/candidate/applications/${encodeURIComponent(id)}/${rest}`;

  return {
    now: () => Date.now() + ahead,
    ai: (id) => json("GET", of(id, "ai-interview")),
    startAi: (id) => json("POST", of(id, "ai-interview/start")),
    answerAi: (id, answer) => json("POST", of(id, "ai-interview/answer"), answer),
    finishAi: (id) => json("POST", of(id, "ai-interview/finish")),
    interview: (id) => json("GET", of(id, "interview")),
    choose: (id, slot) => json("POST", of(id, "interview/choose"), { slot }),
    askAnotherTime: (id, note) => json("POST", of(id, "interview/ask"), { note }),
    room: (id) => json("GET", of(id, "interview/room")),
    saveCode: (id, code, language) => json("PUT", of(id, "interview/room/code"), { code, language }),
    log: (id, after) => json("GET", of(id, `interview/room/log?after=${after}`)),
    run: (id, program) => json("POST", of(id, "interview/room/run"), program),
    problems: (id) => json("GET", of(id, "interview/room/problems")),
    saveProblem: (id, n, code, language) => json("PUT", of(id, `interview/room/problems/${n}/code`), { code, language }),
    say: (id, text) => json("POST", of(id, "interview/room/messages"), { text }),
    mailLink: (id) => json("POST", of(id, "mail-link")),
    briefing: (id) => json("GET", of(id, "test")),
    openTest: (id, opening) => json("POST", of(id, "test"), opening),
    safeBrowser: (id) => json("POST", of(id, "test/safe-browser")),
    offer: (id) => json("GET", of(id, "offer")),
    letter: async (id) => (await ask("GET", of(id, "offer/letter"))).blob(),
    stepUp: () => client.stepUp().catch((error: unknown) => Promise.reject(roomError(error))),
    answerOffer: (id, answer) => json("POST", of(id, "offer/answer"), answer),
    joining: (id, coming, note) => json("POST", of(id, "joining"), { coming, note }),
  };
}
export const useRooms = (client: HireClient): RoomsClient => useMemo(() => roomsOf(client), [client]);
