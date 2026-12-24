import type { CheatSection, SetKind, TextLanguage, ToolSettings, TopicText } from "@parikshaa/core/browser";
import type { ConsoleClient } from "./api.ts";

/**
 * Aptitude sets, mocks, cheat sheets and quizzes: the staff calls (lane G; docs/learn/launch/tp-all/SEAM.md). Through the console's own client (`ConsoleClient.request`: its session, its
 * errors), in a module of its own so that only the lazy pages that use it load it. Each is a route of docs/openapi.json.
 */

export type Words<T> = Readonly<Partial<Record<TextLanguage, T>>>;

export interface TopicDraft {
  readonly slug: string;
  readonly section: string;
  readonly textLanguage: TextLanguage;
  readonly videoUrl: string;
  readonly published: boolean;
  readonly words: Words<TopicText>;
}
export interface StaffTopic extends Omit<TopicDraft, "words"> {
  readonly id: string;
  readonly position: number;
  readonly version: number;
  readonly updatedBy: string;
  readonly updatedAt: string;
  readonly texts: readonly { readonly lang: TextLanguage; readonly title: string; readonly summary: string; readonly theory: boolean; readonly cheat: number }[];
}
export type StaffTopicFull = StaffTopic & TopicDraft;

export interface PaperItem {
  readonly problemId: string;
  readonly marks: number;
  readonly negative: number;
}
export interface QuestionPick {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly difficulty: "easy" | "medium" | "hard";
  readonly tags: readonly string[];
  readonly published: boolean;
  readonly kind: string;
}
interface SetFields {
  readonly kind: SetKind;
  readonly topicId: string | null;
  readonly number: number | null;
  readonly afterLesson: string | null;
  readonly textLanguage: TextLanguage;
  readonly title: string;
  readonly summary: string;
  readonly translations: Words<{ readonly title?: string | undefined; readonly summary?: string | undefined }>;
  readonly minutes: number | null;
  readonly passPercent: number | null;
  readonly shuffle: boolean;
  /** Its own "before you start"; null: the site's. */
  readonly instructions: readonly string[] | null;
  readonly published: boolean;
}
export interface SetDraft extends SetFields {
  readonly items: readonly PaperItem[];
}
export interface StaffSet extends SetFields {
  readonly id: string;
  readonly version: number;
  readonly updatedBy: string;
  readonly updatedAt: string;
  readonly questions: number;
  readonly maxScore: number;
  readonly negative: boolean;
}
export interface StaffSetFull {
  readonly set: StaffSet;
  readonly items: readonly (PaperItem & { readonly question: QuestionPick | null })[];
}
export interface LessonPick {
  readonly slug: string;
  readonly title: string;
  readonly modules: readonly string[];
}
export interface ToolsOverview {
  readonly settings: ToolSettings;
  readonly settingsVersion: number;
  readonly topics: readonly StaffTopic[];
  readonly sets: readonly StaffSet[];
}
export interface KitReport {
  readonly problems: readonly string[];
  readonly makes: readonly string[];
  readonly changes: readonly string[];
  readonly written: boolean;
}
export type { CheatSection, SetKind, TextLanguage, ToolSettings, TopicText };

const send = (method: string, body: unknown): RequestInit => ({ method, body: JSON.stringify(body) });
const at = encodeURIComponent;

export class LearnToolsApi {
  readonly client: ConsoleClient;

  constructor(client: ConsoleClient) {
    this.client = client;
  }

  overview(): Promise<ToolsOverview> {
    return this.client.request("/practice-admin/practice-tools");
  }
  saveSettings(settings: ToolSettings, version: number): Promise<{ readonly settings: ToolSettings; readonly settingsVersion: number }> {
    return this.client.request("/practice-admin/practice-tools/settings", send("PUT", { settings, version }));
  }
  importKit(kit: unknown, dryRun: boolean): Promise<KitReport> {
    return this.client.request("/practice-admin/practice-tools/import", send("POST", { kit, dryRun }));
  }

  topic(id: string): Promise<StaffTopicFull> {
    return this.client.request(`/practice-admin/aptitude-topics/${at(id)}`);
  }
  /** `version` null: a new one. */
  saveTopic(id: string | null, draft: TopicDraft, version: number | null): Promise<StaffTopicFull> {
    return this.client.request(`/practice-admin/aptitude-topics${id === null ? "" : `/${at(id)}`}`, id === null ? send("POST", draft) : send("PUT", { ...draft, version }));
  }
  orderTopics(ids: readonly string[]): Promise<void> {
    return this.client.request("/practice-admin/aptitude-topics-order", send("PUT", { ids }));
  }
  removeTopic(id: string): Promise<void> {
    return this.client.request(`/practice-admin/aptitude-topics/${at(id)}`, { method: "DELETE" });
  }

  set(id: string): Promise<StaffSetFull> {
    return this.client.request(`/practice-admin/sets/${at(id)}`);
  }
  saveSet(id: string | null, draft: SetDraft, version: number | null): Promise<StaffSetFull> {
    return this.client.request(`/practice-admin/sets${id === null ? "" : `/${at(id)}`}`, id === null ? send("POST", draft) : send("PUT", { ...draft, version }));
  }
  removeSet(id: string): Promise<void> {
    return this.client.request(`/practice-admin/sets/${at(id)}`, { method: "DELETE" });
  }

  async questions(q: string): Promise<readonly QuestionPick[]> {
    return (await this.client.request<{ questions: readonly QuestionPick[] }>(`/practice-admin/set-questions?q=${at(q)}`)).questions;
  }
  async lessons(q: string): Promise<readonly LessonPick[]> {
    return (await this.client.request<{ lessons: readonly LessonPick[] }>(`/practice-admin/quiz-lessons?q=${at(q)}`)).lessons;
  }
}
