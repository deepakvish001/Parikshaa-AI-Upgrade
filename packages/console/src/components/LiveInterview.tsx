import { lazy, Suspense, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Video } from "lucide-react";
import { LiveRoom } from "@parikshaa/brand/live-room";
import "@parikshaa/brand/live-room.css";
import type { ConsoleClient, Interview } from "../api.ts";

const InterviewLog = lazy(() => import("./InterviewLog.tsx"));

/**
 * The call of an applicant's interview (row 106), in a file of its own: the
 * room for those on its panel, and its outside link for other staff, who the
 * server does not let in. Under it, for the panel, what is run and said in the
 * room (InterviewLog.tsx), also once the interview is over.
 */
export default function LiveInterview({ client, interview }: { readonly client: ConsoleClient; readonly interview: Interview }) {
  const me = useQuery({ queryKey: ["me"], queryFn: () => client.me(), retry: false });
  const open = interview.status === "scheduled";
  if (me.isPending) return null;
  if ((interview.panel ?? []).some((p) => p.userId === me.data?.id)) {
    return (
      <>
        {open ? <Panel client={client} id={interview.id} /> : null}
        <Suspense>
          <InterviewLog client={client} id={interview.id} live={open} />
        </Suspense>
      </>
    );
  }
  if (!open) return null;
  return (
    <a className="button" href={interview.meetingUrl} target="_blank" rel="noreferrer">
      <Video aria-hidden="true" />
      Join the video call
    </a>
  );
}

function Panel({ client, id }: { readonly client: ConsoleClient; readonly id: string }) {
  const api = useMemo(() => client.interviewCall(id), [client, id]);
  return <LiveRoom api={api} side="panel" />;
}
