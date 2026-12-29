import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { CalendarCheck, CalendarClock, Clock3, DoorOpen, Laptop, MessageCircleQuestion, UsersRound } from "lucide-react";
import { roomError, type MyInterview, type RoomApplication, type RoomError } from "./client.ts";
import { about, applicationHref, clockWords, dayInIndia, Loading, minutesWords, stepOf, Tag, Tile, timeInIndia, To, Trouble, useLoaded, useNow, whenHere, whenInIndia, type RoomProps } from "./parts.tsx";

/**
 * When the interview with people is (docs/HIRE-V2.md §10 P10, B25, B27): one of the times offered is chosen, another is
 * asked for, or the time that stands is told, with the way into the room. A page in the portal's own shell.
 */

const MAX_ASK = 300;
/** The room's door is shown open this long before the time. */
export const EARLY_MS = 15 * 60_000;

export default function InterviewTime({ client, applicationId: id, nav }: RoomProps) {
  const { it, again, put } = useLoaded(async () => {
    const [application, mine] = await Promise.all([client.application(id), client.interview(id)]);
    return { application, mine };
  }, id);
  return (
    <div className="hr pg">
      {it.state === "loading" ? (
        <Loading label="Opening your interview…" />
      ) : it.state === "error" ? (
        <Trouble error={it.error} retry={again} nav={nav} applicationId={id} />
      ) : (
        <Page client={client} applicationId={id} nav={nav} application={it.data.application} mine={it.data.mine} onChange={(mine) => put({ application: it.data.application, mine })} />
      )}
    </div>
  );
}

type PageProps = Pick<RoomProps, "client" | "applicationId" | "nav"> & {
  readonly application: RoomApplication;
  readonly mine: MyInterview;
  readonly onChange: (mine: MyInterview) => void;
};

function Page({ client, applicationId: id, nav, application, mine, onChange }: PageProps) {
  const step = stepOf(application, "interview", "final_check");
  const final = step?.kind === "final_check";
  const title = final ? "Final check" : "Interview";
  // Said once it is done, and focus goes with it: the form that was pressed is not there any more.
  const [said, setSaid] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    if (said !== "") heading.current?.focus();
  }, [said]);
  const done = (next: MyInterview, words: string) => {
    onChange(next);
    setSaid(words);
  };
  const props = { client, applicationId: id, nav, application, mine };
  return (
    <>
      <div className="hd">
        <h1 ref={heading} tabIndex={-1}>
          {title}
        </h1>
        <p>{about(application)}</p>
      </div>
      <p className="vh" role="status">
        {said}
      </p>
      {mine.scheduledAt === null ? null : <Booked {...props} final={final} at={mine.scheduledAt} />}
      {mine.state === "choose" ? <Choose {...props} onDone={(next) => done(next, next.scheduledAt === null ? "" : `Booked for ${whenInIndia(next.scheduledAt)}, India time.`)} onChange={onChange} /> : null}
      {mine.state === "asked" ? (
        <section className="box" aria-label="Another time">
          <div className="bb row">
            <Tile icon={MessageCircleQuestion} tone={3} />
            <div className="grow">
              <h2>You asked for another time</h2>
              <p className="sub">
                {application.company.name} has been told and will send new times. {mine.scheduledAt === null ? "We mail you when they do." : "Until then, the time above stands."}
              </p>
            </div>
          </div>
        </section>
      ) : (
        <AskAnother {...props} onDone={(next) => done(next, "The company has been told that you need another time.")} />
      )}
      <Ready />
    </>
  );
}

type PartProps = Omit<PageProps, "onChange">;

function Booked({ client, applicationId: id, nav, mine, at, final }: PartProps & { readonly at: string; readonly final: boolean }) {
  const now = useNow(client);
  const left = Date.parse(at) - now;
  const open = left <= EARLY_MS;
  const here = whenHere(at);
  return (
    <section className="box" aria-label="Your time">
      <div className="bb stackg">
        <div className="row">
          <Tile icon={CalendarCheck} tone={8} />
          <p className="bigt grow">{whenInIndia(at)}</p>
          <Tag tone="g">Booked</Tag>
        </div>
        <p className="sub">
          India time{here === null ? "" : `, which is ${here} where you are`}. {minutesWords(mine.minutes)}
          {mine.interviewer === null ? "." : ` with ${mine.interviewer}.`}
        </p>
        {final ? <p className="sub">Keep the photo ID you showed at the test with you. You are asked a little about your own code.</p> : null}
      </div>
      <div className="sh-f">
        <span className="grow mut" role="timer">
          {left > 86_400_000 ? "The room opens 15 minutes before." : left > EARLY_MS ? `The room opens in ${clockWords(left - EARLY_MS)}` : left > 0 ? `Begins in ${clockWords(left)}` : "It has begun."}
        </span>
        {open ? (
          <To nav={nav} href={applicationHref(id, "interview/room")} className="btn pri">
            <DoorOpen className="i" aria-hidden="true" />
            Open the room
          </To>
        ) : (
          <button type="button" className="btn" disabled>
            Open the room
          </button>
        )}
      </div>
    </section>
  );
}

