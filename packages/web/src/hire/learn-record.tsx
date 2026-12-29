import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { HireClient, type LearnRecord, type MyApplication } from "./client.ts";
import { useHire } from "./context.tsx";
import { Icon } from "./icons.tsx";
import { Ask, Box, Button, Note, Refused } from "./kit.tsx";
import { mineKey, useLearn } from "./queries.ts";
import { readSession } from "./session.ts";
import { plural } from "./words.ts";

/**
 * One person in Learn and Jobs (docs/HIRE-V2.md §10 M1; docs/hire/lanes/L5.md D8 to D14): going from one into the other,
 * and the Learn record a candidate shows a company, one application at a time. What is drawn here is exactly what the
 * company is shown. Where the server joins no Learn, none of this is drawn.
 */

/** Learn's session on this device (practice/client.ts keeps it, one to a site): Jobs and Learn are one web address. */
const learnKey = (site: string) => `parikshaa.practice.${site}.session`;
const LEARN_KEY = /^parikshaa\.practice\.(.+)\.session$/;
/** Every practice site signed in to on this device, with its own session. */
function practised(): readonly { readonly site: string; readonly token: string }[] {
  try {
    return Object.keys(localStorage).flatMap((key) => {
      const site = LEARN_KEY.exec(key)?.[1];
      const token = localStorage.getItem(key);
      return site === undefined || token === null ? [] : [{ site, token }];
    });
  } catch {
    return [];
  }
}
/**
 * The session of the one Learn that Jobs is joined with, still good; null: none. Each site is asked with its own session,
 * so that a college's never goes to Jobs. A site that does not answer yes is not offered: the mailed code is there.
 */
async function learnSession(): Promise<string | null> {
  const asked = await Promise.all(practised().map(async ({ site, token }) => ((await new HireClient({ token }).learnJoined(site).catch(() => false)) ? token : null)));
  return asked.find((token) => token !== null) ?? null;
}

/** Someone signed in to Learn on this device goes on without a code. The server decides; it may ask for one (D10). */
export function FromLearn({ onIn }: { readonly onIn?: (() => void) | undefined }) {
  const { signIn, ended } = useHire();
  const token = useQuery({ queryKey: ["hire-learn-session"], queryFn: learnSession, gcTime: 0 }).data ?? null;
  const open = useMutation({
    mutationFn: () => new HireClient({ token }).fromLearn(),
    onSuccess: (session) => {
      signIn(session);
      onIn?.();
    },
  });
  if (token === null) return null;
  return (
    <Box title="You are signed in to Learn">
      {ended ? <Note tone="wait">You were signed out. Sign in again to go on.</Note> : null}
      {open.isError ? (
        <Refused error={open.error} />
      ) : (
        <>
          <p className="hj-sub">Jobs uses the same sign-in. Go on with your Learn account, or use another email below.</p>
          <div>
            <Button look="primary" busy={open.isPending} onClick={() => open.mutate()}>
              Go on with my Learn account
            </Button>
          </div>
        </>
      )}
    </Box>
  );
}

