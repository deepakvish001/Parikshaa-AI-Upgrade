import type { UseQueryResult } from "@tanstack/react-query";
import type { AptitudeHub, CandidateQuestion, CodeFolder, IdeLanguage, SavedFile, SavedFileFull, SetCard, SetIntro, TextLanguage, TopicPage } from "@parikshaa/core/browser";
import type { RunOutcome } from "../api.ts";
import type { PracticeClient } from "../practice/client.ts";
import { useLearnData, useLearnQuery, useReading } from "./data.tsx";
import type { TextLang } from "./text-lang.ts";
import type { LearnMedia } from "./visuals.tsx";

/**
 * Aptitude, core CS, the IDE and saved code: its calls, and the hooks that read them (`useLearnQuery`, data.tsx). Lane G's own file (docs/learn/launch/tp-all/SEAM.md): in a module of
 * its own, so only the lazy pages that use it load it. Each call is a route of docs/openapi.json.
 */

export interface AttemptQuestion {
  readonly title: string;
  readonly question: CandidateQuestion;
  readonly media: readonly LearnMedia[];
  readonly marks: number;
  readonly negative: number;
  readonly textLanguage: TextLanguage;
  readonly textLanguages: readonly TextLanguage[];
}
export interface QuestionResult {
  readonly outcome: "right" | "partly" | "wrong" | "skipped" | "void" | "held";
  readonly awarded: number | null;
  readonly key: string | null;
  readonly solution: string | null;
  readonly closed: boolean;
}
export interface AttemptResult {
  /** A contest with one of the questions runs now: what would tell its answer is null until it ends. */
  readonly held: boolean;
  readonly score: number | null;
  readonly maxScore: number;
  readonly percent: number | null;
  readonly passed: boolean | null;
  readonly right: number | null;
  readonly wrong: number | null;
  readonly skipped: number;
  readonly seconds: number;
  readonly items: readonly QuestionResult[];
}
export interface Attempt {
  readonly id: string;
  readonly set: SetCard & { readonly passPercent: number | null };
  readonly state: "open" | "done";
  readonly startedAt: string;
  readonly endsAt: string | null;
  /** The server's clock when it answered: the page counts down from it. */
  readonly now: string;
  readonly submittedAt: string | null;
  readonly answers: Readonly<Record<string, string>>;
  readonly flags: readonly number[];
  readonly questions: readonly (AttemptQuestion | null)[];
  readonly result: AttemptResult | null;
}
export interface IdeOffer {
  readonly languages: readonly { readonly id: IdeLanguage; readonly starter: string }[];
  readonly limits: { readonly seconds: number; readonly mb: number };
}
export interface CoreCsView {
  /** The catalog hub on show. */
  readonly hub: string;
  readonly practiceTitle: string;
  readonly topics: readonly { readonly section: string; readonly topic: string; readonly questions: number }[];
}
export interface SavedCodeList {
  readonly folders: readonly CodeFolder[];
  readonly files: readonly SavedFile[];
}
export interface FileFields {
  readonly folderId: string | null;
  readonly title: string;
  readonly language: IdeLanguage;
  readonly source: string;
  readonly input: string;
}

const json = (method: string, body: unknown): RequestInit => ({ method, body: JSON.stringify(body) });
const at = encodeURIComponent;

export class ToolsApi {
  readonly client: PracticeClient;

  constructor(client: PracticeClient) {
    this.client = client;
  }

  aptitude(lang: TextLang): Promise<AptitudeHub> {
    return this.client.request(`/aptitude?textLang=${lang}`);
  }
  topic(slug: string, lang: TextLang): Promise<TopicPage> {
    return this.client.request(`/aptitude/topics/${at(slug)}?textLang=${lang}`);
  }
  set(id: string, lang: TextLang): Promise<SetIntro> {
    return this.client.request(`/sets/${at(id)}?textLang=${lang}`);
  }
  async lessonQuizzes(lesson: string, lang: TextLang): Promise<readonly SetCard[]> {
    return (await this.client.request<{ quizzes: readonly SetCard[] }>(`/lessons/${at(lesson)}/quizzes?textLang=${lang}`)).quizzes;
  }
  start(id: string, lang: TextLang): Promise<Attempt> {
    return this.client.request(`/sets/${at(id)}/attempts?textLang=${lang}`, { method: "POST" });
  }
  attempt(id: string, lang: TextLang): Promise<Attempt> {
    return this.client.request(`/set-attempts/${at(id)}?textLang=${lang}`);
  }
  async saveAnswers(id: string, answers: Readonly<Record<string, string>>, flags: readonly number[]): Promise<void> {
    await this.client.request(`/set-attempts/${at(id)}/answers`, json("PUT", { answers, flags }));
  }
  submit(id: string, answers: Readonly<Record<string, string>>, lang: TextLang): Promise<Attempt> {
    return this.client.request(`/set-attempts/${at(id)}/submit?textLang=${lang}`, json("POST", { answers }));
  }

