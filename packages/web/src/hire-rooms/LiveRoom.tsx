import { Suspense, useEffect, useRef, useState } from "react";
import { Markdown } from "@parikshaa/brand/markdown";
import type { MyApplication } from "../hire/client.ts";
import { Ask, Button, ButtonLink } from "../hire/kit.tsx";
import type { RoomProps } from "../hire/rooms.ts";
import { hrefs } from "../hire/routes.ts";
import { moment } from "../hire/words.ts";
import { lazy } from "../lazy-chunk.ts";
import { roomError, useRooms, type LiveRoomView, type RoomsClient } from "./client.ts";
import { Code, LanguageSelect } from "./RoomCode.tsx";
import { useCodeSaving, type Saving } from "./code-saving.ts";
import { Mark } from "./icons.tsx";
import { EARLY_MS } from "./InterviewTime.tsx";
import { about, Card, Clock, clockWords, cx, Frame, stepOf, Trouble, useLoaded, useNow, Waiting } from "./room-kit.tsx";
import { CallLink } from "./CallLink.tsx";

const VideoCall = lazy(() => import("./VideoCall.tsx"), CallLink);

/**
 * The interview with people, or the final check (docs/HIRE-V2.md §10 B25, M2, M5; mock `live-you`, `final-you`): the
 * problem, the candidate's code saved as they type, and the people on video (VideoCall.tsx). The notes and the
 * scorecard are the panel's: they are not sent here and are not shown.
 */

/** The interviewer may change the problem, or end the interview: the room is read again this often. */
const READ_MS = 15_000;

interface Bar {
  readonly back: string;
  readonly title: string;
  readonly sub: string;
}

export default function LiveRoom({ application, client, refresh, leave }: RoomProps) {
  const rooms = useRooms(client);
  const { id } = application;
  const { it, again, put } = useLoaded(() => rooms.interview(id), id);
  const now = useNow(rooms);
  const starts = it.state === "ready" && it.data.scheduledAt !== null ? Date.parse(it.data.scheduledAt) : null;
  const early = starts !== null && starts - now > EARLY_MS;

  // Moved while they wait at the door: the new time is shown.
  useEffect(() => {
    if (!early) return;
    const timer = setInterval(() => void rooms.interview(id).then(put, () => undefined), 60_000);
    return () => clearInterval(timer);
  }, [rooms, id, early, put]);

  const bar: Bar = { back: hrefs.application(id), title: stepOf(application, "interview", "final_check")?.kind === "final_check" ? "Final check" : "Live interview", sub: about(application) };
  if (it.state !== "ready") return <Frame {...bar}>{it.state === "loading" ? <Waiting label="Opening the room…" /> : <Trouble error={it.error} retry={again} applicationId={id} />}</Frame>;
  const times = (
    <ButtonLink to={hrefs.room(id, "time")} icon="calendar-clock">
      {starts === null ? "See your interview" : "Your time, or ask for another"}
    </ButtonLink>
  );
  if (starts === null || it.data.scheduledAt === null)
    return (
      <Frame {...bar}>
        <Card icon="calendar-clock" tone={3} title="Your interview has no time yet">
          {times}
        </Card>
      </Frame>
    );
  if (early)
    return (
      <Frame {...bar}>
        <Card icon="calendar-clock" title={moment(it.data.scheduledAt)}>
          <p className="hj-sub">The room opens 15 minutes before{starts - now < 86_400_000 ? <>, in {clockWords(starts - now - EARLY_MS)}</> : null}. Leave this page open and you are let in.</p>
          {times}
        </Card>
      </Frame>
    );
  return <Room application={application} rooms={rooms} bar={bar} now={now} refresh={refresh} leave={leave} />;
}

function Room({ application, rooms, bar, now, refresh, leave }: { readonly application: MyApplication; readonly rooms: RoomsClient; readonly bar: Bar; readonly now: number; readonly refresh: () => Promise<void>; readonly leave: () => void }) {
  const { id } = application;
  const { it, again, put } = useLoaded(() => rooms.room(id), id);
  const [gone, setGone] = useState(false);
  const open = it.state === "ready" && it.data.status === "scheduled" && !gone;

  useEffect(() => {
    if (!open) return;
    const read = () =>
      void rooms.room(id).then(put, (caught: unknown) => {
        // Scored, or called off: it is no longer theirs to open.
        if (roomError(caught).kind !== "refused") return;
        setGone(true);
        void refresh();
      });
    const timer = setInterval(read, READ_MS);
    return () => clearInterval(timer);
  }, [rooms, id, open, put, refresh]);

  if (it.state !== "ready") return <Frame {...bar}>{it.state === "loading" ? <Waiting label="Opening the room…" /> : <Trouble error={it.error} retry={again} applicationId={id} />}</Frame>;
  if (!open) {
    const off = it.data.status === "cancelled";
    return (
      <Frame {...bar}>
        <Card icon={off ? "circle-x" : "circle-check"} tone={off ? 3 : 8} title={off ? "This interview was called off" : "This interview is over"}>
          <p className="hj-sub" role="status">
            {off ? "Your application page says what comes next." : `Thank you. ${application.company.name} will write to you about what comes next.`}
          </p>
          <ButtonLink to={bar.back} look="primary">
            Track your application
          </ButtonLink>
        </Card>
      </Frame>
    );
  }
  return <Inside id={id} rooms={rooms} bar={bar} room={it.data} now={now} leave={leave} />;
}

