import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useMedia } from "@parikshaa/brand/kit";
import { useId, useRef, useState, type FormEvent } from "react";
import type { MyApplication } from "./client.ts";
import { useHire } from "./context.tsx";
import { useFocusAfter } from "./focus.ts";
import { Icon } from "./icons.tsx";
import { JobText } from "./JobText.tsx";
import { Ask, Box, Button, ButtonLink, Lines, Link, Loading, Mono, Nothing, NotLoaded, Note, Refused } from "./kit.tsx";
import { HireError } from "./client.ts";
import { Questions } from "./HireQuestions.tsx";
import { ShareWith } from "./Learn.tsx";
import { learnKey, mineKey, useApplication, useMe } from "./queries.ts";
import { hrefs } from "./routes.ts";
import { useTitle } from "./title.ts";
import { aiTag, ago, day, plural, standingOf, stepStanding, STEP, type Standing } from "./words.ts";

/**
 * One application: what is theirs to do now, every step, the company's messages, what it can see, and withdrawing
 * (docs/HIRE-V2.md §2, §10 S4, B6, B12). The server sends no score, reason or sign, and the page does not guess at one.
 */
export default function HireApplication({ id }: { readonly id: string }) {
  const one = useApplication(id);
  useTitle(one.data === undefined ? "My application" : `${one.data.job.title} at ${one.data.company.name}`, { noindex: true });
  if (one.isPending) return <Loading />;
  if (one.data === undefined)
    return (
      <div className="hj-pg">
        {one.error instanceof HireError && one.error.status === 404 ? (
          <Nothing title={one.error.message} asPage>
            <p>You may be signed in with another email than the one you applied from, or it has been erased.</p>
            <ButtonLink to={hrefs.applications} look="primary">
              My applications
            </ButtonLink>
          </Nothing>
        ) : (
          <NotLoaded error={one.error} onAgain={() => void one.refetch()} />
        )}
      </div>
    );
  return <Application a={one.data} />;
}

function Application({ a }: { readonly a: MyApplication }) {
  const s = standingOf(a);
  const title = useRef<HTMLHeadingElement>(null);
  useFocusAfter(a.status, title);
  return (
    <div className="hj-pg">
      <div className={`hj-tint hj-now-card hj-t${s.tint}`}>
        <div className="hj-row hj-wrap hj-now-top">
          <Mono name={a.company.name} id={a.company.publicId} large />
          <div className="hj-grow">
            <p className="hj-sub">
              {a.job.title} at {a.company.name}
            </p>
            <h1 ref={title} tabIndex={-1}>
              {s.title}
            </h1>
            <p className="hj-sub">{s.says}</p>
          </div>
          {s.next === null ? null : (
            <ButtonLink to={hrefs.room(a.id, s.next.room)} look={s.waiting ? "primary" : "plain"} size="l" {...(s.next.icon && { icon: s.next.icon })}>
              {s.next.label}
            </ButtonLink>
          )}
        </div>
        {s.waiting && s.next !== null ? <Facts a={a} s={s} /> : null}
      </div>
      {a.questions.length === 0 ? null : <Questions a={a} />}
      <div className="hj-two">
        <div className="hj-stack">
          <Box title="Your steps" bare>
            <Steps a={a} s={stepStanding(a)} />
          </Box>
        </div>
        <div className="hj-stack">
          {a.noteToCandidates === "" ? null : (
            <Box title={`From ${a.company.name}`} sub="To everyone who applied">
              <JobText source={a.noteToCandidates} />
            </Box>
          )}
          <Messages a={a} />
          <Box title="What they can see" foot={a.canWithdraw ? <Withdraw a={a} /> : undefined}>
            <Lines
              items={[
                ["file-text", "Your profile, resume and answers, as they were when you applied"],
                ["code-xml", "How you do in each step here"],
                ["trash-2", a.status === "withdrawn" ? "Erased within 30 days of withdrawing" : "Erased after the days its notice gave, or within 30 days if you withdraw"],
              ]}
            />
            {a.status === "withdrawn" ? null : <ShareWith id={a.id} company={a.company.name} />}
            {a.job.code === null || a.job.closed || a.company.paused ? null : (
              <Link to={hrefs.job(a.company.publicId, a.job.code)} className="hj-link">
                Read the job again
              </Link>
            )}
          </Box>
        </div>
      </div>
    </div>
  );
}

const LONGEST = 2000;

