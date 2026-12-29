import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { MyApplication } from "../hire/client.ts";
import { Area, Box, Button, ButtonLink, Head, Tag } from "../hire/kit.tsx";
import type { RoomProps } from "../hire/rooms.ts";
import { hrefs } from "../hire/routes.ts";
import { moment, plural } from "../hire/words.ts";
import { roomError, useRooms, type MyInterview, type RoomError, type RoomsClient } from "./client.ts";
import { about, clockWords, Failed, Points, Sign, stepOf, Trouble, useLoaded, useNow, Waiting, whenHere } from "./room-kit.tsx";

/**
 * When the interview with people is (docs/HIRE-V2.md §10 P10, B25, B27): one of the times offered is chosen, another is
 * asked for, or the time that stands is told, with the way into the room. A page in the portal's own frame.
 */

const MAX_ASK = 300;
/** The room's door is shown open this long before the time. */
export const EARLY_MS = 15 * 60_000;

export default function InterviewTime({ application, client, refresh }: RoomProps) {
  const rooms = useRooms(client);
  const { it, again, put } = useLoaded(() => rooms.interview(application.id), application.id);
  if (it.state === "loading") return <Waiting label="Opening your interview…" />;
  if (it.state === "error") return <Trouble error={it.error} retry={again} applicationId={application.id} />;
  return <Page application={application} rooms={rooms} mine={it.data} onRead={put} onChange={(mine) => (put(mine), void refresh())} />;
}

interface PageProps {
  readonly application: MyApplication;
  readonly rooms: RoomsClient;
  readonly mine: MyInterview;
}

function Page({ onRead, onChange, ...props }: PageProps & { readonly onRead: (mine: MyInterview) => void; readonly onChange: (mine: MyInterview) => void }) {
  const { application, mine } = props;
  const final = stepOf(application, "interview", "final_check")?.kind === "final_check";
  // Said once it is done, and focus goes with it: the form that was pressed is not there any more.
  const [said, setSaid] = useState("");
  const heading = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    if (said !== "") heading.current?.focus();
  }, [said]);
  const done = (next: MyInterview, words: string) => {
    onChange(next);
    setSaid(words);
  };
  return (
    <div className="hj-pg hj-pg-narrow">
      <Head
        title={
          <span ref={heading} tabIndex={-1}>
            {final ? "Final check" : "Interview"}
          </span>
        }
        sub={about(application)}
      />
      <p className="hj-vh" role="status">
        {said}
      </p>
      {mine.scheduledAt === null ? null : <Booked {...props} final={final} at={mine.scheduledAt} />}
      {mine.state === "choose" ? <Choose {...props} onRead={onRead} onDone={(next) => done(next, next.scheduledAt === null ? "" : `Booked for ${moment(next.scheduledAt)}.`)} /> : null}
      {mine.state === "asked" ? (
        <Message icon="message-circle-question" title="You asked for another time">
          {application.company.name} has been told and will send new times. {mine.scheduledAt === null ? "We mail you when they do." : "Until then, the time above stands."}
        </Message>
      ) : (
        <AskAnother {...props} onDone={(next) => done(next, "The company has been told that you need another time.")} />
      )}
      <Box title="Keep ready">
        <Points
          items={[
            ["laptop", "A laptop with a camera and a mic. You may be asked to write code"],
            ["user-round", "A quiet place where you are alone"],
            ...(final ? ([["id-card", "The photo ID you showed at the test. You are asked a little about your own code"]] as const) : []),
            ["clock", "Come five minutes early"],
          ]}
        />
      </Box>
    </div>
  );
}

function Message({ icon, title, children }: { readonly icon: "message-circle-question" | "calendar-clock"; readonly title: string; readonly children: ReactNode }) {
  return (
    <section className="hj-box" aria-label={title}>
      <div className="hj-bb hr-side">
        <Sign icon={icon} tone={3} />
        <div>
          <h2>{title}</h2>
          <p className="hj-sub">{children}</p>
        </div>
      </div>
    </section>
  );
}

