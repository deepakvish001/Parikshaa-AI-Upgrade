import axe from "axe-core";
import { vi, type Mock } from "vitest";
import type { Briefing } from "../api.ts";
import { RoomError, type AiRoomView, type LiveRoomView, type MyInterview, type MyOffer, type RoomApplication, type RoomsClient } from "./client.ts";
import type { RoomNav } from "./parts.tsx";

/** What the rooms' tests stand on: answers shaped as the API gives them, and a client that gives them. */

export const APPLICATION: RoomApplication = {
  id: "app-1",
  company: { name: "Tarang Systems", paused: false },
  job: { title: "Backend engineer" },
  steps: [
    { kind: "screen", title: "Screening", current: false, aiRule: null },
    { kind: "assessment", title: "Online test", current: false, aiRule: "limited" },
    { kind: "ai_interview", title: "AI interview", current: true, aiRule: "off" },
    { kind: "interview", title: "Live interview", current: false, aiRule: null },
    { kind: "offer", title: "Offer", current: false, aiRule: null },
  ],
  test: null,
  aiInterview: null,
};
export const at = (kind: RoomApplication["steps"][number]["kind"], over: Partial<RoomApplication> = {}): RoomApplication => ({
  ...APPLICATION,
  steps: [...APPLICATION.steps.filter((s) => s.kind !== kind).map((s) => ({ ...s, current: false })), { kind, title: kind, current: true, aiRule: "off" }],
  ...over,
});

export const T0 = Date.parse("2026-12-29T05:30:00Z");
export const QUESTION = "One tap can pay twice. How would you prove it happens?";
export const AI_ROOM: AiRoomView = { minutes: 30, questions: 4, asked: 0, status: "invited", endsAt: null, turns: [] };
export const asked = (over: Partial<AiRoomView> = {}): AiRoomView => ({
  ...AI_ROOM,
  asked: 1,
  status: "in_progress",
  endsAt: new Date(T0 + 30 * 60_000).toISOString(),
  turns: [{ speaker: "interviewer", kind: "question", body: QUESTION, code: null, language: null, at: new Date(T0).toISOString() }],
  ...over,
});

export const INTERVIEW: MyInterview = {
  state: "choose",
  slots: ["2027-01-08T05:30:00.000Z", "2027-01-09T09:00:00.000Z"],
  scheduledAt: null,
  minutes: 45,
  interviewer: "Meghna Bose",
  meetingUrl: null,
};
export const LIVE: LiveRoomView = {
  interviewer: "Meghna Bose",
  scheduledAt: new Date(T0).toISOString(),
  minutes: 45,
  meetingUrl: "https://meet.example.com/abc",
  problem: "Return the **first** payout the bank would refuse.",
  language: "javascript",
  code: "",
  status: "scheduled",
};
export const OFFER: MyOffer = {
  id: "offer-1",
  company: "Tarang Systems",
  title: "Backend engineer",
  ctcLpa: 17,
  fixedLpa: 15,
  variableLpa: 2,
  joiningDate: "2027-02-08",
  location: "Bengaluru",
  expiresOn: "2027-01-05",
  note: "",
  status: "sent",
  respondedAt: null,
};
export const BRIEFING: Briefing = {
  title: "Backend engineer test",
  candidate: { name: "Dev Sharma", ref: "r1" },
  started: false,
  opensAt: new Date(T0 - 3_600_000).toISOString(),
  closesAt: new Date(T0 + 3 * 86_400_000).toISOString(),
  durationMs: 75 * 60_000,
  questionCount: 4,
  totalMarks: 100,
  sections: [],
  kinds: ["mcq", "code"],
  negativeMarks: 0,
  allowRevision: true,
  calculator: false,
  proctored: true,
  proctoring: { identity: true, snapshotEverySeconds: 60, browserEvents: true, screenShare: true, audio: true },
  notice: {
    version: 2,
    hash: "h",
    controllerName: "Tarang Systems",
    purpose: "To assess you for this job",
    retentionDays: 180,
    grievance: { name: "Asha Rao", email: "privacy@tarang.example" },
    collected: ["Your answers", "Photos from your camera"],
    rights: ["Ask what is held about you"],
    translations: { hi: { collected: ["आपके उत्तर"], rights: ["आपके बारे में क्या रखा है, पूछें"] } },
  },
};

const unasked = (name: string) => vi.fn(async () => Promise.reject(new Error(`${name} was not expected`)));

export type FakeClient = { readonly [K in keyof RoomsClient]: Mock } & RoomsClient;
/** A client that answers only what a test gives it. */
export function fakeClient(over: Partial<Record<keyof RoomsClient, unknown>> = {}): FakeClient {
  const names = ["ai", "startAi", "answerAi", "interview", "choose", "askAnotherTime", "room", "saveCode", "briefing", "openTest", "offer", "letter", "stepUp", "answerOffer", "joining"] as const;
  return {
    now: vi.fn(() => Date.now()),
    application: vi.fn(async () => APPLICATION),
    ...Object.fromEntries(names.map((n) => [n, unasked(n)])),
    ...over,
  } as unknown as FakeClient;
}
export const fakeNav = (): RoomNav & { readonly go: Mock; readonly signIn: Mock } => ({ go: vi.fn(), signIn: vi.fn() });
export const ME = { name: "Dev Sharma", email: "dev@example.com" };
export const refused = (problem: string, message: string) => new RoomError("refused", "conflict", message, [problem]);
export const offline = () => new RoomError("offline", "offline", "We could not reach Parikshaa. Check your connection.");
export const signedOut = () => new RoomError("signed_out", "unauthenticated", "Sign in again to go on.");
export const broke = () => new RoomError("server", "internal", "Something went wrong on our side.");

/** What axe finds wrong on the page as it stands. Colours and sizes need a browser: the screenshots look at those. */
export async function axeProblems(): Promise<string[]> {
  const result = await axe.run(document.body, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}
/** Words that would tell a candidate how they were judged. */
export const JUDGED = /score|rating|integrity|suspicio|genuine|flagged|recommend/i;
/** The page goes out of view, or comes back. */
export function setHidden(hidden: boolean): void {
  Object.defineProperty(document, "visibilityState", { configurable: true, get: () => (hidden ? "hidden" : "visible") });
  document.dispatchEvent(new Event("visibilitychange"));
}
