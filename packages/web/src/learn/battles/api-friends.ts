import { useEffect } from "react";
import { useQuery, useQueryClient, type UseQueryResult } from "@tanstack/react-query";
import type { BattleBoard, FriendMessage, FriendPerson, FriendReportReason, FriendsBell, FriendsPage, FriendState, FriendTalk } from "@parikshaa/core/browser";
import { ApiError } from "../../api.ts";
import type { PracticeClient } from "../../practice/client.ts";
import { useLearn } from "../context.tsx";
import { learnKey, useLearnData, useLearnQuery } from "../data.tsx";

/** Friends in Battles: their calls, and the hooks that read them (docs/learn/BATTLES.md, "Dost"; the shapes are core learn-friends.ts). */
export type Stranger = FriendPerson & { readonly state: FriendState };
export type Opponent = Stranger & { readonly chat: boolean };

const at = (person: string): string => `/battles/friends/${encodeURIComponent(person)}`;

export class FriendsApi {
  constructor(readonly client: PracticeClient) {}

  #send<T>(method: "POST" | "PUT" | "DELETE", path: string, body?: object): Promise<T> {
    return this.client.request(path, { method, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
  }

  board = (of: "all" | "friends", page: number): Promise<BattleBoard> => this.client.request(`/battles/board?of=${of}&page=${page}`);
  bell = (): Promise<FriendsBell> => this.client.request("/battles/bell");
  page = (): Promise<FriendsPage> => this.client.request("/battles/friends");
  person = (person: string): Promise<Stranger> => this.client.request(at(person));
  ask = (person: string): Promise<{ readonly state: FriendState }> => this.#send("POST", at(person));
  remove = (person: string): Promise<void> => this.#send("DELETE", at(person));
  block = (person: string, on: boolean): Promise<void> => this.#send(on ? "PUT" : "DELETE", `${at(person)}/block`);
  agree = (noticeVersion: number): Promise<void> => this.#send("PUT", "/battles/chat", { adult: true, noticeVersion });
  talk = (person: string, before?: string): Promise<FriendTalk> => this.client.request(`${at(person)}/messages${before === undefined ? "" : `?before=${encodeURIComponent(before)}`}`);
  write = (person: string, text: string, clientKey: string): Promise<FriendMessage> => this.#send("POST", `${at(person)}/messages`, { text, clientKey });
  report = (message: string, reason: FriendReportReason): Promise<void> => this.#send("POST", `/battles/messages/${encodeURIComponent(message)}/report`, { reason });
  opponent = (battle: string): Promise<{ readonly them: Opponent | null }> => this.client.request(`/battles/${encodeURIComponent(battle)}/opponent`);
  offered = (battle: string): Promise<{ readonly to: { readonly name: string; readonly online: boolean; readonly declined: boolean } | null }> => this.client.request(`/battles/${encodeURIComponent(battle)}/offered`);
  decline = (battle: string): Promise<void> => this.#send("POST", `/battles/${encodeURIComponent(battle)}/decline`);
}

export const friendPath = (person: string): string => `battles/friends/${person}`;
export const challengePath = (person: string): string => `battles/with/${person}`;

/** Asks `query` again every `ms` while the page is looked at. */
function useEvery(refetch: () => unknown, ms: number, on = true): void {
  useEffect(() => {
    if (!on) return;
    const timer = window.setInterval(() => (document.visibilityState === "hidden" ? undefined : void refetch()), ms);
    return () => window.clearInterval(timer);
  }, [refetch, ms, on]);
}

export const useBoard = (of: "all" | "friends", page: number): UseQueryResult<BattleBoard> => useLearnQuery(["battles", "board", of, page], (client) => new FriendsApi(client).board(of, page), { session: false });

/** My friends, asked again every ten seconds: who is here, and who wrote. */
export function useFriends(): UseQueryResult<FriendsPage> {
  const query = useLearnQuery(["battles", "friends"], (client) => new FriendsApi(client).page(), {});
  useEvery(query.refetch, 10_000);
  return query;
}

export const usePerson = (person: string): UseQueryResult<Stranger> => useLearnQuery(["battles", "person", person], (client) => new FriendsApi(client).person(person), { session: false });

/** What a friend and I wrote, asked again every two seconds while it is looked at. */
export function useTalk(person: string): UseQueryResult<FriendTalk> {
  const query = useLearnQuery(["battles", "talk", person], (client) => new FriendsApi(client).talk(person), {});
  const refused = query.error instanceof ApiError && query.error.status < 500 && query.error.status !== 429;
  useEvery(query.refetch, refused ? 10_000 : 2_000);
  return query;
}

/** Whom I play, once somebody is there. */
export function useOpponent(battle: string, on: boolean): Opponent | null {
  const { site } = useLearn();
  const { client, token } = useLearnData();
  const query = useQuery({ queryKey: learnKey(site, "battles", "opponent", battle, token), queryFn: () => new FriendsApi(client).opponent(battle), enabled: on && token !== null, staleTime: 30_000 });
  return query.data?.them ?? null;
}

/** After anything between two learners: the friends, the boards and the opponent are read again. */
export function useFriendsChanged(): () => void {
  const { site } = useLearn();
  const queryClient = useQueryClient();
  return () => {
    for (const part of ["friends", "person", "board", "opponent", "bell"]) void queryClient.invalidateQueries({ queryKey: learnKey(site, "battles", part) });
  };
}

const REFUSED: Readonly<Record<string, string>> = {
  not_friends: "You are not friends. Ask them first.",
  too_many_friends: "That is as many friends or waiting requests as fit. Remove one first.",
  chat_agree: "Say that you are 18 or older first.",
  chat_closed: "Messages with them are closed just now.",
  in_battle: "Your battle or timed test is running. Messages open when it is over.",
};
export function refusedFriend(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.status === 429) return "That was a lot at once. Wait a moment and try again.";
    if (Object.hasOwn(REFUSED, error.code)) return REFUSED[error.code]!;
    if (error.status === 404) return "Nobody has this code. Ask your friend to send it again.";
  }
  return "That did not go through. Try again.";
}
