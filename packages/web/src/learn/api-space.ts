import type { UseQueryResult } from "@tanstack/react-query";
import type { ActivityDay, BadgeArt, BadgeTone, CompanyWindow, ProfileBody, ProfileSectionId, ProfileTotals, SmartRule } from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import type { Difficulty, PracticeClient } from "../practice/client.ts";
import { useLearnQuery } from "./data.tsx";

/**
 * My Space, profile, companies and experiences: its calls, and the hooks that read them (`useLearnQuery`, data.tsx). Lane D's own file (docs/learn/launch/tp-all/SEAM.md): in a module of
 * its own, so only the lazy pages that use it load it. Each call is a route of docs/openapi.json.
 */

export type Verdict = "offer" | "reject" | "waiting";
export interface ListCard {
  readonly id: string;
  readonly name: string;
  readonly note: string;
  readonly smart: boolean;
  /** Code problems; the quiz questions saved in it are counted apart. */
  readonly problems: number;
  readonly quizzes: number;
  readonly solved: number;
  readonly at: string | null;
}
export interface SmartRecipe {
  readonly id: string;
  readonly title: string;
  readonly what: string;
  readonly rule: SmartRule;
}
export interface ListsPage {
  readonly intro: string;
  readonly lists: readonly ListCard[];
  /** Null while smart lists are off. */
  readonly recipes: readonly SmartRecipe[] | null;
}
export interface ProblemRow {
  readonly slug: string;
  readonly title: string;
  readonly difficulty: Difficulty;
  readonly tags: readonly string[];
  readonly status: "new" | "tried" | "solved";
  readonly lastAt: string | null;
}
export interface ListView {
  readonly id: string;
  readonly name: string;
  readonly note: string;
  readonly fixed: boolean;
  readonly rule: SmartRule | null;
  readonly problems: readonly ProblemRow[];
  readonly quizzes: readonly ProblemRow[];
  /** How many more a rule naming a company would hold with company access. */
  readonly locked: number;
}
export type ByWindow = Readonly<Partial<Record<CompanyWindow, number>>>;
export interface CompanyItem {
  readonly slug: string;
  readonly name: string;
  readonly region: "global" | "india";
  readonly logo: string | null;
  readonly target: boolean;
  readonly experiences: number;
  readonly problems: ByWindow;
}
export interface CompaniesPage {
  readonly title: string;
  readonly intro: string;
  readonly windows: readonly CompanyWindow[];
  readonly first: CompanyWindow;
  readonly companies: readonly CompanyItem[];
}
export interface ExperienceItem {
  readonly id: string;
  readonly company: { readonly slug: string; readonly name: string };
  readonly role: string;
  readonly interviewed: string;
  readonly verdict: Verdict;
  readonly rounds: readonly string[];
  readonly excerpt: string;
  readonly author: string;
  readonly votes: number;
  readonly mine: boolean;
  readonly at: string;
}
export interface CompanyView extends Omit<CompanyItem, "experiences" | "problems"> {
  readonly about: string;
  readonly window: CompanyWindow;
  readonly windows: readonly CompanyWindow[];
  readonly counts: ByWindow;
  readonly solved: number;
  readonly problems: readonly (ProblemRow & { readonly times: number; readonly lastAsked: string })[];
  readonly locked: number;
  readonly levels: Readonly<Record<Difficulty, number>>;
  readonly topics: readonly { readonly tag: string; readonly problems: number }[];
  readonly experiences: { readonly total: number; readonly items: readonly ExperienceItem[] };
}
export interface Counted {
  readonly experiences: number | null;
  readonly companies: number | null;
}
export interface ExperiencesPage {
  readonly title: string;
  readonly intro: string;
  readonly rounds: readonly string[];
  readonly guide: readonly string[];
  readonly companies: readonly { readonly slug: string; readonly name: string; readonly n: number }[];
  readonly counts: Counted;
  readonly total: number;
  readonly items: readonly ExperienceItem[];
}
export interface ExperienceFilter {
  readonly company: string;
  readonly verdict: string;
  readonly round: string;
  readonly q: string;
  readonly sort: "recent" | "helpful";
  readonly page: number;
}
export interface ExperienceView extends Omit<ExperienceItem, "excerpt"> {
  readonly status: "pending" | "published" | "rejected" | "held";
  readonly tips: string;
  readonly voted: boolean;
  readonly flagged: boolean;
  readonly parts: readonly { readonly kind: string; readonly asked: string; readonly problems: readonly { readonly slug: string; readonly title: string; readonly difficulty: Difficulty }[] }[];
}
export interface ExperiencesCardView {
  readonly card: boolean;
  readonly title: string;
  readonly counts: Counted;
  readonly latest: readonly { readonly id: string; readonly company: { readonly slug: string; readonly name: string }; readonly role: string; readonly verdict: Verdict; readonly rounds: number }[];
}
export interface WriteUp {
  readonly company: string;
  readonly role: string;
  readonly interviewed: string;
  readonly verdict: Verdict;
  readonly rounds: readonly { readonly kind: string; readonly asked: string; readonly problemSlugs: readonly string[] }[];
  readonly tips: string;
  readonly anonymous: boolean;
}
export type PostKind = "experience" | "solution" | "comment" | "story";
export interface Post {
  readonly kind: PostKind;
  readonly id: string;
  readonly title: string;
  readonly text: string;
  readonly status: string;
  readonly at: string;
  readonly problem: string | null;
  /** The lesson a comment is on, when it is not on a problem. */
  readonly lesson?: string | null;
  readonly anonymous: boolean;
  /** A comment whose thread has replies by others not read yet. */
  readonly news?: boolean;
}
export interface PostsPage {
  readonly intro: string;
  readonly counts: Readonly<Record<PostKind, number>>;
  readonly posts: readonly Post[];
}
export interface LevelShare {
  readonly solved: number;
  readonly of: number;
}
/** A badge the learner holds, from Achievements (lane A's rules; api-badges.ts has their progress). */
export interface ProfileBadge {
  readonly id: string;
  readonly title: string;
  readonly line: string;
  readonly art: BadgeArt;
  readonly tone: BadgeTone;
}
export interface OpenState {
  readonly allowed: boolean;
  readonly on: boolean;
  /** They told a contest they are under 18: it stays closed. */
  readonly under18: boolean;
  readonly username: string | null;
  readonly views: number;
  readonly closedByStaff: string | null;
  readonly noticeOld: boolean;
  /** Its own page, `/u/<username>`, where the site has them. These three are absent from a server before 30 Dec 2026. */
  readonly page?: string | null;
  /** The username may change again from then; null: now. */
  readonly changesFrom?: string | null;
  /** The username they had until it became someone else's alone. */
  readonly was?: string | null;
}
export interface ProfileView {
  readonly name: string;
  readonly joinedAt: string;
  readonly today: string;
  readonly sections: readonly ProfileSectionId[];
  readonly body: ProfileBody;
  readonly days: readonly ActivityDay[];
  /** The years with anything in them, newest first; absent from a server before 27 Dec 2026. */
  readonly years?: readonly number[];
  readonly totals: ProfileTotals | null;
  readonly levels: Readonly<Record<Difficulty, LevelShare>> | null;
  readonly topics: readonly { readonly tag: string; readonly solved: number; readonly of: number }[];
  readonly badges: readonly ProfileBadge[];
}
export interface MyProfile extends ProfileView {
  readonly intro: string;
  readonly open: OpenState;
}
export interface OpenProfile extends ProfileView {
  readonly username: string;
}

