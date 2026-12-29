import { Suspense, useEffect, useState } from "react";
import type { MyApplication } from "../hire/client.ts";
import { ButtonLink } from "../hire/kit.tsx";
import type { RoomProps } from "../hire/rooms.ts";
import { hrefs } from "../hire/routes.ts";
import { moment } from "../hire/words.ts";
import { lazy } from "../lazy-chunk.ts";
import { roomError, useRooms, type RoomsClient } from "./client.ts";
import { EARLY_MS } from "./InterviewTime.tsx";
import { about, Card, clockWords, Frame, stepOf, Trouble, useLoaded, useNow, Waiting } from "./room-kit.tsx";

const LiveInside = lazy(() => import("./LiveInside.tsx"));

/**
 * The interview with people, or the final check (docs/HIRE-V2.md §10 B25, M2, M5): its door until it is time, and what
 * stands in its place once it is over or called off. The room itself is LiveInside.tsx.
 */

/** The interviewer may change the problem, or end the interview: the room is read again this often. */
const READ_MS = 15_000;

export interface RoomBar {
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

  const bar: RoomBar = { back: hrefs.application(id), title: stepOf(application, "interview", "final_check")?.kind === "final_check" ? "Final check" : "Live interview", sub: about(application) };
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

function Room({ application, rooms, bar, now, refresh, leave }: { readonly application: MyApplication; readonly rooms: RoomsClient; readonly bar: RoomBar; readonly now: number; readonly refresh: () => Promise<void>; readonly leave: () => void }) {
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
  return (
    <Suspense
      fallback={
        <Frame {...bar}>
          <Waiting label="Opening the room…" />
        </Frame>
      }
    >
      <LiveInside id={id} rooms={rooms} bar={bar} room={it.data} now={now} leave={leave} />
    </Suspense>
  );
}
