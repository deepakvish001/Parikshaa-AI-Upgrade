import { lazy, Suspense, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CalendarClock, CalendarPlus, Plus, X } from "lucide-react";
import type { Interview, InterviewScorecard, Recommendation } from "../api.ts";
import type { PanelProps } from "./applicant-tabs.ts";
import { Choose, MAX_NOTE, RECOMMENDED } from "./decide-kit.tsx";
import { FinalCheckPanel } from "./final-check.tsx";
import type { Application, InterviewHow, Round } from "./hire-api.ts";
import { Ask, Box, Btn, Check, Field, Foot, hasProblem, IconBtn, None, Note, plural, Read, Tag, useAct, useHire, wordsOf, Area } from "./hire-kit.tsx";
import { Recordings } from "./recordings.tsx";
import { dateIn, fromField, time, toField, whenLong } from "./when.ts";

/**
 * Arranging an applicant's interview with people, holding it and scoring it (docs/HIRE-V2.md §10 P10, B25 to B29). For
 * the applicant's Live tab and for the Interviews page. In a final check the test's photos and the applicant's own code
 * stand beside the scorecard, which must say whether this is who sat the test.
 */

/** The call itself, with what draws it: the console's own part of lane L6. */
const LiveInterview = lazy(() => import("../components/LiveInterview.tsx"));

const LIVE: readonly string[] = ["interview", "final_check"];
/** What a round keeps of its interview (the store's `LiveDetail`), and of one held. */
interface LiveDetail {
  readonly offer?: { readonly slots: readonly string[]; readonly minutes: number; readonly at: string };
  readonly askedAt?: string;
  readonly scheduledAt?: string;
  readonly minutes?: number;
  readonly noShow?: boolean;
}
const SAME = [
  ["yes", "Same person"],
  ["no", "Not the same"],
  ["unsure", "Not sure"],
] as const;
/** Scored where the round names nothing of its own, as in the interview room. */
const CRITERIA = ["Problem solving", "Code quality", "Communication", "Fundamentals"];

/** Interviews of applicants, latest first; only for those who may score them. */
export function useInterviews() {
  const { client, interviews } = useHire();
  return useQuery({ queryKey: ["hire", "interviews"], queryFn: async () => (await client.interviews()).filter((i) => i.hireApplication != null), enabled: interviews });
}

