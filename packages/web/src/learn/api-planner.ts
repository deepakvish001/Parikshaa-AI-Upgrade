import type { CandidateQuestion, CompanyItem, PlanCard, PlanDraft, PlanEstimate, PlanHistoryEntry, PlannerDashboard, PlannerTask, PlannerSetup, PlanPicks, PlanPreview, PlanSpan, PlanStep, PlanUnderstanding, ReviewSubject, SavedDraft, SprintDetail, TaskBarView } from "@parikshaa/core/browser";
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
  /** Open tasks on another day than before. */
  readonly shifted: number;
  /** Minutes more on a study day, to keep the last day. */
  readonly moreMinutes: number;
}
/** Every task of the open plan, in order. */
export interface PlanTasks {
  readonly plan: string;
  readonly today: string;
  readonly tasks: readonly PlannerTask[];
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
  /** The plan on the page: the server refuses the change when another has been opened since. */
  readonly plan: string;
  /** Minutes of each day of the week, Sunday first, 0 for a day off. */
  readonly dayMinutes?: readonly number[];
  readonly span?: PlanSpan;
  readonly fit: "move" | "keep";
}

export class PlannerApi {
  readonly client: PracticeClient;

  constructor(client: PracticeClient) {
    this.client = client;
  }

  #send<T>(method: "POST" | "PUT" | "PATCH" | "DELETE", path: string, body?: object): Promise<T> {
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
  plans = async (lang: TextLang) => (await this.client.request<{ plans: readonly PlanCard[] }>(`/planner/plans?textLang=${lang}`)).plans;
  openPlan = (plan: string) => this.#send<{ ok: true }>("POST", `/plans/${encodeURIComponent(plan)}/open`);
  adoptPlan = (plan: string) => this.#send<{ ok: true }>("POST", `/plans/${encodeURIComponent(plan)}/adopt`);
  renamePlan = (plan: string, name: string) => this.#send<{ ok: true }>("PATCH", `/plans/${encodeURIComponent(plan)}`, { name });
  deletePlan = (plan: string) => this.#send<{ ok: true }>("DELETE", `/plans/${encodeURIComponent(plan)}`);
  tasks = (lang: TextLang) => this.client.request<PlanTasks>(`/planner/tasks?textLang=${lang}`);
  moveTask = (task: string, day: string) => this.#send<{ day: string; finishOn: string }>("POST", `/tasks/${encodeURIComponent(task)}/move`, { day });
  history = async () => (await this.client.request<{ changes: readonly PlanHistoryEntry[] }>("/planner/history")).changes;
  undo = (change: string) => this.#send<{ ok: true }>("POST", "/history/undo", { change });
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
export const usePlans = (enabled = true): UseQueryResult<readonly PlanCard[]> => usePlanRead(["plans"], (api, lang) => api.plans(lang), enabled);
/** `plan` is in the key: another one opened reads its own. */
export const usePlanTasks = (plan: string): UseQueryResult<PlanTasks> => usePlanRead(["tasks", plan], (api, lang) => api.tasks(lang));
export const usePlanHistory = (plan: string): UseQueryResult<readonly PlanHistoryEntry[]> => useLearnQuery(["planner", "history", plan], (c) => new PlannerApi(c).history());
