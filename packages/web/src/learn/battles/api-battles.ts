import { useEffect, useState } from "react";
import { useQuery, useQueryClient, type UseQueryResult } from "@tanstack/react-query";
import type { BattleInvite, BattleKind, BattleLevel, BattleLobby, BattlePace, BattleView } from "@parikshaa/core/browser";
import { ApiError } from "../../api.ts";
import type { PracticeClient, ReadingOptions } from "../../practice/client.ts";
import { useLearn } from "../context.tsx";
import { learnKey, useLearnData, useLearnQuery } from "../data.tsx";
import type { TestCalls } from "../test-work.ts";

/**
 * Battles: their calls, and the hooks that read them (docs/learn/BATTLES.md; the shapes are core learn-battles.ts). An
 * answer with a clock in it keeps how far the server's was ahead of this device's as it came (`ahead`).
 */
export type Battle = BattleView & { readonly ahead: number };
export type Invite = BattleInvite & { readonly here: boolean };
export interface BattleAsk {
  readonly kind: BattleKind;
  readonly topic: string | null;
  readonly level: BattleLevel;
  readonly minutes: number;
  readonly pace?: BattlePace;
  /** The friend it is offered to. */
  readonly to?: string;
}

const clocked = (answer: BattleView): Battle => ({ ...answer, ahead: Date.parse(answer.now) - Date.now() });
const read = ({ textLang, embeds }: ReadingOptions): string => {
  const query = new URLSearchParams({ ...(textLang === undefined ? {} : { textLang }), ...(embeds === true ? { embeds: "1" } : {}) }).toString();
  return query === "" ? "" : `?${query}`;
};

export class BattlesApi {
  constructor(readonly client: PracticeClient) {}