export function InterviewPanel({ application: a, rounds }: { application: Application; rounds: readonly Round[] }) {
  const { can, client, interviews: takes } = useHire();
  const interviews = useInterviews();
  const [asking, setAsking] = useState<"offer" | "book" | "off" | "noshow" | null>(null);
  const round = rounds.find((r) => r.id === a.roundId);
  const mine = (interviews.data ?? []).filter((i) => i.hireApplication === a.id);
  const held = mine.filter((i) => i.status === "done");
  if (round === undefined || !LIVE.includes(round.kind)) {
    return (
      <div className="hr-stack hr-stack-l">
        {held.length > 0 ? <Scorecards interviews={held} /> : <Box title="Live interview"><None>It is arranged here once they are in an interview round.</None></Box>}
        <Recordings applicationId={a.id} />
      </div>
    );
  }
  const result = a.results.find((r) => r.roundId === round.id);
  const live = (result?.detail ?? {}) as LiveDetail;
  const status = a.status === "active" ? (result?.status ?? "pending") : "over";
  const booked = status === "invited" && live.scheduledAt !== undefined ? live.scheduledAt : null;
  const room = mine.find((i) => i.status === "scheduled");
  const may = can("hire:decide") && takes;
  const asked = live.askedAt === undefined ? undefined : [...a.timeline].reverse().find((e) => e.kind === "interview_asked" && e.text !== null)?.text;
  const begun = booked !== null && Date.parse(booked) <= Date.now();
  const open = ["pending", "invited", "abandoned", "expired"].includes(status);
  // What to hold beside the call, in the final check.
  const beside = round.kind === "final_check" && status !== "over" && may;
  return (
    <div className="hr-stack hr-stack-l">
      <div className={beside ? "hd-beside" : "hr-stack hr-stack-l"}>
        <div className="hr-stack hr-stack-l">
          <Box
            title={round.title}
            {...(booked === null ? {} : { sub: `${whenLong(booked)}, ${plural(live.minutes ?? 0, "minute")}. India time` })}
            right={
              status === "over" ? <Tag>Not going any more</Tag>
              : status === "done" ? <Tag tone="ok">Held</Tag>
              : live.askedAt !== undefined ? <Tag tone="warn">Asked for another time</Tag>
              : live.offer !== undefined ? <Tag tone="info">Waiting for them to choose</Tag>
              : booked !== null ? <Tag tone="ok">Booked</Tag>
              : status === "abandoned" ? <Tag tone="bad">Did not come</Tag>
              : <Tag tone="warn">To arrange</Tag>
            }
          >
            <div className="hr-pad hr-stack">
              {live.askedAt === undefined ? null : (
                <Note tone="warn">
                  <b>None of the times suited them.</b> {asked == null ? "They left no note." : `"${asked}"`}
                </Note>
              )}
              {live.offer === undefined ? null : (
                <div>
                  <p className="hr-sub">{live.askedAt === undefined ? "Times they can choose from:" : "Times they were offered:"}</p>
                  <ul className="hd-times">
                    {live.offer.slots.map((s) => (
                      <li key={s}>
                        <CalendarClock aria-hidden="true" />
                        {whenLong(s)}
                      </li>
                    ))}
                  </ul>
                  {booked === null ? null : <p className="hr-mut hr-sm">The time booked stands until they choose.</p>}
                </div>
              )}
              {open && live.offer === undefined && booked === null ? (
                <p className="hr-sub">{status === "abandoned" ? "It can be booked again, or their application stopped." : "Offer a few times and they pick one, or book a time you have agreed."}</p>
              ) : null}
              {booked !== null && room !== undefined ? (
                <>
                  <Holding room={room} a={a} may={may} />
                  <Suspense fallback={<p className="hr-mut">Opening the room…</p>}>
                    <LiveInterview client={client} interview={room} />
                  </Suspense>
                </>
              ) : null}
              {status === "done" ? <p className="hr-sub">Held. Move them on, or stop here.</p> : null}
              {may || !open ? null : <p className="hr-mut hr-sm">Arranging needs an account that decides on applicants and scores interviews. Ask an owner.</p>}
            </div>
            {may && open ? (
              <Foot>
                {booked !== null || live.offer !== undefined ? <Btn onClick={() => setAsking("off")}>{booked === null ? "Take the times back" : "Call it off"}</Btn> : null}
                {begun ? <Btn onClick={() => setAsking("noshow")}>They did not come</Btn> : null}
                <span className="hr-grow" />
                <Btn icon={CalendarPlus} onClick={() => setAsking("book")}>
                  {booked === null ? "Book a time" : "Move it"}
                </Btn>
                <Btn kind={booked === null && (live.offer === undefined || live.askedAt !== undefined) ? "main" : "plain"} onClick={() => setAsking("offer")}>
                  {live.offer === undefined ? "Offer times" : "Offer other times"}
                </Btn>
              </Foot>
            ) : null}
          </Box>
          {interviews.error == null ? null : <Note tone="bad">{wordsOf(interviews.error)}</Note>}
          {booked !== null && room !== undefined ? <TheirCode id={room.id} /> : null}
        </div>
        {beside ? (
          <div className="hr-stack hr-stack-l hd-aside">
            <FinalCheckPanel applicationId={a.id} />
          </div>
        ) : null}
        {booked !== null && room !== undefined && takes ? <Score key={room.id} interview={room} /> : null}
      </div>
      {held.length === 0 ? null : <Scorecards interviews={held} />}
      <Recordings applicationId={a.id} />
      {asking === "offer" || asking === "book" ? <Arrange how={asking} a={a} round={round} booked={booked} onClose={() => setAsking(null)} /> : null}
      {asking === "off" || asking === "noshow" ? <Sure what={asking} a={a} booked={booked} onClose={() => setAsking(null)} /> : null}
    </div>
  );
}