function Booked({ application, rooms, mine, at, final }: PageProps & { readonly at: string; readonly final: boolean }) {
  const now = useNow(rooms);
  const left = Date.parse(at) - now;
  const here = whenHere(at);
  return (
    <section className="hj-box" aria-label="Your time">
      <div className="hj-bb hr-side">
        <Sign icon="calendar-check" tone={8} />
        <div>
          <p className="hr-big">{moment(at)}</p>
          <p className="hj-sub">
            {here === null ? "" : `That is ${here} where you are. `}
            {plural(mine.minutes, "minute")}
            {mine.interviewer === null ? "." : ` with ${mine.interviewer}.`}
          </p>
        </div>
        <Tag tone="good" icon="check">
          Booked
        </Tag>
      </div>
      <div className="hj-foot">
        <span className="hj-grow hj-sub">
          {left > 86_400_000 ? "The room opens 15 minutes before." : left > EARLY_MS ? `The room opens in ${clockWords(left - EARLY_MS)}` : left > 0 ? `Begins in ${clockWords(left)}` : "It has begun."}
        </span>
        {left <= EARLY_MS ? (
          <ButtonLink to={hrefs.room(application.id, "interview")} look="primary" icon={final ? "shield-check" : "video"}>
            Open the room
          </ButtonLink>
        ) : (
          <Button disabled>Open the room</Button>
        )}
      </div>
    </section>
  );
}

function Choose({ application, rooms, mine, onRead, onDone }: PageProps & { readonly onRead: (next: MyInterview) => void; readonly onDone: (next: MyInterview) => void }) {
  const [slot, setSlot] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<RoomError | null>(null);
  const take = async (event: FormEvent) => {
    event.preventDefault();
    if (slot === null || busy) return;
    setBusy(true);
    setError(null);
    try {
      onDone(await rooms.choose(application.id, slot));
    } catch (caught) {
      const failed = roomError(caught);
      setError(failed);
      setBusy(false);
      // Someone took it a moment before: the times that are left.
      if (failed.is("slot_gone")) {
        setSlot(null);
        await rooms.interview(application.id).then(onRead, () => undefined);
      }
    }
  };
  if (mine.slots.length === 0)
    return (
      <>
        {error === null ? null : <Failed error={error} />}
        <Message icon="calendar-clock" title="None of the times offered is open any more">
          Ask for another below, and say what suits you.
        </Message>
      </>
    );
  return (
    <form onSubmit={(event) => void take(event)}>
      <Box
        title={mine.scheduledAt === null ? "Choose a time" : "Choose a new time"}
        right={<span className="hj-mut">{plural(mine.minutes, "minute")} each</span>}
        foot={
          <>
            <span className="hj-grow hj-mut">{mine.interviewer === null ? "" : `With ${mine.interviewer}`}</span>
            <Button type="submit" look="primary" busy={busy} disabled={slot === null}>
              {busy ? "Booking…" : "Book this time"}
            </Button>
          </>
        }
      >
        <fieldset className="hj-set">
          <legend className="hj-vh">Times offered, in India time</legend>
          <div className="hj-picks">
            {mine.slots.map((s) => {
              const here = whenHere(s);
              return (
                <label key={s}>
                  <input type="radio" name="slot" value={s} checked={slot === s} disabled={busy} onChange={() => setSlot(s)} />
                  <span>
                    {moment(s)}
                    {here === null ? null : <span className="hj-hint hr-under">{here} where you are</span>}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
        {error === null ? null : <Failed error={error} />}
      </Box>
    </form>
  );
}

function AskAnother({ application, rooms, mine, onDone }: PageProps & { readonly onDone: (next: MyInterview) => void }) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<RoomError | null>(null);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (open) form.current?.querySelector("textarea")?.focus();
  }, [open]);
  const ask = async (event: FormEvent) => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      onDone(await rooms.askAnotherTime(application.id, note.trim()));
    } catch (caught) {
      setError(roomError(caught));
      setBusy(false);
    }
  };
  if (!open)
    return (
      <div className="hj-row hj-wrap">
        <span className="hj-sub">{mine.state === "choose" ? "None of these suits you?" : "Something came up?"}</span>
        <Button onClick={() => setOpen(true)}>Ask for another time</Button>
      </div>
    );
  return (
    <form ref={form} onSubmit={(event) => void ask(event)}>
      <Box
        title="Ask for another time"
        foot={
          <>
            <span className="hj-grow" />
            <Button onClick={() => setOpen(false)}>Not now</Button>
            <Button type="submit" look="primary" busy={busy}>
              {busy ? "Sending…" : "Send"}
            </Button>
          </>
        }
      >
        <p className="hj-sub">You can ask once, until the company answers.{mine.scheduledAt === null ? "" : " The time you have stands until then."}</p>
        <Area label="When does it suit you?" rows={3} maxLength={MAX_ASK} value={note} readOnly={busy} placeholder="For example: any weekday after 6 pm" onValue={setNote} />
        {error === null ? null : <Failed error={error} />}
      </Box>
    </form>
  );
}
