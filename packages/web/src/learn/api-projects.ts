import { useEffect } from "react";
import { useQueryClient, type UseQueryResult } from "@tanstack/react-query";
import type { ProjectBoard, ProjectDecided, ProjectLanguage, ProjectList, ProjectPage, ProjectReference, ProjectRunning, ProjectRunView, ProjectTalk, ProjectVotes } from "@parikshaa/core/browser";
import type { WebFiles } from "@parikshaa/core/web";
import type { RunOutcome } from "../api.ts";
import type { PracticeClient, ReadingOptions } from "../practice/client.ts";
import { useUp, type Ahead } from "./api-stage-tests.ts";
import { useLearn } from "./context.tsx";
import { learnKey, useLearnQuery, useReading } from "./data.tsx";

/**
 * Projects (docs/learn/PROJECTS-PLAN.md): their calls, and the hooks that read them. The shapes are the API's
 * (@parikshaa/core learn-projects.ts); an answer with a clock in it also keeps how far the server's was ahead of this
 * device's as it came (`ahead`), as a stage test's does.
 */
export type Run = Ahead<ProjectRunView>;
export type Running = Ahead<ProjectRunning>;
export type List = Omit<ProjectList, "running"> & { readonly running: Running | null };
export type Page = Omit<ProjectPage, "running"> & { readonly running: Running | null };

const clocked = <T extends { readonly now: string }>(answer: T): Ahead<T> => ({ ...answer, ahead: Date.parse(answer.now) - Date.now() });
const maybe = <T extends { readonly now: string }>(answer: T | null) => (answer === null ? null : clocked(answer));
const read = ({ textLang }: ReadingOptions): string => (textLang === undefined ? "" : `?textLang=${encodeURIComponent(textLang)}`);
const at = (id: string, rest = ""): string => `/project-runs/${encodeURIComponent(id)}${rest}`;

export class ProjectsApi {
  constructor(
    readonly client: PracticeClient,
    readonly reading: ReadingOptions = {},
  ) {}

  #send<T>(method: "POST" | "PUT", path: string, body?: object, init: RequestInit = {}): Promise<T> {
    return this.client.request(path, { ...init, method, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
  }
  async #run(path: string, body?: object): Promise<Run> {
    return clocked(await this.#send<ProjectRunView>("POST", `${path}${read(this.reading)}`, body));
  }

  list = async (): Promise<List> => {
    const got = await this.client.request<ProjectList>(`/projects${read(this.reading)}`);
    return { ...got, running: maybe(got.running) };
  };
  page = async (slug: string): Promise<Page> => {
    const got = await this.client.request<ProjectPage>(`/projects/${encodeURIComponent(slug)}${read(this.reading)}`);
    return { ...got, running: maybe(got.running) };
  };
  /** Starts the clock, or answers the run whose clock runs, of whichever project it is. */
  start = (slug: string, language: ProjectLanguage) => this.#run(`/projects/${encodeURIComponent(slug)}/runs`, { language });
  run = async (id: string): Promise<Run> => clocked(await this.client.request<ProjectRunView>(`${at(id)}${read(this.reading)}`));
  save = (id: string, files: WebFiles, saves: number, leaving = false) => this.#send<{ readonly saves: number }>("PUT", at(id, "/files"), { files, saves }, leaving ? { keepalive: true } : {});
  tryOut = (id: string, files: WebFiles, input?: string) => this.#send<RunOutcome>("POST", at(id, "/run"), { files, ...(input === undefined ? {} : { input }) });
  queue = () => this.client.request<{ readonly ahead: number }>("/project-queue");
  submit = (id: string, files: WebFiles, saves: number) => this.#run(at(id, "/submit"), { files, saves });
  extend = (id: string) => this.#run(at(id, "/extend"));
  end = (id: string) => this.#run(at(id, "/end"));
  answer = (id: string, question: number, answer: string) => this.#run(at(id, "/words"), { question, answer });
  mark = (id: string, question: number, mark: number) => this.#run(at(id, "/words"), { question, mark });
  talk = (id: string) => this.client.request<ProjectTalk>(at(id, "/talk"));
  /** Sahayak reads the files as last saved, `saves`. */
  ask = (id: string, text: string, saves: number) => this.#send<ProjectTalk>("POST", at(id, "/ask"), { text, saves });
  decide = (id: string, n: number, yes: boolean, reason: string, saves: number) => this.#send<ProjectDecided>("POST", at(id, `/changes/${n}`), { yes, reason, saves });
  vote = (slug: string, said: ProjectVotes["mine"]) => this.#send<ProjectVotes>("PUT", `/projects/${encodeURIComponent(slug)}/votes`, said);
  reference = (id: string) => this.client.request<ProjectReference>(`${at(id, "/reference")}${read(this.reading)}`);
}

export const useProjects = (): UseQueryResult<List> => useReading(["projects"], (client, reading) => new ProjectsApi(client, reading).list(), { session: false });
export const useProject = (slug: string): UseQueryResult<Page> => useReading(["projects", "page", slug], (client, reading) => new ProjectsApi(client, reading).page(slug), { session: false });

/** Who did it best, and where I stand: for one who is signed in, where the site has such boards. */
export const useProjectBoard = (slug: string): UseQueryResult<ProjectBoard> => useLearnQuery(["projects", "board", slug], (client) => client.request<ProjectBoard>(`/projects/${encodeURIComponent(slug)}/board`));

/** While the judge has something of mine, and while the server has yet to say that my time is over. */
const POLL_MS = 2_500;

/**
 * My run. The server's word ends its clock, not this page's: once the time is up it is read until that says so. While a
 * submission waits for the judge it is read until its points are there. Coming back to the tab reads it again.
 */
export function useRun(id: string): UseQueryResult<Run> {
  const { site } = useLearn();
  const queryClient = useQueryClient();
  const query = useReading(["projects", "run", id], (client, reading) => new ProjectsApi(client, reading).run(id), {});
  const run = query.data;
  const running = run?.state === "running";
  const up = useUp(running ? Date.parse(run.endsAt) - run.ahead : null);
  const waits = run?.submissions.some((s) => s.points === null) === true;
  const { refetch } = query;
  useEffect(() => {
    if (!(waits || (running && up))) return;
    const timer = window.setInterval(() => void refetch(), POLL_MS);
    return () => window.clearInterval(timer);
  }, [waits, running, up, refetch]);
  useEffect(() => {
    if (run === undefined || run.state === "over") return;
    const back = () => {
      if (document.visibilityState !== "hidden") void refetch();
    };
    document.addEventListener("visibilitychange", back);
    return () => document.removeEventListener("visibilitychange", back);
  }, [run === undefined || run.state === "over", refetch]);
  // The list and the project's page have its points too.
  const points = run?.submissions.find((s) => s.points !== null)?.id;
  const state = run?.state;
  useEffect(() => {
    if (state !== undefined) void queryClient.invalidateQueries({ queryKey: learnKey(site, "projects"), predicate: (q) => q.queryKey[3] !== "run" });
  }, [points, state, queryClient, site]);
  return query;
}

export const projectPath = (slug: string): string => `build/${slug}`;
export const workPath = (id: string): string => `build/work/${id}`;
export const resultPath = (id: string): string => `build/run/${id}`;