/** The problem and the candidate's code as they type it, once there is any of either. */
function TheirCode({ id }: { id: string }) {
  const { client } = useHire();
  const query = useQuery({ queryKey: ["interview", id], queryFn: () => client.interview(id), refetchInterval: (q) => (q.state.data?.status === "scheduled" ? 3000 : false) });
  const i = query.data;
  if (i === undefined || (i.problem === "" && i.code === "")) return null;
  return (
    <Box title="Their code" sub={i.codeUpdatedAt === null ? "Shows here as they type it" : `Last typed ${time(i.codeUpdatedAt)}`} right={<Tag>{i.language}</Tag>}>
      {i.problem === "" ? null : <p className="hr-pad hr-sub hd-said">{i.problem}</p>}
      {i.code === "" ? <None>Nothing typed yet.</None> : (
        <pre className="hd-pre" tabIndex={0} role="group" aria-label="Their code" aria-live="off">
          {i.code}
        </pre>
      )}
    </Box>
  );
}

/** Who holds it. Whoever arranges it can take off someone who cannot, short of the last, and of one who has scored. */
function Holding({ room, a, may }: { room: Interview; a: Application; may: boolean }) {
  const { api } = useHire();
  const [asked, setAsked] = useState<{ readonly userId: string; readonly name: string } | null>(null);
  const off = useAct((userId: string) => api.takeOffPanel(a.jobId, a.id, userId), { said: "Taken off. They are told.", quiet: true, then: () => setAsked(null) });
  const panel = room.panel ?? [];
  if (panel.length < 2 || !may) return <p className="hr-sub">With {panel.length === 0 ? room.interviewer : panel.map((p) => p.name).join(", ")}.</p>;
  return (
    <>
      <ul className="hr-pills" aria-label="Who holds it">
        {panel.map((p) => (
          <li key={p.userId} className="hr-tag">
            {p.name}
            {p.scored ? ", scored" : <IconBtn label={`Take ${p.name} off the panel`} icon={X} onClick={() => setAsked(p)} />}
          </li>
        ))}
      </ul>
      {asked === null ? null : (
        <Ask
          title={`Take ${asked.name} off the panel?`}
          onClose={() => (setAsked(null), off.reset())}
          foot={
            <>
              <span className="hr-grow" />
              <Btn onClick={() => (setAsked(null), off.reset())}>Cancel</Btn>
              <Btn kind="main" busy={off.isPending} onClick={() => off.mutate(asked.userId)}>
                Take them off
              </Btn>
            </>
          }
        >
          <p className="hr-sub">The interview goes on with the others, and closes once they have all scored. {asked.name} gets a mail, and it leaves their calendar.</p>
          {off.error === null ? null : <Note tone="bad">{wordsOf(off.error)}</Note>}
        </Ask>
      )}
    </>
  );
}

function Sure({ what, a, booked, onClose }: { what: "off" | "noshow"; a: Application; booked: string | null; onClose: () => void }) {
  const { api } = useHire();
  const off = what === "off";
  const act = useAct(() => (off ? api.cancelInterview(a.jobId, a.id) : api.didNotCome(a.jobId, a.id)), { said: off ? (booked === null ? "Taken back" : "Called off") : "Noted", quiet: true, then: onClose });
  return (
    <Ask
      title={off ? (booked === null ? "Take the times back?" : "Call the interview off?") : `${a.name} did not come?`}
      onClose={onClose}
      foot={
        <>
          <span className="hr-grow" />
          <Btn onClick={onClose}>Cancel</Btn>
          <Btn kind="danger" busy={act.isPending} onClick={() => act.mutate(undefined)}>
            {off ? (booked === null ? "Take them back" : "Call it off") : "They did not come"}
          </Btn>
        </>
      }
    >
      <p className="hr-sub">
        {!off ? "The interview ends without a score. It can be booked again." : booked === null ? "They can no longer choose one. Their application stays in this round." : "The panel and the candidate are told. The application stays in this round."}
      </p>
      {act.error === null ? null : <Note tone="bad">{wordsOf(act.error)}</Note>}
    </Ask>
  );
}

