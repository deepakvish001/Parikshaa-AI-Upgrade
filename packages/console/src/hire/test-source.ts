import { useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { AttemptReview, CandidateReport, CodePlayback, ProctoringView } from "../api.ts";
import { useHire } from "./hire-kit.tsx";

/** Where an applicant's test is read from. */
export interface TestSource {
  readonly report: () => Promise<CandidateReport>;
  readonly watched: () => Promise<ProctoringView | null>;
  readonly playback: () => Promise<readonly CodePlayback[]>;
  readonly assists: () => Promise<NonNullable<AttemptReview["assists"]>>;
  /** One photo, as an object URL its reader gives back. */
  readonly photo: (id: string) => Promise<string>;
}

/**
 * Who reviews attempts reads it as any attempt. A hiring manager has no attempts of the organisation's: they read this
 * one through the application, whole and once. Null for who may read neither.
 */
export function useTestSource(applicationId: string, attemptId: string | null): TestSource | null {
  const { api, client, can, interviews } = useHire();
  const cache = useQueryClient();
  const all = can("attempt:review");
  const theirs = interviews && can("hire:decide");
  return useMemo(() => {
    if (attemptId === null || (!all && !theirs)) return null;
    if (all) {
      return {
        report: () => client.report(attemptId),
        watched: () => client.proctoring(attemptId),
        playback: () => client.playback(attemptId),
        assists: async () => (await client.review(attemptId)).assists ?? [],
        photo: (id) => client.photoUrl(attemptId, id),
      };
    }
    const read = () => cache.fetchQuery({ queryKey: ["hire", "test-read", attemptId], queryFn: () => api.test(applicationId, attemptId), staleTime: 60_000 });
    return {
      report: async () => (await read()).report,
      watched: async () => (await read()).watched,
      playback: async () => (await read()).playback,
      assists: async () => (await read()).assists,
      photo: async (id) => URL.createObjectURL(await api.testPhoto(applicationId, attemptId, id)),
    };
  }, [api, client, cache, all, theirs, applicationId, attemptId]);
}