const enc = encodeURIComponent;
const send = (method: "POST" | "PUT", body: unknown): RequestInit => ({ method, body: JSON.stringify(body) });

export class SpaceApi {
  readonly client: PracticeClient;

  constructor(client: PracticeClient) {
    this.client = client;
  }

  lists = () => this.client.request<ListsPage>("/space/lists");
  list = (id: string) => this.client.request<ListView>(`/space/lists/${enc(id)}`);
  makeList = (list: { readonly name: string; readonly note: string; readonly rule: SmartRule | null }) => this.client.request<{ readonly id: string; readonly name: string }>("/space/lists", send("POST", list));
  changeList = (id: string, list: { readonly name: string; readonly note: string; readonly rule?: SmartRule }) => this.client.request<{ readonly id: string; readonly name: string }>(`/space/lists/${enc(id)}`, send("PUT", list));
  deleteList = (id: string) => this.client.request<null>(`/space/lists/${enc(id)}`, { method: "DELETE" });
  preview = (rule: SmartRule) => this.client.request<{ readonly total: number; readonly problems: readonly ProblemRow[]; readonly locked: number }>("/space/lists/preview", send("POST", { rule }));

  companies = () => this.client.request<CompaniesPage>("/space/companies");
  company = (slug: string, window: CompanyWindow | null) => this.client.request<CompanyView>(`/space/companies/${enc(slug)}${window === null ? "" : `?window=${window}`}`);

  saveCompany = (slug: string, window: CompanyWindow) => this.client.request<{ readonly id: string; readonly name: string; readonly added: number; readonly problems: number }>(`/space/companies/${enc(slug)}/list`, send("POST", { window }));

