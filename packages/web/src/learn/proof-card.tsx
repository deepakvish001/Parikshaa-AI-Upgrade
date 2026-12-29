import { BadgeCheck } from "lucide-react";
import { PROOF_ASKS } from "@parikshaa/core/proof";
import { useAsk, useStanding } from "./api-proof.ts";
import { ScreenLink } from "./context.tsx";
import { dateTime } from "./proof-parts.tsx";

/**
 * Under an accepted verdict (LearnWorkspace.tsx), while the site has `verified` on: the way from Solved to Verified, or
 * why there is none now. The solve stands whatever is done with this.
 */
export function ProofCard({ slug }: { readonly slug: string }) {
  const { data } = useStanding(slug);
  const ask = useAsk();
  if (data === undefined || data.status === "none") return null;
  const start = (
    <button type="button" className="ln-btn ln-btn-sm ln-btn-pri" disabled={ask.isPending} onClick={() => ask.mutate(slug)}>
      {data.check !== null ? "Go on" : data.ask === "recheck" ? "Answer it" : "Start"}
    </button>
  );
  const [name, line, act] =
    data.check !== null
      ? ["Your questions are waiting", "They are about the code you had accepted.", start]
      : data.ask === "verify"
        ? ["Make this solve Verified", `Up to ${PROOF_ASKS.questions} short questions on your own code. The judge finds the answers by running it.`, start]
        : data.ask === "recheck"
          ? ["A re-check of this solve is due", "One question on the code you were asked about before.", start]
          : data.status === "verified"
            ? ["This solve is Verified", "It counts in your Pramaan Score.", <ScreenLink key="p" to="pramaan" className="ln-btn ln-btn-sm">See the score</ScreenLink>]
            : data.wait === "later"
              ? ["This solve is Solved", `New questions on it from ${dateTime(data.retryAt)}.`, null]
              : data.wait === "rechecks_first"
                ? ["Re-checks first", "A few of your Verified solves are due for one more question.", <ScreenLink key="r" to="pramaan" className="ln-btn ln-btn-sm">See them</ScreenLink>]
                : data.wait === "not_yet"
                  ? ["This solve is Solved", "Questions on code are here for Python, C++, Java and JavaScript. Other kinds of answer: not yet.", null]
                  : data.wait === "other_open"
                    ? ["This solve is Solved", "You have questions open on another problem: finish those first.", null]
                    : ["This solve is Solved", "Questions on it open once the contest it is in ends.", null];
  return (
    <section className="lw-proof" aria-label="Verified">
      <BadgeCheck aria-hidden="true" />
      <p>
        <b>{name}</b> <span>{line}</span>
      </p>
      {act}
    </section>
  );
}
