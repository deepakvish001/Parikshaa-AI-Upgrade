import type { CandidateQuestion, CompanyItem, PlanDraft, PlanEstimate, PlannerDashboard, PlannerSetup, PlanPicks, PlanPreview, PlanStep, PlanUnderstanding, ReviewSubject, SavedDraft, SprintDetail, TaskBarView } from "@parikshaa/core/browser";
import type { UseQueryResult } from "@tanstack/react-query";
import type { PracticeClient } from "../practice/client.ts";
import { useLearnQuery } from "./data.tsx";
import { useTextLang, type TextLang } from "./text-lang.ts";

/**
 * The planner: its calls, and the hooks that read them (`useLearnQuery`, data.tsx). Lane C's own file (docs/learn/launch/tp-all/SEAM.md): in a module of
 * its own, so only the lazy pages that use it load it. Each call is a route of docs/openapi.json.
 */
export interface DraftState {
  readonly draft: SavedDraft | null;
  readonly best: string | null;
  readonly allowed: boolean;
}
export interface PlanChangeView {
  readonly was: string;
  readonly finishOn: string;
  readonly moved: number;
  /** Problems of the learner's target companies it takes in. */
  readonly added: number;
}
export interface SprintQuizView {
  readonly sprint: number;
  readonly open: boolean;
  readonly passPercent: number;
  readonly count: number;
  readonly questions: readonly { readonly slug: string; readonly title: string; readonly question: CandidateQuestion; readonly textLanguage: TextLang }[];
  readonly sittings: readonly { readonly score: number; readonly total: number; readonly passed: boolean; readonly takenAt: string }[];
}
export interface SprintQuizResult {
  readonly score: number;
  readonly total: number;
  readonly passed: boolean;
  readonly revise: number;
  readonly reward: { readonly coins: number; readonly reasons: readonly string[] };
  readonly results: readonly { readonly slug: string; readonly right: boolean; readonly answer: string; readonly explanation: string }[];
}
export interface PlannerState {
  readonly mode: "sprints" | "track" | null;
  readonly plan: PlannerDashboard | null;
}
export interface AdjustInput {
  readonly dailyMinutes: number;
  readonly weekendMinutes: number | null;
  readonly offDays: readonly number[];
  readonly deadline?: string;
}

export class PlannerApi {
  readonly client: PracticeClient;

  constructor(client: PracticeClient) {
    this.client = client;
  }

  #send<T>(method: "POST" | "PUT" | "DELETE", path: string, body?: object): Promise<T> {
    return this.client.request<T>(`/planner${path}`, { method, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
  }

  setup = () => this.client.request<PlannerSetup>("/planner/setup");
  draft = () => this.client.request<DraftState>("/planner/draft");
  saveDraft = (step: PlanStep, draft: PlanDraft) => this.#send<{ id: string; savedAt: string; best: string | null }>("PUT", "/draft", { step, draft });
  dropDraft = () => this.#send<{ ok: true }>("DELETE", "/draft");
  review = (draft: PlanDraft, tree: boolean, lang: TextLang) => this.#send<{ subjects: readonly ReviewSubject[] | null; companies: readonly CompanyItem[] | null; estimate: PlanEstimate }>("POST", `/review?textLang=${lang}`, { draft, tree });
  /** The plan page (planner-ask.tsx): who would read what is written, what it was understood as, and what the plan would be. */
  askWho = () => this.client.request<{ ai: { credits: number } | null }>("/planner/ask");
  ask = (text: string, picks: PlanPicks, ai: boolean) => this.#send<PlanUnderstanding>("POST", "/ask", { text, picks, ai });
  askPreview = (draft: PlanDraft, companies: readonly string[], lang: TextLang) => this.#send<PlanPreview>("POST", `/ask/preview?textLang=${lang}`, { draft, companies });
  dashboard = (lang: TextLang) => this.client.request<PlannerState>(`/planner?textLang=${lang}`);
  create = (draft: string) => this.#send<{ plan: PlannerDashboard }>("POST", "", { draft });
  sprint = (n: number, lang: TextLang) => this.client.request<SprintDetail>(`/planner/sprints/${n}?textLang=${lang}`);
  sprintQuiz = (n: number, lang: TextLang) => this.client.request<SprintQuizView>(`/planner/sprints/${n}/quiz?textLang=${lang}`);
  takeSprintQuiz = (n: number, answers: Readonly<Record<string, string>>, lang: TextLang) => this.#send<SprintQuizResult>("POST", `/sprints/${n}/quiz?textLang=${lang}`, { answers });
  wrapSprint = (n: number) => this.#send<SprintDetail>("POST", `/sprints/${n}/wrap`);
  adjust = (input: AdjustInput, preview: boolean) => this.#send<PlanChangeView>("POST", "/adjust", { ...input, preview });
  takeBreak = (days: number, preview: boolean) => this.#send<PlanChangeView>("POST", "/break", { days, preview });
  endBreak = () => this.#send<PlanChangeView>("DELETE", "/break");
  async taskBar(kind: "problem" | "lesson", slug: string, lang: TextLang): Promise<TaskBarView | null> {
    return (await this.client.request<{ bar: TaskBarView | null }>(`/planner/task?kind=${kind}&slug=${encodeURIComponent(slug)}&textLang=${lang}`)).bar;
  }
  timer = (task: string, action: "start" | "beat" | "pause") => this.#send<{ ok: true }>("POST", "/timer", { task, action });
}

export const usePlannerSetup = (): UseQueryResult<PlannerSetup> => useLearnQuery(["planner", "setup"], (c) => new PlannerApi(c).setup(), { session: false, staleTime: 60_000 });
/** Read once: the wizard keeps this copy itself as its learner chooses (planner-wizard.tsx); a write of the site's queries reads it again. */
export const usePlannerDraft = (enabled = true): UseQueryResult<DraftState> => useLearnQuery(["planner", "draft"], (c) => new PlannerApi(c).draft(), { enabled, staleTime: Infinity });

/** With items' titles in the reading language, which is part of the key; a switch of it keeps the page until the other comes. */
function usePlanRead<T>(parts: readonly unknown[], read: (api: PlannerApi, lang: TextLang) => Promise<T>, enabled = true): UseQueryResult<T> {
  const { textLang } = useTextLang();
  return useLearnQuery(["planner", ...parts, textLang], (c) => read(new PlannerApi(c), textLang), { enabled, keepAt: parts.length + 1 });
}
export const usePlanner = (): UseQueryResult<PlannerState> => usePlanRead(["plan"], (api, lang) => api.dashboard(lang));
export const useSprint = (n: number | null): UseQueryResult<SprintDetail> => usePlanRead(["sprint", n], (api, lang) => api.sprint(n!, lang), n !== null);
export const useSprintQuiz = (n: number): UseQueryResult<SprintQuizView> => usePlanRead(["quiz", n], (api, lang) => api.sprintQuiz(n, lang));
export const useTaskBar = (kind: "problem" | "lesson", slug: string): UseQueryResult<TaskBarView | null> => usePlanRead(["task", kind, slug], (api, lang) => api.taskBar(kind, slug, lang));
