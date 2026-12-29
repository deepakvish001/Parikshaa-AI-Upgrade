import { useEffect, useRef } from "react";
import type { Sent } from "../App.tsx";
import { ButtonLink } from "../hire/kit.tsx";
import { moment } from "../hire/words.ts";
import { Frame, Sign } from "./room-kit.tsx";

/**
 * After a job's test is handed in (docs/HIRE-V2.md §10 B23; mock `done`). No mark, no sign and no record of how it was
 * scored: an applicant never sees those. The receipt is the record's fingerprint at the end.
 */
export default function TestSent({ company, about, back, sent }: { readonly company: string; readonly about: string; readonly back: string; readonly sent: Sent }) {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus(), []);
  return (
    <div className="hire">
      <main>
        <Frame back={back} title="Test sent" sub={about}>
          <section className="hj-box hr-card" aria-labelledby="hr-sent">
            <Sign icon="check" tone={8} large />
            <h2 id="hr-sent" ref={title} tabIndex={-1}>
              Your answers are with the team
            </h2>
            <p className="hj-sub">A person at {company} decides what comes next, and they write to you by email. Your application page shows where you are.</p>
            <dl className="hr-facts hr-sent">
              {sent.at === null ? null : (
                <div>
                  <dt>Sent</dt>
                  <dd>{moment(new Date(sent.at).toISOString())}</dd>
                </div>
              )}
              <div>
                <dt>Answered</dt>
                <dd>
                  {sent.answered} of {sent.total}
                </dd>
              </div>
              {sent.receipt === null ? null : (
                <div>
                  <dt>Receipt</dt>
                  <dd>
                    <code>{sent.receipt}</code>
                  </dd>
                </div>
              )}
            </dl>
            <p className="hj-mut">Keep the receipt: it proves what was recorded when you finished. If something went wrong during the test, write to {company}.</p>
            <ButtonLink to={back} look="primary">
              Track your application
            </ButtonLink>
          </section>
        </Frame>
      </main>
    </div>
  );
}
