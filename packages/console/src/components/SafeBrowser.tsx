import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Lock } from "lucide-react";
import { useToast } from "@parikshaa/brand/ui";
import { ConsoleError, type ConsoleClient } from "../api.ts";

/**
 * Safe Exam Browser for an exam (row 108), beside lab mode on the Live sitting
 * page: on or off, and in plain words what it does and does not do (M6).
 */
export function SafeBrowserCard({ client, examId, canConfigure }: { readonly client: ConsoleClient; readonly examId: string; readonly canConfigure: boolean }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const setting = useQuery({ queryKey: ["safe-browser", examId], queryFn: () => client.safeBrowser(examId), retry: false });
  const save = useMutation({
    mutationFn: (required: boolean) => client.setSafeBrowser(examId, required),
    onSuccess: (saved) => {
      queryClient.setQueryData(["safe-browser", examId], saved);
      toast(saved.required ? "This test now opens only in Safe Exam Browser" : "This test opens in any browser", "success");
    },
  });
  if (setting.data === undefined) return null;
  const { required, problem } = setting.data;
  return (
    <section className="card lab" aria-label="Safe Exam Browser">
      <div className="bar">
        <Lock aria-hidden="true" />
        <strong>Safe Exam Browser</strong>
        <span className="notice lab-summary">{required ? "Needed: the test opens nowhere else" : "Not needed: the test opens in any browser"}</span>
        <span className="spacer" />
        {canConfigure ? (
          <button type="button" className="quiet" disabled={save.isPending || (!required && problem !== null)} onClick={() => save.mutate(!required)}>
            {required ? "Let it open in any browser" : "Open it only there"}
          </button>
        ) : null}
      </div>
      {!required && problem !== null && canConfigure ? <p className="notice">{problem}.</p> : null}
      {save.error === null ? null : (
        <p className="error" role="alert">
          {save.error instanceof ConsoleError && save.error.detail !== undefined ? save.error.detail : "That did not save. Try again."}
        </p>
      )}
      <details>
        <summary>What it does, and what it does not</summary>
        <p className="notice">
          A free program your candidates install first. While the test is open it keeps other programs, screenshots and virtual machines away. It runs on Windows, a Mac or an iPad: not on Linux, a Chromebook, Android or an iPhone, so
          ask candidates what they have before you turn it on.
        </p>
        <p className="notice">
          It locks the computer the test is on. It does not see another device, or another person in the room, and we do not say that it finds every hidden window or stops everyone who sets out to get round it. Use it with the camera
          and a person's look at the record, not in their place.
        </p>
      </details>
    </section>
  );
}
