import { useState } from "react";
import { createPortal } from "react-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BookOpenCheck, Sparkles } from "lucide-react";
import { useToast } from "@parikshaa/brand/ui";
import { ConsoleError, type ConsoleClient, type DraftKind, type JobDraft } from "../api.ts";
import { AskDialog, MOST, type AskFor } from "./QuestionDrafts.tsx";

/**
 * Filling the sections a job's test is short of (H6, F16): first what the
 * Parikshaa Library has, then new questions drafted by the AI, which wait in
 * the bank for a person's yes and so are not in this test yet.
 */

const DRAFTED: readonly DraftKind[] = ["mcq", "numeric", "code"];
const LEVEL = { fresher: "easy", junior: "medium", mid: "medium", senior: "hard" } as const;

export function FillShort({ client, draft, onFilled }: { client: ConsoleClient; draft: JobDraft; onFilled: (next: JobDraft) => void }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const [asking, setAsking] = useState<AskFor | null>(null);
  const take = useMutation({
    mutationFn: async (ids: readonly string[]) => {
      const { added } = await client.takeFromLibrary(ids);
      const job = draft.sections.find((s) => s.id === "job");
      // The same test again, over the bank as it is now. What the job said was read once, and is not read again.
      const next = await client.jobDraft({
        roleId: draft.roleId,
        seniority: draft.seniority,
        restAfter: draft.restAfter,
        ...(draft.source === "model" ? { read: { title: draft.title, skills: draft.skills, keywords: job?.keywords ?? [] } } : {}),
      });
      return { added, next };
    },
    onSuccess: ({ added, next }) => {
      toast(`${added} question${added === 1 ? "" : "s"} taken from the Parikshaa Library`, "success");
      void queryClient.invalidateQueries({ queryKey: ["bank"] });
      onFilled(next);
    },
  });
  const short = draft.sections.flatMap((s) => (s.short === null ? [] : [{ ...s, short: s.short }]));
  if (short.length === 0) return null;
  return (
    <>
      <ul className="job-fill" aria-label="Fill what is missing">
        {short.map((s) => {
          const kind = s.kinds.find((k): k is DraftKind => (DRAFTED as readonly string[]).includes(k));
          const left = s.short.missing - s.short.library.length;
          return (
            <li key={s.id}>
              <strong>
                {s.title}: {s.short.missing} missing
              </strong>
              {s.short.library.length === 0 ? null : (
                <button type="button" className="secondary" disabled={take.isPending} onClick={() => take.mutate(s.short.library)}>
                  <BookOpenCheck aria-hidden="true" />
                  Take {s.short.library.length} from the Parikshaa Library
                </button>
              )}
              {kind === undefined || left <= 0 ? null : (
                <button
                  type="button"
                  className="quiet"
                  disabled={take.isPending}
                  onClick={() =>
                    setAsking({
                      topic: s.title,
                      skills: s.keywords.slice(0, 8).map((k) => k.slice(0, 60)),
                      kind,
                      difficulty: LEVEL[draft.seniority],
                      count: Math.min(left, MOST[kind]),
                      ...(s.short.marks === null ? {} : { marks: s.short.marks }),
                    })
                  }
                >
                  <Sparkles aria-hidden="true" />
                  Draft {Math.min(left, MOST[kind])} with AI
                </button>
              )}
            </li>
          );
        })}
      </ul>
      {take.error === null ? null : (
        <p className="error" role="alert">
          {take.error instanceof ConsoleError && take.error.detail !== undefined ? take.error.detail : "That did not work. Try again."}
        </p>
      )}
      {asking === null ? null : createPortal(<AskDialog client={client} topics={[]} start={asking} onClose={() => setAsking(null)} />, document.body)}
    </>
  );
}
