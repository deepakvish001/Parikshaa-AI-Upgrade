import { useState } from "react";
import { useMutation, useQueryClient, type UseQueryResult } from "@tanstack/react-query";
import type { AiDrillSaid, AiDrillView, AiExplainMark, AiLabView, AiLesson, AiReadView, AiReport, AiWorkHome } from "@parikshaa/core/ai-work";
import { ApiError } from "../api.ts";
import type { PracticeClient } from "../practice/client.ts";
import { useLearn } from "./context.tsx";
import { learnKey, useLearnData, useLearnQuery } from "./data.tsx";

/** Work with AI's calls (docs/openapi.json, `/practice/{site}/ai-work…`; api learn-ai-work-routes.ts), and the hooks that read and change them. */

export type DrillAsk = { readonly do: "pick"; readonly line: number } | { readonly do: "prove"; readonly args: readonly string[] } | { readonly do: "fix"; readonly line: string } | { readonly do: "show" } | { readonly do: "again" };
export type ReadAsk = { readonly do: "answer"; readonly n: number; readonly value: number } | { readonly do: "write"; readonly n: number; readonly text: string } | { readonly do: "again" };
export type LabAsk =
  | { readonly do: "plan"; readonly checks: Readonly<Record<string, string>>; readonly not: string; readonly risk: string }
  | { readonly do: "ask"; readonly text: string }
  | { readonly do: "decide"; readonly yes: boolean; readonly why: string }
  | { readonly do: "save"; readonly file: string; readonly source: string }
  | { readonly do: "restore"; readonly file: string }
  | { readonly do: "run" }
  | { readonly do: "answer"; readonly n: number; readonly text: string }
  | { readonly do: "mark"; readonly n: number; readonly mark: AiExplainMark }
  | { readonly do: "finish" }
  | { readonly do: "again" };

const at = encodeURIComponent;
const post = (body: unknown): RequestInit => ({ method: "POST", body: JSON.stringify(body) });
const read = <T>(parts: readonly unknown[], path: string, session = false): UseQueryResult<T> => useLearnQuery(["ai-work", ...parts], (client) => client.request<T>(path), { session });

export const useAiHome = () => read<AiWorkHome>([], "/ai-work");
export const useAiLesson = (id: string) => read<AiLesson>(["lesson", id], `/ai-work/lessons/${at(id)}`);
export const useAiDrill = (id: string) => read<AiDrillView>(["drill", id], `/ai-work/drills/${at(id)}`);
export const useAiReading = () => read<AiReadView>(["reading"], "/ai-work/reading");
export const useAiLab = (id: string) => read<AiLabView>(["lab", id], `/ai-work/labs/${at(id)}`);
export const useAiReport = () => read<AiReport>(["report"], "/ai-work/report", true);

const REFUSED: Readonly<Record<string, string>> = {
  too_many_runs: "That was a lot of runs at once. Wait a few seconds and run it again.",
  too_many: "That was a lot at once. Wait a few seconds and try again.",
  not_yet: "This page was out of date. It is fresh now: try again.",
  sign_in_required: "Your session has ended. Sign in again to go on.",
};
const saidOf = (error: unknown): string =>
  error instanceof ApiError ? (REFUSED[error.code] ?? (error.status === 429 ? REFUSED["too_many"]! : error.status === 503 ? "The code runner could not take this just now. Try again in a minute." : "That did not go through. Nothing is lost: try again.")) : "You seem to be offline. Nothing is lost: try again.";

/**
 * A page that moves on by one thing at a time: `step` sends it and the answer is the page as it now stands, which every
 * other page of this part then reads anew. A refusal is said above the page, and a page that was behind is read again.
 */
function useStep<Ask, Answer>(parts: readonly unknown[], send: (client: PracticeClient, ask: Ask) => Promise<Answer>, keep: (answer: Answer) => unknown) {
  const { site, client, token } = useLearnData();
  const { notify } = useLearn();
  const cache = useQueryClient();
  const key = learnKey(site, "ai-work", ...parts, token);
  const { mutateAsync, isPending, variables } = useMutation({
    mutationFn: (ask: Ask) => send(client, ask),
    onSuccess: (answer) => {
      cache.setQueryData(key, keep(answer));
      void cache.invalidateQueries({ queryKey: learnKey(site, "ai-work"), refetchType: "none" });
      cache.setQueryData(key, keep(answer));
    },
    onError: (error) => {
      notify({ tone: "error", text: saidOf(error) });
      if (error instanceof ApiError && error.code === "not_yet") void cache.invalidateQueries({ queryKey: key });
    },
  });
  /** The answer, or null when it was refused (and said so). */
  const step = (ask: Ask): Promise<Answer | null> => mutateAsync(ask).catch(() => null);
  return { step, busy: isPending ? variables : null };
}

export function useDrillStep(id: string) {
  const [said, setSaid] = useState<AiDrillSaid | null>(null);
  const { step, busy } = useStep<DrillAsk, { readonly drill: AiDrillView; readonly said: AiDrillSaid | null }>(["drill", id], (client, ask) => client.request(`/ai-work/drills/${at(id)}`, post(ask)), (a) => a.drill);
  return {
    said,
    busy: busy !== null,
    step: async (ask: DrillAsk) => {
      const answer = await step(ask);
      if (answer !== null) setSaid(answer.said);
      return answer;
    },
  };
}
export const useReadStep = () => useStep<ReadAsk, AiReadView>(["reading"], (client, ask) => client.request("/ai-work/reading", post(ask)), (a) => a);
export const useLabStep = (id: string) => useStep<LabAsk, AiLabView>(["lab", id], (client, ask) => client.request(`/ai-work/labs/${at(id)}`, post(ask)), (a) => a);
export function useLessonRead(lesson: AiLesson) {
  const { step, busy } = useStep<null, null>(["lesson", lesson.id], (client) => client.request(`/ai-work/lessons/${at(lesson.id)}`, { method: "POST" }), () => ({ ...lesson, done: true }));
  return { finish: () => step(null), busy: busy !== null };
}