/** Two to five times to choose from, or one that is agreed. */
function Arrange({ how, a, round, booked, onClose }: { how: "offer" | "book"; a: Application; round: Round; booked: string | null; onClose: () => void }) {
  const { api, client, me, can } = useHire();
  const start = (days: number) => `${dateIn(days)}T11:00`;
  const [slots, setSlots] = useState<readonly string[]>(how === "book" ? [booked === null ? start(1) : toField(booked)] : [start(2), start(3), start(4)]);
  const usual = typeof round.config["minutes"] === "number" ? round.config["minutes"] : round.kind === "final_check" ? 15 : 45;
  const [minutes, setMinutes] = useState(String(usual));
  const [url, setUrl] = useState("");
  const [problem, setProblem] = useState("");
  const named = Array.isArray(round.config["panel"]) ? (round.config["panel"] as unknown[]).filter((p): p is string => typeof p === "string") : [];
  const [panel, setPanel] = useState<readonly string[]>(named.length === 0 ? [me.id] : named);
  // Who may be asked for the staff list is the server's to say; without it the round's own panel holds.
  const staff = useQuery({ queryKey: ["staff"], queryFn: () => client.listStaff(), enabled: can("staff:manage"), retry: false });
  const people = (staff.data ?? []).filter((u) => !u.disabled && u.role !== "viewer" && u.role !== "invigilator");
  const moving = how === "book" && booked !== null;
  // The panel, the call and the problem of one that is booked already stay with it.
  const same = booked !== null;
  const input = (): InterviewHow => ({
    minutes: Number(minutes),
    ...(same || people.length === 0 ? {} : { panel }),
    ...(same || url.trim() === "" ? {} : { meetingUrl: url.trim() }),
    ...(same || problem.trim() === "" ? {} : { problem: problem.trim() }),
  });
  const send = useAct(
    async (evenIfBusy: boolean) => {
      if (how === "offer") await api.offerTimes(a.jobId, a.id, { ...input(), slots: slots.map(fromField) });
      else await api.bookInterview(a.jobId, a.id, { ...input(), scheduledAt: fromField(slots[0]!), ...(evenIfBusy ? { evenIfBusy } : {}) });
    },
    { said: how === "offer" ? "Sent. They choose one, signed in." : moving ? "Moved. Everyone is told." : "Booked. Everyone is told.", quiet: true, then: onClose },
  );
  const ready = slots.every((s) => s !== "") && Number(minutes) >= 10 && (people.length === 0 || same || panel.length > 0);
  const busy = how === "book" && hasProblem(send.error, "panel_busy");
  return (
    <Ask
      wide
      title={how === "offer" ? `Offer times to ${a.name}` : moving ? `Move ${a.name}'s interview` : `Book ${a.name}'s interview`}
      onClose={onClose}
      onSubmit={() => ready && !send.isPending && send.mutate(false)}
      foot={
        <>
          <span className="hr-grow" />
          <Btn onClick={onClose}>Cancel</Btn>
          <Btn type="submit" kind="main" disabled={!ready} busy={send.isPending}>
            {how === "offer" ? "Send times" : moving ? "Move it" : "Book it"}
          </Btn>
        </>
      }
    >
      <p className="hr-sub">{how === "offer" ? "Two to five times. The candidate picks one, and is reminded after two days. All in India time." : "In India time. The panel and the candidate are told, with a calendar file."}</p>
      <div className="hr-stack">
        {slots.map((s, i) => (
          <div key={i} className="hd-slot">
            <Field label={how === "offer" ? `Time ${i + 1}` : "Date and time"} type="datetime-local" value={s} required onText={(v) => setSlots(slots.map((x, n) => (n === i ? v : x)))} />
            {how === "offer" && slots.length > 2 ? <IconBtn label={`Take out time ${i + 1}`} icon={X} onClick={() => setSlots(slots.filter((_, n) => n !== i))} /> : null}
          </div>
        ))}
        {how === "offer" && slots.length < 5 ? (
          <div>
            <Btn small icon={Plus} onClick={() => setSlots([...slots, start(slots.length + 2)])}>
              Add a time
            </Btn>
          </div>
        ) : null}
      </div>
      <Field label="Minutes" type="number" min={10} max={240} value={minutes} onText={setMinutes} />
      {same ? (
        <p className="hr-mut hr-sm">The panel, the video call and the problem stay as they are.</p>
      ) : (
        <>
          {people.length === 0 ? (
            <p className="hr-mut hr-sm">{named.length === 0 ? "You will hold it." : "The people the round names will hold it."}</p>
          ) : (
            <fieldset className="hd-panel">
              <legend>Who holds it. Each scores for themselves</legend>
              {people.map((u) => (
                <Check key={u.id} checked={panel.includes(u.id)} disabled={!panel.includes(u.id) && panel.length >= 8} onCheck={(on) => setPanel(on ? [...panel, u.id] : panel.filter((p) => p !== u.id))}>
                  {u.id === me.id ? `${u.name} (you)` : u.name}
                </Check>
              ))}
            </fieldset>
          )}
          <Field label="Video call link" type="url" placeholder="https://" hint="Left empty, a room is made." value={url} onText={setUrl} />
          {round.kind === "final_check" ? null : <Area label="Problem to start on, if any" rows={3} maxLength={20_000} value={problem} onText={setProblem} />}
        </>
      )}
      {send.error === null ? null : (
        <Note
          tone="bad"
          {...(busy
            ? {
                action: (
                  <Btn small busy={send.isPending} onClick={() => send.mutate(true)}>
                    {moving ? "Move it anyway" : "Book it anyway"}
                  </Btn>
                ),
              }
            : {})}
        >
          {wordsOf(send.error)}
        </Note>
      )}
    </Ask>
  );
}

