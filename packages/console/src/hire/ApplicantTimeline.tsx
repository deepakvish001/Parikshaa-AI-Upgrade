import { useState } from "react";
import type { PanelProps } from "./applicant-tabs.ts";
import { Area, Box, Btn, dayTime, Note, useAct, useHire, wordsOf } from "./hire-kit.tsx";
import { eventWords } from "./hire-words.ts";

/** Everything that happened, newest first, and the team's own notes among it. */
export default function ApplicantTimeline({ a, job }: PanelProps) {
  const title = (id: string | null) => job.rounds.find((r) => r.id === id)?.title;
  const who = (by: string) => (by === "candidate" ? a.name : by === "system" ? "Parikshaa" : by);
  return (
    <Box title="Timeline">
      <ol className="hr-story">
        {[...a.timeline].reverse().map((e, i) => {
          const [words, Icon] = eventWords(e.kind, title(e.roundId));
          return (
            <li key={e.id} className={i === 0 && a.status === "active" ? "hr-now" : undefined}>
              <span className="hr-dot" aria-hidden="true">
                <Icon />
              </span>
              <div className="hr-grow">
                <b>{words}</b>
                <p>
                  {who(e.by)}, <time dateTime={e.at}>{dayTime(e.at)}</time>
                  {e.candidateVisible ? "" : ". Only your team sees this"}
                </p>
                {e.text === null ? null : <p className="hr-words">{e.text}</p>}
              </div>
            </li>
          );
        })}
      </ol>
      <AddNote a={a} />
    </Box>
  );
}

function AddNote({ a }: Pick<PanelProps, "a">) {
  const { api, can } = useHire();
  const [text, setText] = useState("");
  const add = useAct(() => api.note(a.id, text.trim()), { quiet: true, said: "Note added.", then: () => setText("") });
  if (!can("hire:decide")) return null;
  return (
    <form
      className="hr-pad hr-stack hr-line-top"
      onSubmit={(event) => {
        event.preventDefault();
        if (text.trim() !== "") add.mutate(undefined);
      }}
    >
      <Area label="Note for your team" rows={2} maxLength={2000} value={text} onText={setText} hint="The candidate never sees it." />
      {add.error === null ? null : <Note tone="bad">{wordsOf(add.error)}</Note>}
      <div>
        <Btn type="submit" busy={add.isPending} disabled={text.trim() === ""}>
          Add the note
        </Btn>
      </div>
    </form>
  );
}
