import { useMutation, useQuery, useQueryClient, type UseQueryResult } from "@tanstack/react-query";
import type { CodeAnswerGiven, ShownCodeQuestion } from "@parikshaa/core/code-questions";
import type { ProofCheckView, ProofPage, ProofStanding } from "@parikshaa/core/proof";
import { ApiError } from "../api.ts";
import type { PracticeClient } from "../practice/client.ts";
import { useLearn } from "./context.tsx";
import { learnKey, useLearnData, useLearnQuery } from "./data.tsx";

/** Verified solves and the Pramaan Score: their calls (`/practice/{site}/proof…`; api learn-proof-routes.ts), and the hooks that read and change them. */

/** A set as it came, and how far the server's clock was ahead of this device's then: a page drawn later counts right. */
export type Check = ProofCheckView<ShownCodeQuestion> & { readonly ahead: number };
export type { ProofPage, ProofStanding };

const at = encodeURIComponent;
const clocked = (check: ProofCheckView<ShownCodeQuestion>): Check => ({ ...check, ahead: Date.parse(check.now) - Date.now() });
const send = async (client: PracticeClient, path: string, body?: object): Promise<Check> => clocked(await client.request(path, { method: "POST", ...(body === undefined ? {} : { body: JSON.stringify(body) }) }));

export const useProofPage = (): UseQueryResult<ProofPage> => useLearnQuery(["proof"], (client) => client.request<ProofPage>("/proof"));
export const useStanding = (slug: string): UseQueryResult<ProofStanding> => useLearnQuery(["proof", "problem", slug], (client) => client.request<ProofStanding>(`/proof/problems/${at(slug)}`));

/** While the judge makes the questions, how often the page asks after them. */
const POLL_MS = 2_500;

const checkKey = (site: string, id: string, token: string | null) => learnKey(site, "proof", "check", id, token);
export function useCheck(id: string): UseQueryResult<Check> {
  const { site, client, token } = useLearnData();
  return useQuery({
    queryKey: checkKey(site, id, token),
    queryFn: async () => clocked(await client.request<ProofCheckView<ShownCodeQuestion>>(`/proof/checks/${at(id)}`)),
    enabled: token !== null,
    // An open set changes by the learner's own hand alone: reading it again would only move the page under them.
    staleTime: Infinity,
    refetchInterval: (query) => (query.state.data?.state === "waiting" ? POLL_MS : false),
  });
}

const REFUSED: Readonly<Record<string, string>> = {
  not_yet: "There is nothing to ask about on that problem just now. This page is fresh now: look again.",
  in_live_contest: "This problem is in a contest running now. Ask again once it ends.",
  too_many_runs: "That was a lot of questions at once. Try again in a few minutes.",
  limit_reached: "You have appealed this already. The answer comes here.",
  sign_in_required: "Your session has ended. Sign in again to go on.",
};
const saidOf = (error: unknown): string =>
  error instanceof ApiError ? (REFUSED[error.code] ?? (error.status === 503 ? "The judge could not take this just now. Try again in a minute." : "That did not go through. Nothing is lost: try again.")) : "You seem to be offline. Nothing is lost: try again.";

function useProofChange<Ask, Answer>(change: (client: PracticeClient, ask: Ask) => Promise<Answer>, done?: (answer: Answer) => void) {
  const { site, client } = useLearnData();
  const { notify } = useLearn();
  const cache = useQueryClient();
  return useMutation({
    mutationFn: (ask: Ask) => change(client, ask),
    onSuccess: (answer) => {
      done?.(answer);
      // The score, and every problem's standing; a set itself is what the answer was.
      void cache.invalidateQueries({ queryKey: learnKey(site, "proof"), predicate: (q) => !q.queryKey.includes("check") });
    },
    onError: (error) => {
      notify({ tone: "error", text: saidOf(error) });
      if (error instanceof ApiError && error.code === "not_yet") void cache.invalidateQueries({ queryKey: learnKey(site, "proof") });
    },
  });
}

function useKeep(): (check: Check) => void {
  const { site, token } = useLearnData();
  const cache = useQueryClient();
  return (check) => cache.setQueryData(checkKey(site, check.id, token), check);
}

/** Ask for a problem's questions, and go to their page. */
export function useAsk() {
  const { go } = useLearn();
  const keep = useKeep();
  return useProofChange((client, slug: string) => send(client, `/proof/problems/${at(slug)}`), (check) => {
    keep(check);
    go(`pramaan/check/${check.id}`);
  });
}
export const useOpen = (id: string) => useProofChange((client, _: null) => send(client, `/proof/checks/${at(id)}/open`), useKeep());
export const useAnswer = (id: string) => useProofChange((client, answers: readonly CodeAnswerGiven[]) => send(client, `/proof/checks/${at(id)}/answers`, { answers }), useKeep());
export const useAppeal = () => useProofChange((client, { seq, body }: { readonly seq: number; readonly body: string }) => client.request<null>(`/proof/history/${seq}/appeal`, { method: "POST", body: JSON.stringify({ body }) }));
export const useCompanies = () => useProofChange((client, show: boolean) => client.request<null>("/proof/companies", { method: "PUT", body: JSON.stringify({ show }) }));
