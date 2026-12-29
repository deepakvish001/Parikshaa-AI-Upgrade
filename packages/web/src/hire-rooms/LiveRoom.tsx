import { useEffect, useRef, useState } from "react";
import { CalendarClock, CircleCheck, CircleX, CodeXml, PhoneOff } from "lucide-react";
import { Dialog } from "@parikshaa/brand/ui";
import { Markdown } from "@parikshaa/brand/markdown";
import { roomError, type LiveRoomView, type RoomApplication, type RoomError } from "./client.ts";
import { Code, LanguageSelect } from "./Code.tsx";
import { useCodeSaving, type Saving } from "./code-saving.ts";
import { EARLY_MS } from "./InterviewTime.tsx";
import { about, applicationHref, Card, Clock, clockWords, cx, Frame, Loading, stepOf, To, Trouble, useLoaded, useNow, whenInIndia, type RoomProps } from "./parts.tsx";
import { VideoCall } from "./VideoCall.tsx";

/**
 * The interview with people, or the final check (docs/HIRE-V2.md §10 B25, M2, M5; mock `live-you`, `final-you`): the
 * problem, the candidate's code saved as they type, and the people on video ({@link VideoCall}). The notes and the
 * scorecard are the panel's: they are not sent here and are not shown.
 */

/** The interviewer may change the problem, or end the interview: the room is read again this often. */
const READ_MS = 15_000;

export default function LiveRoom(props: RoomProps) {
  const { client, applicationId: id, nav } = props;
  const { it, again, put } = useLoaded(async () => {
    const [application, mine] = await Promise.all([client.application(id), client.interview(id)]);
    return { application, mine };
  }, id);
  const now = useNow(client);
  const data = it.state === "ready" ? it.data : null;
  const starts = data === null || data.mine.scheduledAt === null ? null : Date.parse(data.mine.scheduledAt);
  const early = starts !== null && starts - now > EARLY_MS;

  // Moved while they wait at the door: the new time is shown.
  useEffect(() => {
    if (!early || data === null) return;
    const timer = setInterval(() => void client.interview(id).then((mine) => put({ application: data.application, mine }), () => undefined), 60_000);
    return () => clearInterval(timer);
  }, [client, id, early, data, put]);

  if (it.state !== "ready" || starts === null)
    return (
      <Frame nav={nav} back={applicationHref(id, "interview")} title="Interview" sub="" main="dn1">
        {it.state === "loading" ? (
          <Loading label="Opening the room…" />
        ) : it.state === "error" ? (
          <Trouble error={it.error} retry={again} nav={nav} applicationId={id} />
        ) : (
          <Card icon={CalendarClock} tone={3} title="Your interview has no time yet">
            <To nav={nav} href={applicationHref(id, "interview")} className="btn pri">
              See your interview
            </To>
          </Card>
        )}
      </Frame>
    );
  const { application } = it.data;
  const title = stepOf(application, "interview", "final_check")?.kind === "final_check" ? "Final check" : "Live interview";
  if (early)
    return (
      <Frame nav={nav} title={title} sub={about(application)} back={applicationHref(id, "interview")} main="dn1">
        <Card icon={CalendarClock} title={whenInIndia(starts)}>
          <p className="sub">
            India time. The room opens 15 minutes before{starts - now < 86_400_000 ? <>, in {clockWords(starts - now - EARLY_MS)}</> : null}. Leave this page open and you are let in.
          </p>
          <To nav={nav} href={applicationHref(id, "interview")} className="btn">
            See your time
          </To>
        </Card>
      </Frame>
    );
  return <Room {...props} application={application} title={title} now={now} />;
}

function Room({ client, applicationId: id, nav, application, title, now }: RoomProps & { readonly application: RoomApplication; readonly title: string; readonly now: number }) {
  const { it, again, put } = useLoaded(() => client.room(id), id);
  const [gone, setGone] = useState(false);
  const open = it.state === "ready" && it.data.status === "scheduled" && !gone;

  useEffect(() => {
    if (!open) return;
    const read = () =>
      void client.room(id).then(put, (caught: unknown) => {
        // Scored, or called off: it is no longer theirs to open.
        if (roomError(caught).kind === "refused") setGone(true);
      });
    const timer = setInterval(read, READ_MS);
    return () => clearInterval(timer);
  }, [client, id, open, put]);

  const frame = { nav, title, sub: about(application) };
  if (it.state !== "ready")
    return (
      <Frame {...frame} back={applicationHref(id, "interview")} main="dn1">
        {it.state === "loading" ? <Loading label="Opening the room…" /> : <Trouble error={it.error} retry={again} nav={nav} applicationId={id} />}
      </Frame>
    );
  if (!open) {
    const off = it.data.status === "cancelled";
    return (
      <Frame {...frame} back={applicationHref(id)} main="dn1">
        <Card icon={off ? CircleX : CircleCheck} tone={off ? 3 : 8} title={off ? "This interview was called off" : "This interview is over"}>
          <p className="sub" role="status">
            {off ? "Your application page says what comes next." : `Thank you. ${application.company.name} will write to you about what comes next.`}
          </p>
          <To nav={nav} href={applicationHref(id)} className="btn pri">
            Track your application
          </To>
        </Card>
      </Frame>
    );
  }
  return <Inside {...frame} client={client} applicationId={id} room={it.data} now={now} />;
}

