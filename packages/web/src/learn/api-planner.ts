import type { PlanDraft, PlanEstimate, PlannerDashboard, PlannerSetup, PlanStep, ReviewSubject, SavedDraft, SprintDetail, TaskBarView } from "@parikshaa/core/browser";
import type { UseQueryResult } from "@tanstack/react-query";
import type { PracticeClient } from "../practice/client.ts";
import { useLearnQuery } from "./data.tsx";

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
  review = (draft: PlanDraft, tree: boolean) => this.#send<{ subjects: readonly ReviewSubject[] | null; estimate: PlanEstimate }>("POST", "/review", { draft, tree });
  dashboard = () => this.client.request<PlannerState>("/planner");
  create = (draft: string) => this.#send<{ plan: PlannerDashboard }>("POST", "", { draft });
  sprint = (n: number) => this.client.request<SprintDetail>(`/planner/sprints/${n}`);
  wrapSprint = (n: number) => this.#send<SprintDetail>("POST", `/sprints/${n}/wrap`);
  adjust = (input: AdjustInput, preview: boolean) => this.#send<PlanChangeView>("POST", "/adjust", { ...input, preview });
  takeBreak = (days: number, preview: boolean) => this.#send<PlanChangeView>("POST", "/break", { days, preview });
  endBreak = () => this.#send<PlanChangeView>("DELETE", "/break");
  async taskBar(kind: "problem" | "lesson", slug: string): Promise<TaskBarView | null> {
    return (await this.client.request<{ bar: TaskBarView | null }>(`/planner/task?kind=${kind}&slug=${encodeURIComponent(slug)}`)).bar;
  }
  timer = (task: string, action: "start" | "beat" | "pause") => this.#send<{ ok: true }>("POST", "/timer", { task, action });
}

export const usePlannerSetup = (): UseQueryResult<PlannerSetup> => useLearnQuery(["planner", "setup"], (c) => new PlannerApi(c).setup(), { session: false, staleTime: 60_000 });
/** Read once: the wizard keeps this copy itself as its learner chooses (planner-wizard.tsx); a write of the site's queries reads it again. */
export const usePlannerDraft = (enabled = true): UseQueryResult<DraftState> => useLearnQuery(["planner", "draft"], (c) => new PlannerApi(c).draft(), { enabled, staleTime: Infinity });
export const usePlanner = (): UseQueryResult<PlannerState> => useLearnQuery(["planner", "plan"], (c) => new PlannerApi(c).dashboard());
export const useSprint = (n: number | null): UseQueryResult<SprintDetail> => useLearnQuery(["planner", "sprint", n], (c) => new PlannerApi(c).sprint(n!), { enabled: n !== null });
export const useTaskBar = (kind: "problem" | "lesson", slug: string): UseQueryResult<TaskBarView | null> => useLearnQuery(["planner", "task", kind, slug], (c) => new PlannerApi(c).taskBar(kind, slug));