/** The record as a company sees it. */
export function Record({ record }: { readonly record: LearnRecord }) {
  const { solved, contests, proof, projects } = record;
  const facts: readonly (readonly [string, ReactNode])[] = [
    ["Coding problems solved", solved.total === 0 ? "None yet" : `${solved.total}: ${solved.easy} easy, ${solved.medium} medium, ${solved.hard} hard`],
    ...(contests === null ? [] : [["Contest rating", `${contests.rating}, ${contests.title}. ${plural(contests.taken, "contest")}`] as const]),
    ...(proof === null ? [] : [["Pramaan Score", `${proof.score}, from ${plural(proof.verified, "checked problem")}`] as const]),
    ...projects.map((p, i) => [`Project ${i + 1}`, [p.title, p.what].filter((x) => x !== "").join(". ")] as const),
  ];
  return (
    <dl className="hj-facts2">
      {facts.map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const useFresh = () => {
  const queries = useQueryClient();
  return () => queries.invalidateQueries({ queryKey: [...mineKey, "learn"] });
};

/** On an application: whether its company sees the record, and changing it. */
export function LearnShare({ a }: { readonly a: MyApplication }) {
  const { client } = useHire();
  const learn = useLearn();
  const fresh = useFresh();
  const [asked, setAsked] = useState(false);
  const change = useMutation({
    mutationFn: (share: boolean) => client.shareLearn(a.id, share),
    onSuccess: async () => {
      await fresh();
      setAsked(false);
    },
  });
  const record = learn.data?.record ?? null;
  if (learn.data === undefined || record === null || a.status === "withdrawn") return null;
  const shared = learn.data.sharedWith.includes(a.id);
  return (
    <>
      <div className="hj-row hj-wrap">
        <ul className="hj-lines hj-grow">
          <li>
            <Icon name={shared ? "eye" : "eye-off"} />
            <span role="status">Learn record: {shared ? "shared" : "not shared"}</span>
          </li>
        </ul>
        {shared ? (
          <Button size="s" busy={change.isPending} onClick={() => change.mutate(false)}>
            Stop sharing
          </Button>
        ) : (
          <Button size="s" onClick={() => setAsked(true)}>
            Share it
          </Button>
        )}
      </div>
      {change.isError && !asked ? <Refused error={change.error} /> : null}
      {asked ? (
        <Ask
          title="Share your Learn record?"
          busy={change.isPending}
          onClose={() => setAsked(false)}
          foot={
            <>
              <Button onClick={() => setAsked(false)}>Not now</Button>
              <Button look="primary" busy={change.isPending} onClick={() => change.mutate(true)}>
                Share with {a.company.name}
              </Button>
            </>
          }
        >
          <p className="hj-sub">This is all that {a.company.name} sees, as it stands on the day they look. You can stop sharing any day, and they stop seeing it at once.</p>
          <Record record={record} />
          {change.isError ? <Refused error={change.error} /> : null}
        </Ask>
      ) : null}
    </>
  );
}

/** On the profile: the Learn account, what of it can be shown, and who sees it. */
export function LearnBox() {
  const { client } = useHire();
  const learn = useLearn();
  const fresh = useFresh();
  const stop = useMutation({ mutationFn: client.stopSharingLearn, onSuccess: fresh });
  const open = useMutation({
    mutationFn: client.openLearn,
    onSuccess: ({ token, site }) => {
      localStorage.setItem(learnKey(site), token);
      window.location.assign(`/practice/${site}/`);
    },
  });
  if (learn.data === undefined || learn.data.site === null) return null;
  const { state, record, sharedWith } = learn.data;
  return (
    <Box
      title="Learn record"
      sub="Learn uses the same sign-in"
      foot={
        <>
          <Button size="s" busy={open.isPending} onClick={() => open.mutate()}>
            Open Learn
          </Button>
          {sharedWith.length === 0 ? null : (
            <Button size="s" icon="eye-off" busy={stop.isPending} onClick={() => stop.mutate()}>
              Stop sharing with everyone
            </Button>
          )}
        </>
      }
    >
      {record === null ? (
        <p className="hj-sub">
          {state === "unconfirmed"
            ? "There is a Learn account in your email address that nobody has confirmed. Opening Learn from here makes it yours, and signs out anyone else using it."
            : "You have no Learn account yet. Opening Learn from here makes one, in this email address."}
        </p>
      ) : (
        <>
          <p className="hj-sub" role="status">
            {sharedWith.length === 0 ? "No company sees it. You can share it on each application." : `Shared with ${plural(sharedWith.length, "application")}. Each application says if its company sees it.`}
          </p>
          <Record record={record} />
        </>
      )}
      {readSession()?.kept === true ? null : <p className="hj-mut">On a shared computer, sign out here when you finish: that closes Learn too. Closing the tab alone leaves Learn open for up to 12 hours.</p>}
      {open.isError ? <Refused error={open.error} /> : null}
      {stop.isError ? <Refused error={stop.error} /> : null}
    </Box>
  );
}