const SAYS: Readonly<Record<Saving, string>> = { saved: "Saved", saving: "Saving…", waiting: "Not saved yet. Trying again", refused: "Not saved" };

function Inside({ id, rooms, bar, room, now, leave }: { readonly id: string; readonly rooms: RoomsClient; readonly bar: Bar; readonly room: LiveRoomView; readonly now: number; readonly leave: () => void }) {
  const { written, write, saving } = useCodeSaving(rooms, id, { code: room.code, language: room.language });
  const [ending, setEnding] = useState(false);
  const starts = Date.parse(room.scheduledAt);
  const left = starts + room.minutes * 60_000 - now;
  return (
    <Frame
      {...bar}
      onLeave={() => setEnding(true)}
      layout="live"
      foot={
        <div className="hr-foot">
          {starts > now ? <span className="hr-clock">Begins in {clockWords(starts - now)}</span> : left > 0 ? <Clock left={left} /> : <span className="hj-mut">The planned time is over. Go on for as long as you are asked to.</span>}
          <span className="hr-rule" aria-hidden="true" />
          <button type="button" className="hr-end" onClick={() => setEnding(true)}>
            <Mark name="phone-off" />
            Leave
          </button>
        </div>
      }
    >
      <section className="hj-box hr-fill" aria-label="The problem">
        <div className="hj-bh">
          <h2>The problem</h2>
        </div>
        <div className="hr-scroll" tabIndex={0} role="group" aria-label="The problem, in full">
          {room.problem.trim() === "" ? <p className="hr-problem">Your interviewer will put the problem here.</p> : <Markdown source={room.problem} className="hr-problem" userText />}
        </div>
      </section>
      <section className="hj-box hr-fill" aria-label="Shared code">
        <div className="hj-bh">
          <h2>
            <Mark name="code-xml" />
            Shared code
          </h2>
          <LanguageSelect value={written.language} onChange={(language) => write({ language })} />
          <span className="hj-grow" />
          <Said saving={saving} />
        </div>
        <Code value={written.code} language={written.language} label="Shared code" onChange={(code) => write({ code })} />
        <div className="hj-foot">
          {saving === "refused" ? (
            <p className="hj-error hj-grow" role="alert">
              Your code could not be saved: the interview is not open any more. Copy it if you need it.
            </p>
          ) : (
            <span className="hj-mut hj-grow">The panel sees your code as you type. It is not run here: talk them through it.</span>
          )}
        </div>
      </section>
      <div className="hr-people">
        <Suspense fallback={<Waiting label="Opening the call…" />}>
          <VideoCall applicationId={id} meetingUrl={room.meetingUrl} interviewer={room.interviewer} />
        </Suspense>
      </div>
      {ending ? (
        <Ask
          title="Leave the room?"
          onClose={() => setEnding(false)}
          foot={
            <>
              <Button look="primary" onClick={() => setEnding(false)}>
                Stay
              </Button>
              <Button look="danger" onClick={leave}>
                Leave
              </Button>
            </>
          }
        >
          <p className="hj-sub">{saving === "saved" ? "Your code is saved. " : "Your code is being saved: wait a moment if you can. "}If you are in the call on this page, you leave it too. You can come back until the interviewer ends the interview.</p>
        </Ask>
      ) : null}
    </Frame>
  );
}

/** Where the code stands. Seen at once; said aloud only when it goes wrong and when it is right again. */
function Said({ saving }: { readonly saving: Saving }) {
  const wrong = saving === "waiting" || saving === "refused";
  const was = useRef(false);
  const back = was.current && saving === "saved";
  useEffect(() => {
    was.current = wrong || (was.current && saving !== "saved");
  }, [wrong, saving]);
  return (
    <span className={cx("hr-saving", wrong && "hr-bad")}>
      <i aria-hidden="true" />
      <span aria-hidden="true">{SAYS[saving]}</span>
      <span className="hj-vh" role="status">
        {saving === "waiting" ? "Your code is not saved. We keep trying." : back ? "Your code is saved again." : ""}
      </span>
    </span>
  );
}