  #post<T>(path: string, body?: object): Promise<T> {
    return this.client.request(path, { method: "POST", ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
  }
  #view = async (path: string, body?: object): Promise<Battle> => clocked(await this.#post<BattleView>(path, body));

  lobby = (): Promise<BattleLobby> => this.client.request("/battles");
  start = (ask: BattleAsk): Promise<Battle> => this.#view("/battles", ask);
  battle = async (id: string): Promise<Battle> => clocked(await this.client.request<BattleView>(at(id)));
  act = (id: string, what: "join" | "quit" | "swap" | "rematch"): Promise<Battle> => this.#view(`${at(id)}/${what}`);
  say = (id: string, words: number): Promise<Battle> => this.#view(`${at(id)}/say`, { words });
  cancel = (id: string): Promise<void> => this.#post(`${at(id)}/cancel`);
  invite = (code: string): Promise<Invite> => this.client.request(`/battles/invites/${encodeURIComponent(code)}`);
  accept = (code: string): Promise<Battle> => this.#view(`/battles/invites/${encodeURIComponent(code)}/accept`);

  /** A battle's problem, as the workspace asks for it (test-work.ts). It has one, whatever its address says. */
  within(id: string): TestCalls {
    return {
      problem: (_slug, reading) => this.client.request(`${at(id)}/problem${read(reading)}`),
      submissions: async () => (await this.client.request<{ submissions: Awaited<ReturnType<TestCalls["submissions"]>> }>(`${at(id)}/submissions`)).submissions,
      run: (_slug, language, source, input) => this.#post(`${at(id)}/run`, { language, source, ...(input === undefined ? {} : { input }) }),
      submit: (_slug, answer, language) => this.#post(`${at(id)}/submit`, { answer, ...(language === undefined ? {} : { language }) }),
      visual: (_slug, key) => this.client.request(`${at(id)}/visuals/${encodeURIComponent(key)}`),
    };
  }
}

const at = (id: string): string => `/battles/${encodeURIComponent(id)}`;

export const playPath = (id: string): string => `battles/play/${id}`;
export const resultPath = (id: string): string => `battles/result/${id}`;
/** My code in it and its editorial, once it is over. */
export const codePath = (id: string): string => `battles/code/${id}`;
export const joinPath = (code: string): string => `battles/join/${code}`;

/** The lobby. `live`: asked again every few seconds, for who waits. */
export function useLobby(live = false): UseQueryResult<BattleLobby> {
  const query = useLearnQuery(["battles", "lobby"], (client) => new BattlesApi(client).lobby(), { session: false });
  const { refetch } = query;
  useEffect(() => {
    if (!live) return;
    const timer = window.setInterval(() => (document.visibilityState === "hidden" ? undefined : void refetch()), 5_000);
    return () => window.clearInterval(timer);
  }, [live, refetch]);
  return query;
}

export const battleKey = (site: string, id: string, token: string | null) => learnKey(site, "battles", "one", id, token);

/** How often a battle is asked for: often while something may happen in it, for a while after it for a rematch. */
function every(battle: Battle | undefined): number | false {
  if (battle === undefined) return false;
  if (battle.state === "waiting" || battle.state === "ready" || battle.state === "running") return 2_000;
  return battle.state === "over" && battle.kind !== "computer" && Date.now() + battle.ahead - Date.parse(battle.endsAt ?? battle.now) < 60 * 60_000 ? 5_000 : false;
}

/**
 * My battle. Asking says that I am here, so it goes on behind other tabs too (where a browser lets it once a minute),
 * and once more, at once, when the page is looked at again.
 */
export function useBattle(id: string): UseQueryResult<Battle> {
  const { site } = useLearn();
  const { client, token, forget } = useLearnData();
  const queryClient = useQueryClient();
  const queryKey = battleKey(site, id, token);
  const query = useQuery({
    queryKey,
    queryFn: () => new BattlesApi(client).battle(id),
    enabled: token !== null,
    refetchInterval: (q) => every(q.state.data),
    refetchIntervalInBackground: true,
    refetchOnWindowFocus: "always",
    refetchOnReconnect: "always",
    retry: (count, error) => !(error instanceof ApiError && error.status < 500 && error.status !== 429) && count < 3,
  });
  const ended = token !== null && query.error instanceof ApiError && query.error.status === 401;
  useEffect(() => {
    if (ended) forget();
  }, [ended, forget]);
  const battle = query.data;
  // The problem opens on the second, not at the next asking.
  const opens = battle?.state === "ready" && battle.startsAt !== null ? Date.parse(battle.startsAt) - battle.ahead : null;
  useEffect(() => {
    if (opens === null) return;
    const timer = window.setTimeout(() => void queryClient.invalidateQueries({ queryKey: learnKey(site, "battles", "one", id) }), Math.max(0, opens - Date.now()) + 60);
    return () => window.clearTimeout(timer);
  }, [opens, queryClient, site, id]);
  return query;
}

/** Draws again every `ms` while `on`: what counts down is worked out as it is drawn. */
export function useTick(on: boolean, ms = 250): void {
  const [, tick] = useState(0);
  useEffect(() => {
    if (!on) return;
    const timer = window.setInterval(() => tick((n) => n + 1), ms);
    return () => window.clearInterval(timer);
  }, [on, ms]);
}

const REFUSED: Readonly<Record<string, string>> = {
  battles_closed: "Battles are closed while a contest runs. They open again when it is over.",
  battle_running: "You are in another battle. Finish it first.",
  battle_gone: "They are not waiting any more. Start a battle of your own, or join someone else.",
  friend_away: "Your friend is not on the page now. It starts as soon as they are back.",
  no_battle_problem: "There is no problem left here that you have not met. Pick another topic or level.",
  email_not_verified: "Confirm your email address first: the link is in your inbox. Then start the battle.",
  adult_needed: "This site is for people who are 18 or older. Say that you are, at the top of this page, then start the battle.",
};

/** What the API's refusal of a battle means here; null for what only "try again" fits. */
export function refusedBattle(error: unknown): string | null {
  if (!(error instanceof ApiError)) return null;
  if (error.status === 429) return "That was many battles in a few minutes. Wait a little and try again.";
  return Object.hasOwn(REFUSED, error.code) ? REFUSED[error.code]! : null;
}
