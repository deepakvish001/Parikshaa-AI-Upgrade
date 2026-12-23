import type { UseQueryResult } from "@tanstack/react-query";
import type { HelpIcon, HelpKind, LearnerPreferences, LiveOutage, ReportKind, ReportStatus, ReportTopic, SignInEnd, SignInMethod, TextLanguage } from "@parikshaa/core/browser";
import type { PracticeClient } from "../practice/client.ts";
import { useLearnQuery } from "./data.tsx";

/**
 * Account, reports and help: its calls, and the hooks that read them (`useLearnQuery`, data.tsx). Lane E's own file (docs/learn/launch/tp-all/SEAM.md): in a module of
 * its own, so only the lazy pages that use it load it. Each call is a route of docs/openapi.json.
 */

export interface AccountOverview {
  readonly name: string;
  readonly email: string;
  readonly emailVerified: boolean;
  readonly createdAt: string;
  readonly hasPassword: boolean;
}

export interface SavedPreferences {
  readonly preferences: LearnerPreferences;
  readonly updatedAt: string | null;
}

export interface SessionView {
  readonly id: string;
  readonly current: boolean;
  readonly startedAt: string;
  readonly expiresAt: string;
  readonly device: string | null;
  readonly method: SignInMethod | null;
}

export interface SignInView {
  readonly id: string;
  readonly current: boolean;
  readonly device: string;
  readonly method: SignInMethod;
  readonly at: string;
  readonly end: SignInEnd;
  readonly sameNetwork: boolean | null;
}

export interface Sessions {
  readonly sessions: readonly SessionView[];
  /** Null while the site keeps no sign-in history. */
  readonly history: readonly SignInView[] | null;
  readonly historyDays: number;
}

export interface Report {
  readonly id: string;
  readonly kind: ReportKind;
  readonly ref: { readonly id: string; readonly slug: string; readonly title: string } | null;
  readonly topic: ReportTopic;
  readonly body: string;
  readonly status: ReportStatus;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly unread: boolean;
}

export interface ReportThread {
  readonly report: Report;
  readonly messages: readonly { readonly id: string; readonly author: "learner" | "staff"; readonly body: string; readonly at: string }[];
}

export interface NewReport {
  readonly key: string;
  readonly kind: ReportKind;
  readonly slug?: string;
  readonly topic: ReportTopic;
  readonly body: string;
  readonly device: boolean;
}

export interface HelpIndex {
  readonly categories: readonly { readonly slug: string; readonly title: string; readonly icon: HelpIcon; readonly count: number }[];
  readonly articles: readonly { readonly slug: string; readonly title: string; readonly kind: HelpKind; readonly category: string }[];
}

export interface HelpPage {
  readonly slug: string;
  readonly kind: HelpKind;
  readonly title: string;
  readonly body: string;
  readonly textLanguage: TextLanguage;
  readonly textLanguages: readonly TextLanguage[];
  readonly category: { readonly slug: string; readonly title: string };
  readonly updatedAt: string;
  readonly more: readonly { readonly slug: string; readonly title: string }[];
}

const json = (method: "POST" | "PUT", body?: object): RequestInit => ({ method, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });

export class AccountApi {
  readonly client: PracticeClient;

  constructor(client: PracticeClient) {
    this.client = client;
  }

  overview(): Promise<AccountOverview> {
    return this.client.request("/account");
  }
  preferences(): Promise<SavedPreferences> {
    return this.client.request("/account/preferences");
  }
  savePreferences(preferences: LearnerPreferences): Promise<SavedPreferences> {
    return this.client.request("/account/preferences", json("PUT", preferences));
  }
  sessions(): Promise<Sessions> {
    return this.client.request("/account/sessions");
  }
  async endSession(id: string): Promise<void> {
    await this.client.request(`/account/sessions/${encodeURIComponent(id)}`, { method: "DELETE" });
  }
  endOthers(): Promise<{ readonly ended: number }> {
    return this.client.request("/account/sessions/end-others", json("POST"));
  }
  changePassword(current: string, next: string): Promise<{ readonly ended: number }> {
    return this.client.request("/account/password", json("POST", { current, next }));
  }
  /** Everything the site keeps of the learner, as one JSON document. */
  export(): Promise<Record<string, unknown>> {
    return this.client.request("/account/export");
  }

  sendReport(report: NewReport): Promise<{ readonly id: string }> {
    return this.client.request("/reports", json("POST", report));
  }
  async reports(): Promise<readonly Report[]> {
    return (await this.client.request<{ reports: Report[] }>("/reports")).reports;
  }
  report(id: string): Promise<ReportThread> {
    return this.client.request(`/reports/${encodeURIComponent(id)}`);
  }
  async seen(id: string): Promise<void> {
    await this.client.request(`/reports/${encodeURIComponent(id)}/seen`, json("POST"));
  }
  reply(id: string, body: string): Promise<ReportThread> {
    return this.client.request(`/reports/${encodeURIComponent(id)}/messages`, json("POST", { body }));
  }

  help(q: string, textLang: TextLanguage): Promise<HelpIndex> {
    return this.client.request(`/help?${new URLSearchParams({ ...(q === "" ? {} : { q }), textLang }).toString()}`);
  }
  helpPage(slug: string, textLang: TextLanguage): Promise<HelpPage> {
    return this.client.request(`/help/${encodeURIComponent(slug)}?textLang=${textLang}`);
  }
  async outages(): Promise<readonly LiveOutage[]> {
    return (await this.client.request<{ outages: LiveOutage[] }>("/outages")).outages;
  }
}

export const useOverview = (): UseQueryResult<AccountOverview> => useLearnQuery(["account"], (c) => new AccountApi(c).overview());
export const usePreferences = (enabled = true): UseQueryResult<SavedPreferences> => useLearnQuery(["account", "preferences"], (c) => new AccountApi(c).preferences(), { enabled });
export const useSessions = (): UseQueryResult<Sessions> => useLearnQuery(["account", "sessions"], (c) => new AccountApi(c).sessions());
export const useReports = (): UseQueryResult<readonly Report[]> => useLearnQuery(["reports"], (c) => new AccountApi(c).reports());
export const useReport = (id: string): UseQueryResult<ReportThread> => useLearnQuery(["reports", id], (c) => new AccountApi(c).report(id));
/** The last answer stays while a new search or the other reading language loads. */
export const useHelp = (q: string, textLang: TextLanguage): UseQueryResult<HelpIndex> => useLearnQuery(["help", textLang, q], (c) => new AccountApi(c).help(q, textLang), { session: false, keepAt: 2 });
export const useHelpPage = (slug: string, textLang: TextLanguage, enabled = true): UseQueryResult<HelpPage> =>
  useLearnQuery(["help-page", slug, textLang], (c) => new AccountApi(c).helpPage(slug, textLang), { session: false, enabled, keepAt: 2 });