/** One's own scorecard, while the interview stands. */
function Score({ interview: i }: { interview: Interview }) {
  const { client, me } = useHire();
  const cache = useQueryClient();
  const [marks, setMarks] = useState<Readonly<Record<string, number>>>({});
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [same, setSame] = useState<InterviewScorecard["samePerson"]>(undefined);
  const [summary, setSummary] = useState("");
  const given = i.criteria ?? [];
  const criteria = given.length > 0 ? given : CRITERIA;
  const save = useAct(
    () => client.scoreInterview(i.id, { criteria: criteria.filter((c) => marks[c] !== undefined).map((name) => ({ name, score: marks[name]! })), recommendation: recommendation!, summary: summary.trim(), samePerson: same }),
    { said: (out) => (out.status === "done" ? "Saved. The interview is closed." : "Saved. The rest of the panel is still to score."), quiet: true, then: () => void cache.invalidateQueries({ queryKey: ["interviews"] }) },
  );
  const panel = i.panel ?? [];
  if (panel.length > 0 && !panel.some((p) => p.userId === me.id)) return null;
  const own = i.scores?.find((s) => s.userId === me.id);
  if (own !== undefined) {
    const left = panel.filter((p) => !p.scored).map((p) => p.name);
    return <Note tone="ok">Your scorecard is saved. {left.length === 0 ? "" : `Still to score: ${left.join(", ")}.`}</Note>;
  }
  const enough = given.length > 0 ? given.every((c) => marks[c] !== undefined) : Object.keys(marks).length > 0;
  const ready = enough && recommendation !== null && (i.checkPerson !== true || same !== undefined);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (ready) save.mutate(undefined);
      }}
    >
      <Box title="Your scorecard" sub="Once it is saved it stands. The candidate does not see it">
        <div className="hr-pad hr-stack">
          {i.checkPerson === true ? (
            <Choose label="Is this who sat the test?" options={SAME} value={same} onPick={setSame} hint='"Not the same" puts a strong sign on the application. It rejects nobody.' />
          ) : null}
          {criteria.map((c) => (
            <Choose key={c} label={c} options={[1, 2, 3, 4, 5].map((n) => [n, String(n)] as const)} value={marks[c]} onPick={(n) => setMarks({ ...marks, [c]: n })} says={(n) => `${n} of 5`} />
          ))}
          <Choose label="Would you take them on?" options={Object.entries(RECOMMENDED) as [Recommendation, string][]} value={recommendation ?? undefined} onPick={setRecommendation} />
          <Area label="What you saw" rows={3} maxLength={MAX_NOTE} value={summary} onText={setSummary} />
          {save.error === null ? null : <Note tone="bad">{wordsOf(save.error)}</Note>}
        </div>
        <Foot>
          <span className="hr-grow hr-mut hr-sm">{panel.length > 1 ? "The interview closes once all of you have scored." : "This closes the interview."}</span>
          <Btn type="submit" kind="main" disabled={!ready} busy={save.isPending}>
            Save
          </Btn>
        </Foot>
      </Box>
    </form>
  );
}