  experiences = (f: ExperienceFilter, size: number) => {
    const query = new URLSearchParams({ sort: f.sort, page: String(f.page), size: String(size) });
    for (const key of ["company", "verdict", "round", "q"] as const) if (f[key] !== "") query.set(key, f[key]);
    return this.client.request<ExperiencesPage>(`/space/experiences?${query.toString()}`);
  };
  experience = (id: string) => this.client.request<ExperienceView>(`/space/experiences/${enc(id)}`);
  card = () => this.client.request<ExperiencesCardView>("/space/experiences/card");
  draft = () => this.client.request<{ readonly body: WriteUp | null; readonly updatedAt: string | null }>("/space/experiences/draft");
  saveDraft = (body: WriteUp | null) => this.client.request<{ readonly updatedAt: string | null }>("/space/experiences/draft", send("PUT", { body }));

  posts = (kind: PostKind | null, page: number, size: number) => this.client.request<PostsPage>(`/space/posts?page=${page}&size=${size}${kind === null ? "" : `&kind=${kind}`}`);
  deleteWriteUp = (id: string) => this.client.request<null>(`/space/posts/experience/${enc(id)}`, { method: "DELETE" });
  unnameWriteUp = (id: string) => this.client.request<null>(`/space/posts/experience/${enc(id)}/unname`, { method: "POST" });

  profile = () => this.client.request<MyProfile>("/space/profile");
  saveProfile = (body: ProfileBody) => this.client.request<ProfileBody>("/space/profile", send("PUT", body));
  setOpen = (to: { readonly on: false } | { readonly on: true; readonly username: string; readonly adult: true; readonly notice?: number }) => this.client.request<OpenState>("/space/profile/open", send("PUT", to));
  year = (username: string | null, year: number) => this.client.request<{ readonly year: number; readonly days: readonly ActivityDay[] }>(`/space/${username === null ? "profile" : `profiles/${enc(username)}`}/activity?year=${year}`);
  openProfile = (username: string) => this.client.request<OpenProfile>(`/space/profiles/${enc(username)}`);
}

export const isOff = (error: unknown): boolean => error instanceof ApiError && error.status === 403 && error.code === "off";
/** What the API said, when it is a sentence for the learner (a name taken, a limit), else `usual`. */
export const refusal = (error: unknown, usual: string): string => {
  const said = error instanceof ApiError && error.status >= 400 && error.status < 500 ? error.detail["message"] : undefined;
  return typeof said === "string" && said !== "" ? said : usual;
};

export const useSpaceLists = (): UseQueryResult<ListsPage> => useLearnQuery(["space", "lists"], (c) => new SpaceApi(c).lists());
export const useSpaceList = (id: string): UseQueryResult<ListView> => useLearnQuery(["space", "list", id], (c) => new SpaceApi(c).list(id));
export const useSpaceCompanies = (): UseQueryResult<CompaniesPage> => useLearnQuery(["space", "companies"], (c) => new SpaceApi(c).companies(), { session: false });
export const useSpaceCompany = (slug: string, window: CompanyWindow | null): UseQueryResult<CompanyView> => useLearnQuery(["space", "company", slug, window], (c) => new SpaceApi(c).company(slug, window), { session: false, keepAt: 3 });
export const PAGE_SIZE = 12;
export const useExperiences = (f: ExperienceFilter, enabled = true): UseQueryResult<ExperiencesPage> => useLearnQuery(["space", "experiences", f], (c) => new SpaceApi(c).experiences(f, PAGE_SIZE), { session: false, enabled, keepAt: 2 });
export const useExperience = (id: string): UseQueryResult<ExperienceView> => useLearnQuery(["space", "experience", id], (c) => new SpaceApi(c).experience(id), { session: false });
export const useExperiencesCard = (): UseQueryResult<ExperiencesCardView> => useLearnQuery(["space", "experiences-card"], (c) => new SpaceApi(c).card(), { session: false, staleTime: 5 * 60_000 });
export const usePosts = (kind: PostKind | null, page: number): UseQueryResult<PostsPage> => useLearnQuery(["space", "posts", kind, page], (c) => new SpaceApi(c).posts(kind, page, 20), { keepAt: 2 });
export const useMyProfile = (enabled = true): UseQueryResult<MyProfile> => useLearnQuery(["space", "profile"], (c) => new SpaceApi(c).profile(), { enabled });
/** One calendar year of activity: the learner's own, or an open profile's. Kept while the page is open: a past year does not change. */
export const useYear = (username: string | null, year: number | null): UseQueryResult<{ readonly year: number; readonly days: readonly ActivityDay[] }> =>
  useLearnQuery(["space", "year", username, year], (c) => new SpaceApi(c).year(username, year!), { session: username === null, enabled: year !== null, staleTime: 5 * 60_000 });
export const useOpenProfile = (username: string): UseQueryResult<OpenProfile> => useLearnQuery(["space", "open-profile", username], (c) => new SpaceApi(c).openProfile(username), { session: false });
