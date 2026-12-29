import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { HireClient, HireError, type LearnRecord } from "./client.ts";
import { useHire } from "./context.tsx";
import { useFocusAfter } from "./focus.ts";
import { Button, Lines, Link, Note, Refused } from "./kit.tsx";
import { hasLearnSession, learnHome, learnToken, saveLearnToken } from "./learn-session.ts";
import { learnKey, useLearn } from "./queries.ts";
import { hrefs } from "./routes.ts";
import { readSession } from "./session.ts";
import { plural } from "./words.ts";

/**
 * Learn and Jobs are one person's (docs/HIRE-V2.md §10 M1; docs/hire/lanes/L5.md): coming in from Learn, going to it,
 * and showing a company the Learn record, off until they say so. Where the server joins nothing, none of it is drawn.
 */

/** Go somewhere outside Hire's own pages; apart, so that a test can watch it. */
export const leaveFor = { go: (to: string): void => window.location.assign(to) };

/** Coming in from Learn, over the code form, for whoever is signed in there. Refused, the code form below is the way. */
export function FromLearn({ onIn }: { readonly onIn?: (() => void) | undefined }) {
  const { client, signIn } = useHire();
  const [here] = useState(hasLearnSession);
  const joined = useQuery({ queryKey: ["hire-learn-site"], queryFn: client.joinedLearn, enabled: here, staleTime: Infinity });
  const site = joined.data ?? null;
  const token = site === null ? null : learnToken(site.slug);
  const open = useMutation({
    mutationFn: () => new HireClient({ token }).fromLearn(false),
    onSuccess: (session) => {
      signIn(session);
      onIn?.();
    },
  });
  // Refused, its button goes: the email field below is the way on, and has the focus.
  useEffect(() => {
    if (open.isError) document.querySelector<HTMLElement>('input[name="email"]')?.focus();
  }, [open.isError]);
  if (site === null || token === null) return null;
  if (open.isError) {
    // Their own to mend, and said in the server's words; a session that is over, or nothing joined after all, is not.
    const { status } = open.error as HireError;
    return status === 401 || status === 404 ? null : status === 403 ? <Note tone="wait">{open.error.message}</Note> : <Refused error={open.error} />;
  }
  return (
    <Note>
      <p>You are signed in to {site.title} on this device. Jobs uses the same account.</p>
      <Button look="primary" busy={open.isPending} onClick={() => open.mutate()}>
        Go on with my Learn account
      </Button>
      <p>Or use a code from your email:</p>
    </Note>
  );
}

/** Opening Learn, signed in there as the same person; the account is made the first time. */
export function useOpenLearn() {
  const { client } = useHire();
  return useMutation({
    mutationFn: client.openLearn,
    onSuccess: ({ site, token }) => {
      saveLearnToken(site, token);
      leaveFor.go(learnHome(site));
    },
  });
}

export const isEmptyRecord = (r: LearnRecord): boolean => r.solved.total === 0 && r.contests === null && r.proof === null && r.projects.length === 0;

/** The record as a company sees it: every part of it, and nothing else. */
export function Record({ record: r }: { readonly record: LearnRecord }) {
  const { total, easy, medium, hard } = r.solved;
  return (
    <div className="hj-form" role="group" aria-label="Your Learn record, as a company sees it">
      <Lines
        items={[
          ["code-xml", total === 0 ? "No problem solved yet" : `${plural(total, "problem")} solved: ${easy} easy, ${medium} medium, ${hard} hard`],
          ...(r.contests === null ? [] : [["users", `Contest rating ${r.contests.rating}, ${r.contests.title}, from ${plural(r.contests.taken, "contest")}`] as const]),
          ...(r.proof === null ? [] : [["badge-check", `Pramaan Score ${r.proof.score}, with ${r.proof.verified} verified`] as const]),
          ...r.projects.map(
            (p) =>
              [
                "briefcase",
                <>
                  <b>{p.title}</b>
                  {p.what === "" ? "" : `. ${p.what} `}
                  {p.url === null ? null : (
                    <a className="hj-link" href={p.url} target="_blank" rel="noopener noreferrer nofollow ugc">
                      Open it
                    </a>
                  )}
                </>,
              ] as const,
          ),
        ]}
      />
    </div>
  );
}

/** On an application's page: whether this company sees the record, and changing it. */
export function ShareWith({ id, company }: { readonly id: string; readonly company: string }) {
  const { client } = useHire();
  const queries = useQueryClient();
  const learn = useLearn();
  const share = useMutation({ mutationFn: (on: boolean) => client.shareLearn(id, on), onSuccess: () => queries.invalidateQueries({ queryKey: learnKey }) });
  const mine = learn.data;
  if (mine === undefined || mine.site === null || mine.record === null) return null;
  const on = mine.sharedWith.includes(id);
  return (
    <div className="hj-form">
      <Lines items={[[on ? "eye" : "lock", `Learn record: ${on ? "shared" : "not shared"}`]]} />
      <details className="hj-more">
        <summary>What is in it</summary>
        <Record record={mine.record} />
      </details>
      <div>
        <Button size="s" busy={share.isPending} onClick={() => share.mutate(!on)}>
          {on ? "Stop sharing my Learn record" : `Share it with ${company}`}
        </Button>
      </div>
      {share.isError ? <Refused error={share.error} /> : null}
    </div>
  );
}

/** On the profile: the record, how many see it, stopping them all, and the way to Learn. */
export function LearnOnProfile() {
  const { client } = useHire();
  const queries = useQueryClient();
  const learn = useLearn();
  const open = useOpenLearn();
  const stop = useMutation({ mutationFn: client.stopSharingLearn, onSuccess: () => queries.invalidateQueries({ queryKey: learnKey }) });
  const mine = learn.data;
  const seen = mine?.sharedWith.length ?? 0;
  const box = useRef<HTMLDivElement>(null);
  useFocusAfter(seen === 0, box, "button");
  if (mine === undefined || mine.site === null) return null;
  return (
    <>
      {mine.record === null ? (
        <p className="hj-sub">Practise in {mine.site.title} with this same email. Your record there is yours: a company sees it only when you share it.</p>
      ) : (
        <>
          <Record record={mine.record} />
          <p className="hj-sub" role="status">
            {seen === 0 ? "No company sees it now." : `Shared with ${plural(seen, "application")}.`} You choose for each{" "}
            <Link to={hrefs.applications} className="hj-link">
              application
            </Link>
            .
          </p>
        </>
      )}
      <div ref={box} className="hj-row hj-wrap">
        <Button size="s" icon="arrow-right" busy={open.isPending} onClick={() => open.mutate()}>
          Open Learn
        </Button>
        {seen === 0 ? null : (
          <Button size="s" busy={stop.isPending} onClick={() => stop.mutate()}>
            Stop sharing with everyone
          </Button>
        )}
      </div>
      {readSession()?.kept === true ? null : <p className="hj-mut">On a shared computer, sign out here when you finish: that closes Learn too. Closing the tab alone leaves Learn open for up to 12 hours.</p>}
      {open.isError ? <Refused error={open.error} /> : null}
      {stop.isError ? <Refused error={stop.error} /> : null}
    </>
  );
}
