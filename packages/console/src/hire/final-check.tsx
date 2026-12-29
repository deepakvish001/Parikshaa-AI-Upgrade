import { useQuery } from "@tanstack/react-query";
import { MessageCircleQuestion, UserRound } from "lucide-react";
import { Box, None, Read, useHire } from "./hire-kit.tsx";
import { CheckPhoto } from "./test-photo.tsx";

/**
 * What to have in front of one in the final check (docs/HIRE-V2.md §10 M2, B29): the photos of who sat the test, beside
 * whoever has come, and the applicant's own code to ask about.
 */
export function FinalCheckPanel({ applicationId }: { applicationId: string }) {
  const { api } = useHire();
  const query = useQuery({ queryKey: ["hire", "final-check", applicationId], queryFn: () => api.finalCheck(applicationId) });
  return (
    <Read query={query} what="Loading the test's photos and code">
      {({ name, test }) =>
        test === null ? (
          <Box title="Same person?">
            <None>There is no test of theirs to compare with. Ask to see a photo ID.</None>
          </Box>
        ) : (
          <>
            <Box title="Same person?" sub="Hold these beside who has come. You decide, not a computer">
              <div className="hr-pad hr-stack">
                <ul className="hd-photos">
                  <CheckPhoto applicationId={applicationId} id={test.photos.id} name="Photo ID" when="At the test" of={name} />
                  <CheckPhoto applicationId={applicationId} id={test.photos.selfie} name="Online test" when="Before it began" of={name} />
                  {test.photos.during.map((id, i) => (
                    <CheckPhoto key={id} applicationId={applicationId} id={id} name="Online test" when={`While answering, ${i + 1}`} of={name} />
                  ))}
                  <li>
                    <span className="hd-shot hd-now">
                      <UserRound aria-hidden="true" />
                    </span>
                    <b>Now</b>
                    <span className="hr-mut hr-sm">In the call above</span>
                  </li>
                </ul>
                <p className="hr-mut hr-sm">Light, a beard or glasses change a face. If you are not sure, say so on the scorecard.</p>
              </div>
            </Box>
            <Box title="Ask about their own code" sub="Why they wrote it so, and what would break it">
              {test.code.length === 0 && test.followUps.length === 0 ? <None>The test had no code to ask about.</None> : null}
              {test.code.map((c, i) => (
                <details key={i} className="hd-code" open={i === 0}>
                  <summary>
                    <span className="hr-grow">{c.question.length > 160 ? `${c.question.slice(0, 160)}…` : c.question}</span>
                    <span className="hr-mut hr-sm num">
                      {c.score === null ? "" : `${Math.round(c.score * 10) / 10} of ${c.max}, `}
                      {c.language}
                    </span>
                  </summary>
                  <pre tabIndex={0} role="group" aria-label={`Their code ${i + 1}`}>
                    {c.source}
                  </pre>
                </details>
              ))}
              {test.followUps.length === 0 ? null : (
                <ul className="hr-lines">
                  {test.followUps.map((f, i) => (
                    <li key={i} className="hd-asked">
                      <MessageCircleQuestion aria-hidden="true" />
                      <div className="hr-grow">
                        <b>{f.question}</b>
                        <p>{f.reply === null || f.reply === "" ? "Not answered in the test." : `In the test: "${f.reply}"`}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </Box>
          </>
        )
      }
    </Read>
  );
}
