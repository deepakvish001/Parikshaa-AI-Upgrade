import { stoppedByHost, type Briefing } from "../api.ts";

/**
 * What an applicant's rooms ask of the API (docs/HIRE-V2.md §10 B23, B25, B31; lane L4): the AI interview, the
 * interview with people, the door to the test and the offer, each under `/candidate/applications/{id}/`, signed in and
 * never by a link. The rooms take a {@link RoomsClient}; where the session's token is kept is the portal's business.
 */

export type AiRule = "off" | "limited" | "allowed";
export type RoundKind = "screen" | "assessment" | "ai_interview" | "interview" | "final_check" | "review" | "offer";

/** One of my applications, as much of it as a room needs. */
export interface RoomApplication {
  readonly id: string;
  readonly company: { readonly name: string; readonly paused: boolean };
  readonly job: { readonly title: string };
  readonly steps: readonly { readonly kind: RoundKind; readonly title: string; readonly current: boolean; readonly aiRule: AiRule | null }[];
  readonly test: { readonly opensAt: string; readonly closesAt: string; readonly minutes: number; readonly started: boolean } | null;
  readonly aiInterview: { readonly closesAt: string; readonly minutes: number; readonly questions: number; readonly started: boolean } | null;
}

export interface AiTurn {
  readonly speaker: "interviewer" | "candidate";
  readonly kind: "question" | "follow_up" | "answer" | "closing";
  readonly body: string;
  readonly code: string | null;
  readonly language: string | null;
  readonly at: string;
}
export interface AiRoomView {
  readonly minutes: number;
  readonly questions: number;
  readonly asked: number;
  readonly status: "invited" | "in_progress" | "done" | "cancelled";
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
  readonly interviewer: string;
  readonly scheduledAt: string;
  readonly minutes: number;
  readonly meetingUrl: string;
  readonly problem: string;
  readonly language: string;
  readonly code: string;
  readonly status: "scheduled" | "done" | "cancelled" | "no_show";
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
  readonly consent?: { readonly noticeVersion: number };
  readonly camera?: boolean;
}

/** Why a call did not do what was asked. `problems` are the API's own codes for a refusal. */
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
export const roomError = (error: unknown): RoomError => (error instanceof RoomError ? error : new RoomError("server", "unexpected", "Something went wrong on our side."));

export interface RoomsClient {
  /** The server's clock, as its last answer told it: what an interview's end is measured against. */
  now(): number;
  application(id: string): Promise<RoomApplication>;
  ai(id: string): Promise<AiRoomView>;
  startAi(id: string): Promise<AiRoomView>;
  answerAi(id: string, answer: AiAnswer): Promise<AiRoomView>;
  interview(id: string): Promise<MyInterview>;
  choose(id: string, slot: string): Promise<MyInterview>;
  askAnotherTime(id: string, note: string): Promise<MyInterview>;
  room(id: string): Promise<LiveRoomView>;
  /** `leaving`: sent as the page goes, so it must outlive it. */
  saveCode(id: string, code: string, language: string, leaving?: boolean): Promise<{ readonly savedAt: string }>;
  briefing(id: string): Promise<Briefing>;
  openTest(id: string, opening: TestOpening): Promise<{ readonly token: string; readonly resumed: boolean }>;
  offer(id: string): Promise<MyOffer>;
  letter(id: string): Promise<Blob>;
  /** Mail me a code to confirm the next step with. */
  stepUp(): Promise<void>;
  answerOffer(id: string, answer: { readonly offerId: string; readonly accept: boolean; readonly reason?: DeclineReason; readonly code: string }): Promise<MyOffer>;
  joining(id: string, coming: boolean, note: string): Promise<void>;
}

/** A browser keeps a request going after its page only up to this size, headers and all. */
const KEEPALIVE_MAX = 60_000;

/** {@link RoomsClient} over HTTP. `token`: read at every call, so signing in again is enough. */
export function roomsClient(token: () => string | null, baseUrl = "/api"): RoomsClient {
  let ahead = 0;

  async function call(method: "GET" | "POST" | "PUT", path: string, body?: object, leaving = false): Promise<Response> {
    const payload = body === undefined ? undefined : JSON.stringify(body);
    const asked = Date.now();
    let response: Response;
    try {
      response = await fetch(`${baseUrl}${path}`, {
        method,
        headers: { authorization: `Bearer ${token() ?? ""}`, ...(payload === undefined ? {} : { "content-type": "application/json" }) },
        ...(payload === undefined ? {} : { body: payload }),
        ...(leaving && new Blob([payload ?? ""]).size < KEEPALIVE_MAX ? { keepalive: true } : {}),
      });
    } catch {
      throw new RoomError("offline", "offline", "We could not reach Parikshaa. Check your connection.");
    }
    // The header counts whole seconds; a clock that agrees within two is taken as right.
    const said = Date.parse(response.headers?.get("date") ?? "");
    if (!Number.isNaN(said)) {
      const off = said + 500 - (asked + Date.now()) / 2;
      ahead = Math.abs(off) > 2_000 ? off : 0;
    }
    if (response.ok) return response;
    if (stoppedByHost(response)) throw new RoomError("server", "security_check", "Reload the page once, then try again.");
    const said_ = (await response.json().catch(() => ({}))) as { error?: unknown; message?: unknown; problems?: unknown };
    const code = typeof said_.error === "string" ? said_.error : "request_failed";
    const message = typeof said_.message === "string" ? said_.message : "Something went wrong on our side.";
    if (response.status === 401) throw new RoomError("signed_out", code, "Sign in again to go on.");
    throw new RoomError(response.status >= 500 ? "server" : "refused", code, message, Array.isArray(said_.problems) ? said_.problems.map(String) : [], said_ as Record<string, unknown>);
  }
  const json = async <T>(...args: Parameters<typeof call>): Promise<T> => (await call(...args)).json() as Promise<T>;
  const of = (id: string, rest = "") => `/candidate/applications/${encodeURIComponent(id)}${rest}`;

  return {
    now: () => Date.now() + ahead,
    application: (id) => json("GET", of(id)),
    ai: (id) => json("GET", of(id, "/ai-interview")),
    startAi: (id) => json("POST", of(id, "/ai-interview/start")),
    answerAi: (id, answer) => json("POST", of(id, "/ai-interview/answer"), answer),
    interview: (id) => json("GET", of(id, "/interview")),
    choose: (id, slot) => json("POST", of(id, "/interview/choose"), { slot }),
    askAnotherTime: (id, note) => json("POST", of(id, "/interview/ask"), { note }),
    room: (id) => json("GET", of(id, "/interview/room")),
    saveCode: (id, code, language, leaving) => json("PUT", of(id, "/interview/room/code"), { code, language }, leaving),
    briefing: (id) => json("GET", of(id, "/test")),
    openTest: (id, opening) => json("POST", of(id, "/test"), opening),
    offer: (id) => json("GET", of(id, "/offer")),
    letter: async (id) => (await call("GET", of(id, "/offer/letter"))).blob(),
    stepUp: async () => void (await call("POST", "/candidate/step-up")),
    answerOffer: (id, answer) => json("POST", of(id, "/offer/answer"), answer),
    joining: async (id, coming, note) => void (await call("POST", of(id, "/joining"), { coming, note })),
  };
}