  coreCs(): Promise<CoreCsView> {
    return this.client.request("/core-cs");
  }

  ide(): Promise<IdeOffer> {
    return this.client.request("/ide");
  }
  run(language: string, source: string, input: string): Promise<RunOutcome> {
    return this.client.request("/ide/run", json("POST", { language, source, ...(input === "" ? {} : { input }) }));
  }
  savedCode(): Promise<SavedCodeList> {
    return this.client.request("/saved-code");
  }
  file(id: string): Promise<SavedFileFull> {
    return this.client.request(`/saved-code/files/${at(id)}`);
  }
  addFile(id: string, file: FileFields): Promise<SavedFile> {
    return this.client.request("/saved-code/files", json("POST", { id, ...file }));
  }
  changeFile(id: string, version: number, change: Partial<FileFields>): Promise<SavedFile> {
    return this.client.request(`/saved-code/files/${at(id)}`, json("PATCH", { version, ...change }));
  }
  async removeFile(id: string): Promise<void> {
    await this.client.request(`/saved-code/files/${at(id)}`, { method: "DELETE" });
  }
  addFolder(name: string): Promise<CodeFolder> {
    return this.client.request("/saved-code/folders", json("POST", { name }));
  }
  async renameFolder(id: string, name: string): Promise<void> {
    await this.client.request(`/saved-code/folders/${at(id)}`, json("PATCH", { name }));
  }
  async removeFolder(id: string): Promise<void> {
    await this.client.request(`/saved-code/folders/${at(id)}`, { method: "DELETE" });
  }
}

export const useTools = (): ToolsApi => new ToolsApi(useLearnData().client);

/** In the reading language (data.tsx `useReading`): a switch keeps the page on show until the other language comes, and when it does not come. */
const useRead = <T>(parts: readonly unknown[], read: (api: ToolsApi, lang: TextLang) => Promise<T>, options: { readonly session?: boolean; readonly enabled?: boolean } = {}): UseQueryResult<T> =>
  useReading(parts, (client, reading) => read(new ToolsApi(client), reading.textLang ?? "en"), { session: false, ...options });

export const useAptitude = () => useRead(["aptitude"], (api, lang) => api.aptitude(lang));
export const useTopic = (slug: string) => useRead(["aptitude-topic", slug], (api, lang) => api.topic(slug, lang));
export const useSet = (id: string | null) => useRead(["set", id], (api, lang) => api.set(id ?? "", lang), { enabled: id !== null });
export const useLessonQuizzes = (lesson: string) => useRead(["lesson-quizzes", lesson], (api, lang) => api.lessonQuizzes(lesson, lang));
export const attemptKey = (id: string, lang: TextLang) => ["set-attempt", id, lang] as const;
export const useAttempt = (id: string) => useRead(["set-attempt", id], (api, lang) => api.attempt(id, lang), { session: true });
export const useCoreCs = () => useLearnQuery(["core-cs"], (client) => new ToolsApi(client).coreCs(), { session: false });
export const useIdeOffer = () => useLearnQuery(["ide"], (client) => new ToolsApi(client).ide(), { session: false, staleTime: 5 * 60_000 });
export const useSavedCode = (enabled = true) => useLearnQuery(["saved-code"], (client) => new ToolsApi(client).savedCode(), { enabled });
export const useSavedFile = (id: string | null) => useLearnQuery(["saved-file", id], (client) => new ToolsApi(client).file(id ?? ""), { enabled: id !== null });
