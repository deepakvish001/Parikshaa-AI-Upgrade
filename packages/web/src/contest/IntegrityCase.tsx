import { useEffect, useId, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CircleAlert, CircleCheck, Scale } from "lucide-react";
import { Empty } from "@parikshaa/brand/kit";
import type { CaseDetail, MediaKind } from "./client.ts";
import { KIND_LABEL } from "./ContestResult.tsx";
import { contestKey, useContest } from "./context.tsx";
import { Badge, codeOf, cx, Failed, Frame, Loading } from "./parts.tsx";
import { whenOf } from "./time.ts";

/**
 * L12, a confirmed finding and its appeal (docs/learn/CONTEST.md §2.1 step 8, §5.10): what was found, when and how
 * often; the reviewer's reason; the learner's own photos from those moments; where it stands (decided, countersigned,
 * appealed, final); and the appeal, which is heard by a third person, late too, with the reason in it. A finding
 * reaches this page only once a second reviewer agreed; nothing here is public before the appeal is over.
 */

export const APPEAL_MIN = 20;
export const APPEAL_MAX = 4000;

const PHOTO_KIND: Readonly<Record<MediaKind, string>> = { selfie: "Selfie", id: "Photo ID", snapshot: "Camera", screen: "Screen", phone: "Phone camera", room: "Room" };

export function IntegrityCase({ slug, caseId }: { readonly slug: string; readonly caseId: string }) {
  const { site, client, token, href, follow } = useContest();
  const query = useQuery({ queryKey: contestKey(site, "case", caseId, token), queryFn: () => client.case(caseId), enabled: token !== null });
  return (
    <Frame>
      <a className="ct-small" href={href(`contest/${slug}/result`)} onClick={follow(`contest/${slug}/result`)}>
        Back to your result
      </a>
      {token === null ? (
        <Empty title="Sign in to see this" body="A finding is shown only to the learner it is about." />
      ) : query.isPending ? (
        <Loading label="Loading the finding…" shape="doc" />
      ) : query.isError ? (
        codeOf(query.error) === "not_found" ? (
          <Empty icon={<Scale />} title="Nothing to see here" body="This finding is not yours, or it was cleared." />
        ) : (
          <Failed error={query.error} onRetry={() => void query.refetch()} what="the finding" />
        )
      ) : (
        <CaseBody detail={query.data} />
      )}
    </Frame>
  );
}