const SAYS: Readonly<Record<Saving, string>> = { saved: "Saved", saving: "Saving…", waiting: "Not saved yet. Trying again", refused: "Not saved" };

function Inside({ client, applicationId: id, nav, title, sub, room, now }: Pick<RoomProps, "client" | "applicationId" | "nav"> & { readonly title: string; readonly sub: string; readonly room: LiveRoomView; readonly now: number }) {
  const { written, write, saving, error } = useCodeSaving(client, id, { code: room.code, language: room.language });
  const [ending, setEnding] = useState(false);
  const starts = Date.parse(room.scheduledAt);
  const left = starts + room.minutes * 60_000 - now;
  const leave = () => nav.go(applicationHref(id));
  return (
    <Frame
      nav={nav}
      back={applicationHref(id)}
      onLeave={() => setEnding(true)}
      title={title}
      sub={sub}
      main="lvm"
      foot={
        <footer className="lvf">
          {starts > now ? (
            <span className="tmr num" role="timer">
              Begins in {clockWords(starts - now)}
            </span>
          ) : left > 0 ? (
            <Clock left={left} />
          ) : (
            <span className="mut">The planned time is over. Go on for as long as you are asked to.</span>
          )}
          <span className="sp" aria-hidden="true" />
          <button type="button" className="end" onClick={() => setEnding(true)}>
            <PhoneOff className="i" aria-hidden="true" />
            Leave
          </button>
        </footer>
      }
    >
      <section className="box fill" aria-label="The problem">
        <div className="bh">
          <h2>The problem</h2>
        </div>
        <div className="scr" tabIndex={0} role="group" aria-label="The problem, in full">
          {room.problem.trim() === "" ? <p className="stm">Your interviewer will put the problem here.</p> : <Markdown source={room.problem} className="stm" userText />}
        </div>
      </section>
      <section className="box fill" aria-label="Shared code">
        <div className="bh">
          <h2>
            <CodeXml className="i" aria-hidden="true" />
            Shared code
          </h2>
          <LanguageSelect value={written.language} onChange={(language) => write({ language })} />
          <span className="grow" />
          <Said saving={saving} />
        </div>
        <Code value={written.code} language={written.language} label="Shared code" onChange={(code) => write({ code })} />
        <div className="sh-f">
          <span className="mut sm grow">The panel sees your code as you type. It is not run here: talk them through it.</span>
        </div>
        {error === null || saving !== "refused" ? null : <Lost error={error} nav={nav} />}
      </section>
      <div className="lvsd">
        <VideoCall applicationId={id} meetingUrl={room.meetingUrl} interviewer={room.interviewer} />
      </div>
      {ending ? (
        <Dialog label="Leave the room?" onClose={() => setEnding(false)}>
          <div className="bh">
            <h2>Leave the room?</h2>
          </div>
          <div className="bb">
            <p className="sub">{saving === "saved" ? "Your code is saved. " : "Your code is being saved: wait a moment if you can. "}You can come back until the interviewer ends the interview. The video call is a tab of its own.</p>
          </div>
          <div className="sh-f">
            <span className="grow" />
            <button type="button" className="btn pri" onClick={() => setEnding(false)}>
              Stay
            </button>
            <button type="button" className="btn dng" onClick={leave}>
              Leave
            </button>
          </div>
        </Dialog>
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
    <span className={cx("who1", wrong && "no")}>
      <i aria-hidden="true" />
      <span aria-hidden="true">{SAYS[saving]}</span>
      <span className="vh" role="status">
        {wrong ? "Your code is not saved. We keep trying." : back ? "Your code is saved again." : ""}
      </span>
    </span>
  );
}

function Lost({ error, nav }: { readonly error: RoomError; readonly nav: RoomProps["nav"] }) {
  return (
    <div className="sh-f err" role="alert">
      <span className="grow">{error.kind === "signed_out" ? "You have been signed out. Your code is kept in this tab: sign in and it is saved." : "Your code could not be saved: the interview is not open any more. Copy it if you need it."}</span>
      {error.kind === "signed_out" ? (
        <button type="button" className="btn s" onClick={() => nav.signIn()}>
          Sign in
        </button>
      ) : null}
    </div>
  );
}
