import axe from "axe-core";
import type { ComponentType } from "react";
import { act, render, type RenderResult } from "@testing-library/react";
import { vi, type Mock } from "vitest";
import type { RoomEntry, RoomLog } from "@parikshaa/brand/room-log";
import type { Briefing } from "../api.ts";
import type { HireClient, MyApplication } from "../hire/client.ts";
import type { RoomProps } from "../hire/rooms.ts";
import { application } from "../hire/testing.tsx";
import { RoomError, type AiRoomView, type LiveRoomView, type MyInterview, type MyOffer, type RoomProblem, type RoomsClient } from "./client.ts";

/**
 * What the rooms' tests stand on: answers shaped as the API gives them (contract.test.ts), and a room drawn on its own
 * over a client that gives them. A test file that draws one mocks `./client.ts` and `../hire/queries.ts` with mocks.ts.
 */

/** The application, standing in a step of this kind. */
export const at = (kind: MyApplication["steps"][number]["kind"], over: Partial<MyApplication> = {}): MyApplication =>
  application({ test: null, steps: application().steps.map((s) => ({ ...s, state: "waiting", current: s.kind === kind, aiRule: s.kind === kind ? "off" : s.aiRule })), ...over });
export const ID = application().id;
export const HOME = `/my/${ID}`;

export const T0 = Date.parse("2026-12-29T05:30:00Z");
export const QUESTION = "One tap can pay twice. How would you prove it happens?";
export const AI_ROOM: AiRoomView = { title: "AI interview", candidateName: "Dev Sharma", startedAt: null, minutes: 30, questions: 4, asked: 0, status: "invited", endsAt: null, turns: [] };
export const asked = (over: Partial<AiRoomView> = {}): AiRoomView => ({
  ...AI_ROOM,
  asked: 1,
  status: "in_progress",
  endsAt: new Date(T0 + 30 * 60_000).toISOString(),
  turns: [{ speaker: "interviewer", kind: "question", body: QUESTION, code: null, language: null, drawing: null, at: new Date(T0).toISOString() }],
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
  title: "Live interview",
  candidateName: "Dev Sharma",
  interviewer: "Meghna Bose",
  scheduledAt: new Date(T0).toISOString(),
  minutes: 45,
  meetingUrl: "https://meet.example.com/abc",
  problem: "Return the **first** payout the bank would refuse.",
  language: "javascript",
  code: "",
  status: "scheduled",
};
const entry = { at: new Date(T0).toISOString(), mine: false, name: "Meghna Bose", run: null, text: null };
export const MESSAGE: RoomEntry = { ...entry, seq: 1, text: "Take two minutes to read, then talk us through it." };
export const RUN: RoomEntry = { ...entry, seq: 2, mine: true, name: "Dev Sharma", run: { language: "javascript", input: "", outcome: "ran", output: "3\n", errors: "", timeMs: 41 } };
export const LOG: RoomLog = { runs: true, entries: [MESSAGE, RUN] };
export const PROBLEMS: { readonly problems: readonly RoomProblem[] } = { problems: [{ n: 1, problem: LIVE.problem, language: "javascript", code: "", tests: 0 }, { n: 2, problem: "## Add them\n\nPrint the sum.", language: "python", code: "", tests: 3 }] };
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
  safeBrowser: false,
  seat: null,
  arrangements: null,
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
  const names = ["ai", "startAi", "answerAi", "finishAi", "interview", "choose", "askAnotherTime", "room", "saveCode", "log", "run", "say", "problems", "saveProblem", "mailLink", "briefing", "openTest", "safeBrowser", "offer", "letter", "stepUp", "answerOffer", "joining"] as const;
  return {
    now: vi.fn(() => Date.now()),
    ...Object.fromEntries(names.map((n) => [n, unasked(n)])),
    ...over,
  } as unknown as FakeClient;
}
/** The room on its own. */
export function openRoom(Screen: ComponentType<RoomProps>, over: Partial<Record<keyof RoomsClient, unknown>> = {}, of: MyApplication = application()): RenderResult & { readonly client: FakeClient; readonly refresh: Mock; readonly leave: Mock } {
  const client = fakeClient(over);
  const refresh = vi.fn(async () => undefined);
  const leave = vi.fn();
  window.history.replaceState(null, "", `${HOME}/room`);
  return { client, refresh, leave, ...render(<Screen application={of} client={client as unknown as HireClient} refresh={refresh} leave={leave} rest="" />) };
}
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
  act(() => void document.dispatchEvent(new Event("visibilitychange")));
}