function CaseBody({ detail }: { readonly detail: CaseDetail }) {
  const steps = [
    { id: "decided", label: "Confirmed by a reviewer", at: detail.decidedAt, done: true },
    { id: "countersigned", label: detail.singleReview ? "Checked again by the same reviewer" : "Agreed by a second reviewer", at: detail.countersignedAt, done: true },
    { id: "told", label: "You were told", at: detail.notifiedAt, done: detail.notifiedAt !== null },
    { id: "appeal", label: detail.appeal === null ? "Appeal" : detail.appeal.late ? "Appealed (late)" : "Appealed", at: detail.appeal?.filedAt ?? null, done: detail.appeal !== null },
    { id: "final", label: detail.state === "overturned" ? "Overturned" : "Final", at: detail.finalAt, done: detail.finalAt !== null },
  ];
  return (
    <div className="ct-page">
      <header className="ct-head">
        <span className="ct-eyebrow">{detail.contest?.title ?? "Contest"} · finding</span>
        <h1 className="ct-title">{KIND_LABEL[detail.kind]}</h1>
        <p className="ct-row-badges">
          <Badge tone={detail.severity === "high" ? "red" : "coin"}>{detail.severity === "high" ? "Serious" : "Minor"}</Badge>
          {detail.round > 1 ? <Badge>Round {detail.round}</Badge> : null}
          {detail.singleReview ? <Badge>Single review: one person decided and checked it</Badge> : null}
        </p>
      </header>

      <section className="ct-card" aria-labelledby="ct-found-h">
        <h2 className="ct-card-title" id="ct-found-h">
          What was found
        </h2>
        <p data-content>{detail.summary}</p>
        {detail.found.length === 0 ? null : (
          <ul className="ct-found">
            {detail.found.map((f, i) => (
              <li key={`${f.kind}-${i}`}>
                <b>{f.kind.replace(/_/g, " ")}</b>
                <span className="ct-muted">
                  {whenOf(f.at)}
                  {f.count > 1 ? ` · ${f.count} times` : ""}
                </span>
              </li>
            ))}
          </ul>
        )}
        <h3 className="ct-sub">The reviewer's reason</h3>
        <p data-content>{detail.decisionReason}</p>
      </section>

      {detail.photos.length === 0 ? null : <Photos detail={detail} />}

      <section className="ct-card" aria-labelledby="ct-steps-h">
        <h2 className="ct-card-title" id="ct-steps-h">
          Where it stands
        </h2>
        <ol className="ct-timeline">
          {steps.map((s) => (
            <li key={s.id} className={cx(s.done && "ct-done")}>
              {s.done ? <CircleCheck aria-hidden="true" className="ct-t-tick" /> : <span className="ct-dot" aria-hidden="true" />}
              <span>
                <b>{s.label}</b>
                <span className="ct-small ct-muted">{s.at === null ? (s.done ? "" : "Not yet") : whenOf(s.at)}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="ct-small ct-muted">
          A finding shows on your public record only if the contest is rated, after the appeal window closes or the appeal
          is decided against you. Nothing is published before that.
        </p>
      </section>

      <Appeal detail={detail} />
    </div>
  );
}

function Photos({ detail }: { readonly detail: CaseDetail }) {
  const { client } = useContest();
  const [urls, setUrls] = useState<Readonly<Record<string, string>>>({});
  useEffect(() => {
    let gone = false;
    const made: string[] = [];
    for (const photo of detail.photos.slice(0, 24)) {
      client.evidence(detail.id, photo.mediaId).then(
        (blob) => {
          if (gone || typeof URL.createObjectURL !== "function") return;
          const url = URL.createObjectURL(blob);
          made.push(url);
          setUrls((was) => ({ ...was, [photo.mediaId]: url }));
        },
        () => undefined,
      );
    }
    return () => {
      gone = true;
      made.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [client, detail]);
  return (
    <section className="ct-card" aria-labelledby="ct-photos-h">
      <h2 className="ct-card-title" id="ct-photos-h">
        Your photos from those moments
      </h2>
      <ul className="ct-photos">
        {detail.photos.slice(0, 24).map((photo) => (
          <li key={photo.mediaId}>
            <figure>
              {urls[photo.mediaId] === undefined ? (
                <span className="ct-photo-wait">Loading…</span>
              ) : (
                <img src={urls[photo.mediaId]} alt={`${PHOTO_KIND[photo.kind]} photo, ${whenOf(photo.takenAt)}`} />
              )}
              <figcaption className="ct-small">
                {PHOTO_KIND[photo.kind]} · {whenOf(photo.takenAt)}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Appeal({ detail }: { readonly detail: CaseDetail }) {
  const { site, client, token } = useContest();
  const queryClient = useQueryClient();
  const id = useId();
  const [body, setBody] = useState("");
  const [touched, setTouched] = useState(false);
  const send = useMutation({
    mutationFn: () => client.appeal(detail.id, body.trim()),
    onSuccess: (next) => queryClient.setQueryData(contestKey(site, "case", detail.id, token), next),
  });
  const length = body.trim().length;
  const ok = length >= APPEAL_MIN && length <= APPEAL_MAX;
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setTouched(true);
    if (ok && !send.isPending) send.mutate();
  };
  if (detail.appeal !== null)
    return (
      <section className="ct-card" aria-labelledby="ct-appeal-h">
        <h2 className="ct-card-title" id="ct-appeal-h">
          Your appeal
        </h2>
        <p className="ct-small ct-muted">
          Sent {whenOf(detail.appeal.filedAt)}
          {detail.appeal.late ? " · after the deadline" : ""}
        </p>
        <p className="ct-quote" data-content>
          {detail.appeal.body}
        </p>
        {detail.appeal.outcome === null ? (
          <p role="status">A third person, who did not decide or check this finding, is looking at it. You are told by email.</p>
        ) : (
          <div className={cx("ct-callout", detail.appeal.outcome === "overturned" ? "ct-tone-tick" : "ct-tone-red")} role="status">
            <b>{detail.appeal.outcome === "overturned" ? "Overturned: the finding is withdrawn." : "Upheld: the finding stands."}</b>
            {detail.appeal.reason === null ? null : <p data-content>{detail.appeal.reason}</p>}
          </div>
        )}
      </section>
    );
  if (!detail.canAppeal) return null;
  return (
    <section className="ct-card" aria-labelledby="ct-appeal-h">
      <h2 className="ct-card-title" id="ct-appeal-h">
        Appeal
      </h2>
      <p className="ct-muted">
        {detail.appealLate
          ? "The deadline has passed. You can still appeal: say why it is late, and it is heard and marked late."
          : `Appeal by ${detail.appealDeadline === null ? "the deadline in your email" : whenOf(detail.appealDeadline)}. A third person, who did not decide this, hears it.`}
      </p>
      <form className="ct-form" onSubmit={submit} aria-label="Appeal" noValidate>
        <div className="ct-field">
          <label htmlFor={`${id}-body`}>What happened, in your words</label>
          <textarea
            id={`${id}-body`}
            rows={7}
            maxLength={APPEAL_MAX}
            value={body}
            aria-invalid={touched && !ok ? true : undefined}
            aria-describedby={`${id}-help`}
            onChange={(e) => setBody(e.target.value)}
          />
          <span className="ct-help" id={`${id}-help`}>
            {length} of {APPEAL_MAX} characters{touched && length < APPEAL_MIN ? `: write at least ${APPEAL_MIN}` : ""}.
          </span>
        </div>
        {send.isError ? (
          <p className="ct-field-error" role="alert">
            <CircleAlert aria-hidden="true" />
            Sending did not work. Your text is still here; try again.
          </p>
        ) : null}
        <button type="submit" className="ct-btn ct-btn-pri" disabled={send.isPending}>
          {send.isPending ? "Sending…" : detail.appealLate ? "Send a late appeal" : "Send the appeal"}
        </button>
      </form>
    </section>
  );
}
