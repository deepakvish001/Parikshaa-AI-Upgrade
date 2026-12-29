import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { PanelProps } from "./applicant-tabs.ts";
import { Area, Box, Btn, dayTime, None, Note, useAct, useHire, wordsOf } from "./hire-kit.tsx";

/** What was written to the candidate, and what they asked (another time, something before joining). */
const TALK = ["message", "candidate_message", "interview_asked", "joining_question"];
export default function ApplicantMessages({ a, job }: PanelProps) {
  const { api, can } = useHire();
  const [text, setText] = useState("");
  const settings = useQuery({ queryKey: ["hire", "settings"], queryFn: () => api.settings(), enabled: job.contactEmail === null });
  const replies = job.contactEmail ?? settings.data?.company.replyTo;
  const send = useAct(() => api.message(a.id, text.trim()), { quiet: true, said: "Sent. It is on their page, and a mail tells them.", then: () => setText("") });
  // Opened by someone who may decide: read, for the whole team. One that comes meanwhile is not.
  const last = a.timeline.filter((e) => e.kind === "candidate_message").at(-1)?.id;
  const { mutate: read } = useAct((id: string) => api.messagesRead(a.id, id), { quiet: true });
  const unread = a.unread && can("hire:decide");
  useEffect(() => {
    if (unread && last !== undefined) read(last);
  }, [unread, last, read]);
  const first = a.name.split(" ")[0]!;
  const said = a.timeline.filter((e) => TALK.includes(e.kind));
  if (!can("hire:decide"))
    return (
      <Box title="Messages">
        <None>Messages are for those who decide on this application.</None>
      </Box>
    );
  return (
    <Box title="Messages" sub={replies === null ? "There is no address for replies. Add one in the job, or in Settings." : replies === undefined ? undefined : `Replies to the mail go to ${replies}`}>
      {said.length === 0 ? (
        <None>Nothing written yet. What you write here is on {first}'s page, and a mail tells them.</None>
      ) : (
        <ul className="hr-talk">
          {said.map((e) => (
            <li key={e.id} className={e.by === "candidate" ? undefined : "hr-ours"}>
              <p>{e.text ?? (e.kind === "interview_asked" ? "Asked for another time." : "No words were kept.")}</p>
              <span className="hr-mut">
                {e.by === "candidate" ? first : e.by}, {dayTime(e.at)}
              </span>
            </li>
          ))}
        </ul>
      )}
      {a.status === "withdrawn" ? (
        <div className="hr-pad hr-line-top">
          <Note>{first} withdrew, so nothing more can be sent.</Note>
        </div>
      ) : (
        <form
          className="hr-pad hr-stack hr-line-top"
          onSubmit={(event) => {
            event.preventDefault();
            if (text.trim() !== "") send.mutate(undefined);
          }}
        >
          <Area label={`Write to ${first}`} rows={3} maxLength={2000} value={text} onText={setText} />
          {send.error === null ? null : <Note tone="bad">{wordsOf(send.error)}</Note>}
          <div>
            <Btn type="submit" kind="main" busy={send.isPending} disabled={text.trim() === ""}>
              Send
            </Btn>
          </div>
        </form>
      )}
    </Box>
  );
}