function Choose({ client, applicationId: id, nav, mine, onDone, onChange }: PartProps & { readonly onDone: (next: MyInterview) => void; readonly onChange: (next: MyInterview) => void }) {
  const [slot, setSlot] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<RoomError | null>(null);
  const take = async (event: FormEvent) => {
    event.preventDefault();
    if (slot === null) return;
    setBusy(true);
    setError(null);
    try {
      onDone(await client.choose(id, slot));
    } catch (caught) {
      const failed = roomError(caught);
      setError(failed);
      setBusy(false);
      // Someone took it a moment before: the times that are left.
      if (failed.is("slot_gone")) {
        setSlot(null);
        await client.interview(id).then(onChange, () => undefined);
      }
    }
  };
  if (mine.slots.length === 0)
    return (
      <section className="box" aria-label="Choose a time">
        <div className="bb row">
          <Tile icon={CalendarClock} tone={3} />
          <div className="grow">
            <h2>None of the times offered is open any more</h2>
            <p className="sub">Ask for another below, and say what suits you.</p>
          </div>
        </div>
        {error === null ? null : <Refusal error={error} nav={nav} />}
      </section>
    );
  return (
    <form className="box" onSubmit={(event) => void take(event)}>
      <div className="bh">
        <h2>{mine.scheduledAt === null ? "Choose a time" : "Choose a new time"}</h2>
        <span className="grow" />
        <span className="mut sm">{minutesWords(mine.minutes)} each, India time</span>
      </div>
      <fieldset className="bb vd">
        <legend className="vh">Times offered, India time</legend>
        {mine.slots.map((s) => {
          const here = whenHere(s);
          return (
            <label key={s} className="ckl">
              <input type="radio" name="slot" value={s} checked={slot === s} disabled={busy} onChange={() => setSlot(s)} />
              <span>
                <b>
                  {dayInIndia(s)}, {timeInIndia(s)}
                </b>
                {here === null ? null : <span className="mut sm">{here} where you are</span>}
              </span>
            </label>
          );
        })}
      </fieldset>
      {error === null ? null : <Refusal error={error} nav={nav} />}
      <div className="sh-f">
        <span className="grow mut sm">{mine.interviewer === null ? "" : `With ${mine.interviewer}`}</span>
        <button type="submit" className="btn pri" disabled={busy || slot === null}>
          {busy ? "Booking…" : "Book this time"}
        </button>
      </div>
    </form>
  );
}

function AskAnother({ client, applicationId: id, nav, mine, onDone }: PartProps & { readonly onDone: (next: MyInterview) => void }) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<RoomError | null>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (open) box.current?.focus();
  }, [open]);
  const ask = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      onDone(await client.askAnotherTime(id, note.trim()));
    } catch (caught) {
      setError(roomError(caught));
      setBusy(false);
    }
  };
  if (!open)
    return (
      <div className="row wrap">
        <span className="sub">{mine.state === "choose" ? "None of these suits you?" : "Something came up?"}</span>
        <button type="button" className="btn" onClick={() => setOpen(true)}>
          Ask for another time
        </button>
      </div>
    );
  return (
    <form className="box" onSubmit={(event) => void ask(event)}>
      <div className="bh">
        <h2>Ask for another time</h2>
      </div>
      <div className="bb stackg">
        <p className="sub">You can ask once, until the company answers.{mine.scheduledAt === null ? "" : " The time you have stands until then."}</p>
        <label className="fl1">
          <span>When does it suit you?</span>
          <textarea ref={box} rows={3} maxLength={MAX_ASK} value={note} readOnly={busy} placeholder="For example: any weekday after 6 pm" onChange={(event) => setNote(event.target.value)} />
        </label>
      </div>
      {error === null ? null : <Refusal error={error} nav={nav} />}
      <div className="sh-f">
        <span className="grow" />
        <button type="button" className="btn" disabled={busy} onClick={() => setOpen(false)}>
          Not now
        </button>
        <button type="submit" className="btn pri" disabled={busy}>
          {busy ? "Sending…" : "Send"}
        </button>
      </div>
    </form>
  );
}

/** Why it did not go through, under a form. */
export function Refusal({ error, nav }: { readonly error: RoomError; readonly nav: RoomProps["nav"] }) {
  return (
    <div className="bb err" role="alert">
      {error.kind === "offline" ? "Not sent: you are not connected. Try again once you are back." : error.kind === "server" ? "Something went wrong on our side. Try again in a moment." : error.message.replace(/([^.])$/, "$1.")}
      {error.kind === "signed_out" ? (
        <>
          {" "}
          <button type="button" className="btn s" onClick={() => nav.signIn()}>
            Sign in
          </button>
        </>
      ) : null}
    </div>
  );
}

function Ready() {
  return (
    <section className="box" aria-label="Keep ready">
      <div className="bh">
        <h2>Keep ready</h2>
      </div>
      <div className="bb">
        <ul className="kr">
          <li>
            <Laptop className="i" aria-hidden="true" />A laptop with a camera and a mic. You may be asked to write code
          </li>
          <li>
            <UsersRound className="i" aria-hidden="true" />A quiet place where you are alone
          </li>
          <li>
            <Clock3 className="i" aria-hidden="true" />
            Come five minutes early
          </li>
        </ul>
      </div>
    </section>
  );
}
