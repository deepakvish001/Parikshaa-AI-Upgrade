import { useEffect, useRef, useState, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, CodeXml, ListChecks, UserCheck } from "lucide-react";
import type { Interview } from "../api.ts";
import { Applicant } from "./decide-kit.tsx";
import { Box, Btn, Face, Head, None, Note, Read, Tag, useHire, wordsOf, type TagTone } from "./hire-kit.tsx";
import { within } from "./hire-words.ts";
import { InterviewOf, useInterviews } from "./interview-panel.tsx";
import { everyoneIn, type Standing } from "./round-people.ts";
import { time, weekday } from "./when.ts";

/** Interviews with people, over every job (the mock's `c-live`): those to arrange, those booked, and those held. */

interface Line extends Standing {
  readonly at: Interview | undefined;
}

/** The room opens to the panel this long before (the API's OPENS_BEFORE), and the interview can be joined until its time is up. */
const OPENS_BEFORE = 30 * 60_000;
type Do = "Arrange" | "Join" | "Open";

export default function HireInterviews() {
  const { api } = useHire();
  const people = useQuery({ queryKey: ["hire", "live"], queryFn: () => everyoneIn(api, ["interview", "final_check"]) });
  const interviews = useInterviews();
  const [open, setOpen] = useState<Standing | null>(null);
  const title = useRef<HTMLDivElement>(null);
  const from = useRef<string | null>(null);
  useEffect(() => {
    if (open !== null) {
      from.current = open.id;
      title.current?.querySelector("h1")?.focus();
    } else if (from.current !== null) document.getElementById(`hd-open-${from.current}`)?.focus();
  }, [open]);

  if (open !== null) {
    return (
      <div className="hr-page" ref={title}>
        <Head title={open.name} sub={`${open.job.title}, ${within(open.round.title)}`}>
          <Btn icon={ArrowLeft} onClick={() => setOpen(null)}>
            All interviews
          </Btn>
        </Head>
        <InterviewOf applicationId={open.id} rounds={[open.round]} />
      </div>
    );
  }
  return (
    <div className="hr-page">
      <Head title="Live interviews" sub="Video, shared code and scorecards in one room." />
      {interviews.error == null ? null : <Note tone="bad">Booked times could not be read. {wordsOf(interviews.error)}</Note>}
      <Read query={people} what="Loading the interviews">
        {({ people: all, more }) => {
          const lines = all.filter((p) => p.status === "active").map((p): Line => ({ ...p, at: interviews.data?.find((i) => i.hireApplication === p.id && i.status === "scheduled") }));
          const is = (l: Line, ...status: string[]) => status.includes(l.current?.status ?? "pending");
          const arrange = lines.filter((l) => is(l, "pending", "abandoned", "expired"));
          const booked = lines.filter((l) => is(l, "invited") && l.at !== undefined).sort((a, b) => a.at!.scheduledAt.localeCompare(b.at!.scheduledAt));
          const waiting = lines.filter((l) => is(l, "invited") && l.at === undefined);
          const held = lines.filter((l) => is(l, "done"));
          const row = (l: Line, words: string, tone: TagTone, to: Do = "Open") => (
            <li key={l.id} className="hd-row">
              {l.at === undefined ? null : <b className="num hd-clock">{time(l.at.scheduledAt)}</b>}
              <Face name={l.name} />
              <div className="hr-grow">
                <Applicant jobId={l.job.id} id={l.id} name={l.name} />
                <p>
                  {l.round.title}
                  {l.at === undefined ? "" : ` with ${l.at.panel === undefined || l.at.panel.length === 0 ? l.at.interviewer : l.at.panel.map((p) => p.name).join(", ")}`}. {l.job.title}
                </p>
              </div>
              <Tag tone={tone}>{words}</Tag>
              <Btn small kind={to === "Open" ? "plain" : "main"} id={`hd-open-${l.id}`} aria-label={`${to}: ${l.name}`} onClick={() => setOpen(l)}>
                {to}
              </Btn>
            </li>
          );
          const dated = (l: Line) => {
            const from = Date.parse(l.at!.scheduledAt);
            const now = Date.now();
            if (now > from + l.at!.minutes * 60_000) return row(l, "To score", "warn");
            return now >= from - OPENS_BEFORE ? row(l, now >= from ? "Now" : "Soon", "info", "Join") : row(l, "Booked", "ok");
          };
          const days = [...new Set(booked.map((l) => weekday(l.at!.scheduledAt)))];
          const today = weekday(new Date().toISOString());
          if (lines.length === 0) {
            return (
              <section className="hr-box">
                <None>Nobody is in an interview round right now.</None>
              </section>
            );
          }
          return (
            <>
              {arrange.length === 0 ? null : <Group title="To arrange">{arrange.map((l) => (is(l, "abandoned") ? row(l, "Did not come", "bad", "Arrange") : row(l, "To arrange", "warn", "Arrange")))}</Group>}
              {days.length === 0 ? null : (
                <div className="hr-box hd-days">
                  {days.map((d) => (
                    <Day key={d} title={d === today ? "Today" : d}>
                      {booked.filter((l) => weekday(l.at!.scheduledAt) === d).map(dated)}
                    </Day>
                  ))}
                </div>
              )}
              {waiting.length === 0 ? null : <Group title="With the candidate">{waiting.map((l) => row(l, interviews.data === undefined ? "Sent" : "Choosing a time", "info"))}</Group>}
              {held.length === 0 ? null : <Group title="Held, waiting for your decision">{held.map((l) => row(l, l.current?.score == null ? "Held" : `${Math.round(l.current.score)} marks`, "ok"))}</Group>}
              <Box title="What happens in the room">
                <ul className="hr-pad hd-room">
                  <li>
                    <CodeXml aria-hidden="true" />
                    The call and the candidate's code are on one page
                  </li>
                  <li>
                    <ListChecks aria-hidden="true" />
                    Each of you scores on the same points, on your own card
                  </li>
                  <li>
                    <UserCheck aria-hidden="true" />
                    In a final check, the test's photos stand beside the call, and a person decides
                  </li>
                </ul>
              </Box>
              {more === 0 ? null : <p className="hr-mut hr-sm">{more} more are not in this list. Open the job to see them.</p>}
            </>
          );
        }}
      </Read>
    </div>
  );
}

const Group = (of: { title: string; children: ReactNode }) => (
  <div className="hr-box">
    <Day {...of} />
  </div>
);
function Day({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-label={title}>
      <h2 className="hd-day">{title}</h2>
      <ul className="hr-lines">{children}</ul>
    </section>
  );
}