const SAID = { yes: ["Same person", "ok"], no: ["Not the same person", "bad"], unsure: ["Not sure it is the same person", "warn"] } as const;

/** Interviews held: each member's marks, side by side, and what they wrote. */
function Scorecards({ interviews }: { interviews: readonly Interview[] }) {
  return (
    <>
      {interviews.map((i) => {
        const cards = (i.scores ?? []).length > 0 ? i.scores!.map((s) => ({ name: s.name, card: s.scorecard })) : i.scorecard === null ? [] : [{ name: i.interviewer, card: i.scorecard }];
        const names = [...new Set(cards.flatMap((c) => c.card.criteria.map((x) => x.name)))];
        const of = (card: InterviewScorecard, name: string) => card.criteria.find((x) => x.name === name)?.score;
        return (
          <Box key={i.id} title={i.title} sub={`Held ${whenLong(i.scheduledAt)}`} right={i.scorecard?.samePerson === undefined ? undefined : <Tag tone={SAID[i.scorecard.samePerson][1]}>{SAID[i.scorecard.samePerson][0]}</Tag>}>
            {cards.length === 0 ? (
              <None>No scorecard was kept.</None>
            ) : (
              <>
                <div className="hr-scroll hd-scroll" tabIndex={0} role="group" aria-label={`Scorecards of ${i.title}`}>
                  <table className="hr-table">
                    <thead>
                      <tr>
                        <th scope="col">Measured</th>
                        {cards.map((c) => (
                          <th key={c.name} scope="col">
                            {c.name}
                          </th>
                        ))}
                        {cards.length > 1 ? (
                          <th scope="col" className="hr-end">
                            Together
                          </th>
                        ) : null}
                      </tr>
                    </thead>
                    <tbody>
                      {names.map((n) => (
                        <tr key={n}>
                          <td>
                            <b>{n}</b>
                          </td>
                          {cards.map((c) => (
                            <td key={c.name}>
                              {of(c.card, n) === undefined ? "-" : `${of(c.card, n)} of 5`}
                            </td>
                          ))}
                          {cards.length > 1 ? (
                            <td className="num hr-end">
                              <b>{i.scorecard === null || of(i.scorecard, n) === undefined ? "-" : Math.round(of(i.scorecard, n)! * 10) / 10}</b>
                            </td>
                          ) : null}
                        </tr>
                      ))}
                      <tr>
                        <td>
                          <b>Would take them on</b>
                        </td>
                        {cards.map((c) => (
                          <td key={c.name}>{RECOMMENDED[c.card.recommendation]}</td>
                        ))}
                        {cards.length > 1 ? <td className="hr-end">{i.scorecard === null ? "-" : RECOMMENDED[i.scorecard.recommendation]}</td> : null}
                      </tr>
                    </tbody>
                  </table>
                </div>
                {cards.some((c) => c.card.summary !== "") ? (
                  <div className="hr-pad hr-stack">
                    {cards
                      .filter((c) => c.card.summary !== "")
                      .map((c) => (
                        <p key={c.name} className="hr-sub hd-quote">
                          "{c.card.summary}" {c.name}
                        </p>
                      ))}
                  </div>
                ) : null}
              </>
            )}
          </Box>
        );
      })}
    </>
  );
}

/** An applicant's interview by id alone, for a page that has only their row. */
export function InterviewOf({ applicationId, rounds }: { applicationId: string; rounds: readonly Round[] }) {
  const { api } = useHire();
  const query = useQuery({ queryKey: ["hire", "application", applicationId], queryFn: () => api.application(applicationId) });
  return (
    <Read query={query} what="Opening">
      {(a) => <InterviewPanel application={a} rounds={rounds} />}
    </Read>
  );
}

/** The applicant's Live tab. */
export const LiveTab = ({ a, job }: PanelProps) => <InterviewPanel application={a} rounds={job.rounds} />;
