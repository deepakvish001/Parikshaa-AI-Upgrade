import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CircleAlert, ShieldCheck } from "lucide-react";
import { Empty, Seg } from "@parikshaa/brand/kit";
import type { GuardianRequest } from "./client.ts";
import { contestKey, useContest } from "./context.tsx";
import { codeOf, Failed, Frame, Loading, PRESET_LABEL } from "./parts.tsx";
import { rangeOf, whenOf } from "./time.ts";

/**
 * A guardian's page (docs/learn/CONTEST.md §12.2): opened from the one-time link sent to the email or phone a learner
 * under 18 gave. It says whose request it is and for what contest, shows the guardian's notice in English, हिंदी and
 * Hinglish, and asks them to agree, saying they are the learner's parent or lawful guardian and 18 or older, or to
 * refuse. Nothing in the learner's session can answer for them: the link alone opens this page.
 */

export function GuardianPage({ token }: { readonly token: string }) {
  const { site, client } = useContest();
  const query = useQuery({ queryKey: contestKey(site, "guardian-link", token), queryFn: () => client.guardianRequest(token), retry: false });
  const code = codeOf(query.error);
  return (
    <Frame>
      {query.isPending ? (
        <Loading label="Loading the request…" shape="doc" />
      ) : query.isError ? (
        code === "invalid_link" || code === "not_found" ? (
          <Empty title="This link does not work" body="It may have been replaced by a newer one. Ask the learner to send it again." />
        ) : code === "link_expired" ? (
          <Empty title="This link has expired" body="Ask the learner to send a new one from the contest's lobby." />
        ) : code === "locked" ? (
          <Empty title="This request is locked" body="Too many wrong links were tried. The learner can ask again from the lobby." />
        ) : (
          <Failed error={query.error} onRetry={() => void query.refetch()} what="the request" safe="Nothing has been agreed." />
        )
      ) : (
        <RequestBody token={token} request={query.data} />
      )}
    </Frame>
  );
}

function RequestBody({ token, request }: { readonly token: string; readonly request: GuardianRequest }) {
  const { site, client } = useContest();
  const queryClient = useQueryClient();
  const [lang, setLang] = useState<"en" | "hi" | "hiLatn">("en");
  const [guardian, setGuardian] = useState(false);
  const settle = (next: GuardianRequest) => queryClient.setQueryData(contestKey(site, "guardian-link", token), next);
  const agree = useMutation({ mutationFn: () => client.guardianAgree(token, { noticeVersion: request.notice.version, noticeHash: request.notice.hash }), onSuccess: settle });
  const refuse = useMutation({ mutationFn: () => client.guardianRefuse(token), onSuccess: settle });
  const lines = lang === "en" ? request.notice.lines : lang === "hi" ? request.notice.hi : request.notice.hiLatn;
  const failed = agree.error ?? refuse.error;
  return (
    <div className="ct-page ct-narrow">
      <header className="ct-head">
        <span className="ct-eyebrow">A parent's or guardian's consent</span>
        <h1 className="ct-title">
          <span data-content>{request.learnerName}</span> asks to take a proctored contest
        </h1>
        <p className="ct-lede">
          <b data-content>{request.contest.title}</b>, {rangeOf(request.contest.startsAt, request.contest.endsAt)}. On the scoreboard as{" "}
          <b data-content>{request.displayName}</b>. Proctoring: {PRESET_LABEL[request.contest.preset]}.
        </p>
      </header>
      <section className="ct-card" aria-labelledby="ct-gnotice-h">
        <h2 className="ct-card-title" id="ct-gnotice-h">
          <ShieldCheck aria-hidden="true" />
          What is collected, and why
        </h2>
        <Seg
          label="Language of the notice"
          value={lang}
          onChange={setLang}
          items={[
            { id: "en", label: "English" },
            { id: "hi", label: <span lang="hi">हिंदी</span> },
            { id: "hiLatn", label: "Hinglish" },
          ]}
        />
        <ul className="ct-notice-lines" lang={lang === "hi" ? "hi" : lang === "hiLatn" ? "hi-Latn" : "en"} data-content>
          {lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>
      {request.state === "given" ? (
        <p className="ct-callout ct-tone-tick" role="status">
          You agreed{request.decidedAt === null ? "" : ` on ${whenOf(request.decidedAt)}`}. The contest opens for {request.learnerName}. You can close this page.
        </p>
      ) : request.state === "refused" ? (
        <p className="ct-callout" role="status">
          You did not agree. The contest does not open for {request.learnerName}; they can ask again only if the contest's organisers let them.
        </p>
      ) : request.state === "expired" || request.state === "revoked" ? (
        <p className="ct-callout" role="status">
          This request is no longer open. The learner can send a new one.
        </p>
      ) : (
        <section className="ct-card" aria-labelledby="ct-gdecide-h">
          <h2 className="ct-card-title" id="ct-gdecide-h">
            Your answer
          </h2>
          <label className="ct-check">
            <input type="checkbox" checked={guardian} onChange={(e) => setGuardian(e.target.checked)} />
            <span>
              I am <span data-content>{request.learnerName}</span>'s parent or lawful guardian, I am 18 or older, and I have read the notice above.
            </span>
          </label>
          {failed !== null ? (
            <p className="ct-field-error" role="alert">
              <CircleAlert aria-hidden="true" />
              {codeOf(failed) === "link_expired" ? "This link has expired. Ask the learner for a new one." : "Your answer did not reach us. Try again."}
            </p>
          ) : null}
          <div className="ct-actions-row">
            <button type="button" className="ct-btn ct-btn-pri" disabled={!guardian || agree.isPending} onClick={() => agree.mutate()}>
              I agree
            </button>
            <button type="button" className="ct-btn" disabled={refuse.isPending} onClick={() => refuse.mutate()}>
              I do not agree
            </button>
          </div>
          {request.codeExpiresAt === null ? null : <p className="ct-small ct-muted">This link works until {whenOf(request.codeExpiresAt)}.</p>}
        </section>
      )}
    </div>
  );
}