/** What they and the company wrote to each other, and a line to write more. */
function Messages({ a }: { readonly a: MyApplication }) {
  const { client } = useHire();
  const queries = useQueryClient();
  const id = useId();
  const [text, setText] = useState("");
  const company = a.company.name;
  const write = useMutation({
    mutationFn: () => client.write(a.id, text.trim()),
    onSuccess: (now) => {
      setText("");
      queries.setQueryData([...mineKey, "applications", a.id], now);
      void queries.invalidateQueries({ queryKey: [...mineKey, "applications"], exact: true });
    },
  });
  const send = (event: FormEvent) => {
    event.preventDefault();
    if (text.trim() !== "" && !write.isPending) write.mutate();
  };
  return (
    <Box
      title="Messages"
      foot={
        a.canWrite ? (
          <form className="hj-write" onSubmit={send}>
            <div className="hj-field">
              <label className="hj-vh" htmlFor={id}>
                Write to {company}
              </label>
              <textarea id={id} rows={1} maxLength={LONGEST} placeholder={`Write to ${company}`} value={text} onChange={(e) => setText(e.target.value)} />
            </div>
            <Button type="submit" look="primary" busy={write.isPending}>
              Send
            </Button>
          </form>
        ) : undefined
      }
    >
      {a.messages.length === 0 ? (
        <p className="hj-mut">{a.canWrite ? `No messages yet. When ${company} writes, it shows here and comes by email.` : "No messages."}</p>
      ) : (
        <ol className="hj-messages">
          {a.messages.map((m, i) => (
            <li key={i} className={m.by === "me" ? "hj-mine" : undefined}>
              <p>{m.text}</p>
              <span className="hj-mut">
                {m.by === "me" ? "You" : company}, {ago(m.at)}
              </span>
            </li>
          ))}
        </ol>
      )}
      {write.isError ? <Refused error={write.error} /> : null}
      <p className="hj-vh" role="status">
        {write.isSuccess ? `Sent to ${company}` : ""}
      </p>
    </Box>
  );
}

/** What to know before beginning: whose it is, how long, the AI rule, and that it wants a computer (P12). */
function Facts({ a, s }: { readonly a: MyApplication; readonly s: Standing }) {
  const me = useMe();
  const phone = useMedia("(max-width: 760px) and (pointer: coarse)");
  const step = a.steps.find((x) => x.current);
  const minutes = a.test?.minutes ?? a.aiInterview?.minutes ?? null;
  const rule = step === undefined ? null : aiTag(step.kind, step.aiRule);
  const sits = s.next?.room === "test" || s.next?.room === "ai-interview" || s.next?.room === "interview";
  return (
    <>
      <ul className="hj-facts" aria-label="Before you begin">
        <li>
          <Icon name="lock" />
          {me.data === undefined ? "Private to you" : `Private to ${me.data.email}`}
        </li>
        {minutes === null ? null : (
          <li>
            <Icon name="clock" />
            {plural(minutes, "minute")}
          </li>
        )}
        {rule === null || !sits ? null : (
          <li>
            <Icon name="sparkles" />
            {rule.words}
          </li>
        )}
      </ul>
      {phone && sits ? (
        <Note tone="wait" title="Open this on a computer">
          <p>
            On a laptop or computer, go to {window.location.host}/my and sign in with this email. Your phone may be needed beside it as a second camera.
          </p>
        </Note>
      ) : null}
    </>
  );
}

function Steps({ a, s }: { readonly a: MyApplication; readonly s: Standing }) {
  return (
    <ol className="hj-track">
      <li className="hj-done">
        <span className="hj-node">
          <Icon name="check" />
        </span>
        <div className="hj-grow">
          <b>Applied</b>
          <p>Sent, {day(a.appliedAt)}</p>
        </div>
      </li>
      {a.steps.map((step, i) => {
        const shut = step.state === "not_moving_forward";
        const done = step.state === "done";
        const rule = aiTag(step.kind, step.aiRule);
        const under = done ? "Done" : shut ? "Closed" : step.current ? s.says : a.status !== "in_progress" || rule === null || step.kind === "screen" || step.kind === "review" ? "" : rule.words;
        return (
          <li key={i} className={done ? "hj-done" : shut ? "hj-shut" : step.current ? "hj-now" : undefined} aria-current={step.current ? "step" : undefined}>
            <span className="hj-node">
              <Icon name={done ? "check" : shut ? "x" : STEP[step.kind].icon} />
            </span>
            <div className="hj-grow">
              <b>{step.title}</b>
              {under === "" ? null : <p>{under}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function Withdraw({ a }: { readonly a: MyApplication }) {
  const { client } = useHire();
  const queries = useQueryClient();
  const [open, setOpen] = useState(false);
  const withdraw = useMutation({
    mutationFn: () => client.withdraw(a.id),
    onSuccess: (now) => {
      setOpen(false);
      queries.setQueryData([...mineKey, "applications", a.id], now);
      void queries.invalidateQueries({ queryKey: [...mineKey, "applications"] });
      // Sharing ends with it.
      void queries.invalidateQueries({ queryKey: learnKey });
    },
  });
  return (
    <>
      <Button size="s" onClick={() => setOpen(true)}>
        Withdraw application
      </Button>
      {open ? (
        <Ask
          title="Withdraw your application?"
          busy={withdraw.isPending}
          onClose={() => setOpen(false)}
          foot={
            <>
              <Button onClick={() => setOpen(false)}>Keep it</Button>
              <Button look="danger" busy={withdraw.isPending} onClick={() => withdraw.mutate()}>
                Withdraw
              </Button>
            </>
          }
        >
          <p className="hj-sub">{a.company.name} stops looking at it, and it is erased within 30 days. You cannot undo this.</p>
          {withdraw.isError ? <Refused error={withdraw.error} /> : null}
        </Ask>
      ) : null}
    </>
  );
}
