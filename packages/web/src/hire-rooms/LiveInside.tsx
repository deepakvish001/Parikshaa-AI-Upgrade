import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useRoomLog } from "@parikshaa/brand/room-log";
import { Markdown } from "@parikshaa/brand/markdown";
import { DRAFTS } from "../hire/context.tsx";
import { Ask, Button } from "../hire/kit.tsx";
import { lazy } from "../lazy-chunk.ts";
import { roomError, type LiveRoomView, type RoomError, type RoomsClient } from "./client.ts";
import { CallLink } from "./CallLink.tsx";
import { Code, LanguageSelect } from "./RoomCode.tsx";
import { useCodeSaving, type Saving } from "./code-saving.ts";
import { Mark } from "./icons.tsx";
import type { RoomBar } from "./LiveRoom.tsx";
import { Chat, Output } from "./RoomLog.tsx";
import { Clock, clockWords, cx, Frame, Waiting } from "./room-kit.tsx";

const VideoCall = lazy(() => import("./VideoCall.tsx"), CallLink);

/**
 * Inside an interview with people (docs/HIRE-V2.md §10 B25; mock `live-you`, `final-you`): the problem, the candidate's
 * code saved as they type and run for both sides, the chat (RoomLog.tsx), and the people on video (VideoCall.tsx). The
 * notes and the scorecard are the panel's: they are not sent here and are not shown.
 */

const SAYS: Readonly<Record<Saving, string>> = { saved: "Saved", saving: "Saving…", waiting: "Not saved yet. Trying again", refused: "Not saved" };

const SEEN = `${DRAFTS}chat.`;
const seenOf = (id: string): number => {
  try {
    return Number(sessionStorage.getItem(SEEN + id)) || 0;
  } catch {
    return 0;
  }
};

/** A problem that begins with a heading gives the box its name. */
const titled = (problem: string): readonly [string | null, string] => {
  const [all, title] = /^\s*#{1,3}[ \t]+([^\n]{1,80})\n/.exec(problem) ?? [];
  return all === undefined ? [null, problem] : [title!.trim(), problem.slice(all.length)];
};

/** The room while it is open. */
export default function LiveInside({ id, rooms, bar, room, now, leave }: { readonly id: string; readonly rooms: RoomsClient; readonly bar: RoomBar; readonly room: LiveRoomView; readonly now: number; readonly leave: () => void }) {
  const { written, write, saving } = useCodeSaving(rooms, id, { code: room.code, language: room.language });
  const [title, text] = titled(room.problem);
  const [ending, setEnding] = useState(false);
  const read = useCallback((after: number) => rooms.log(id, after), [rooms, id]);
  const { entries, runs, lost, put } = useRoomLog(read, true);
  const [running, setRunning] = useState(false);
  const [failed, setFailed] = useState<RoomError | null>(null);
  const [input, setInput] = useState("");
  const [chat, setChat] = useState(false);
  const [words, setWords] = useState("");
  const chatButton = useRef<HTMLButtonElement>(null);
  // How far they have seen the chat, kept in this tab: what was written before they came in is new, once.
  const [seen, setSeen] = useState(() => seenOf(id));
  const latest = entries.at(-1)?.seq ?? 0;
  useEffect(() => {
    if (!chat) return;
    setSeen(latest);
    try {
      sessionStorage.setItem(SEEN + id, String(latest));
    } catch {
      // Storage refused: it lasts as long as the page.
    }
  }, [chat, id, latest]);
  const unread = chat ? [] : entries.filter((e) => e.text !== null && !e.mine && e.seq > seen);

  async function run() {
    setRunning(true);
    setFailed(null);
    try {
      put(await rooms.run(id, { ...written, input }));
    } catch (caught) {
      setFailed(roomError(caught));
    }
    setRunning(false);
  }
  const starts = Date.parse(room.scheduledAt);
  const left = starts + room.minutes * 60_000 - now;
  return (
    <Frame
      {...bar}
      onLeave={() => setEnding(true)}
      layout="live"
      chat={chat}
      right={
        runs === false ? undefined : (
          <Button look="primary" icon="play" busy={running} onClick={() => void run()}>
            {running ? "Running" : "Run"}
          </Button>
        )
      }
      foot={
        <div className="hr-foot">
          <button ref={chatButton} type="button" className="hr-tool" aria-pressed={chat} onClick={() => setChat(!chat)}>
            <Mark name="messages-square" />
            Chat{" "}
            {unread.length === 0 ? null : (
              <b>
                {unread.length} <span className="hj-vh">new</span>
              </b>
            )}
          </button>
          <span className="hj-vh" role="status">
            {unread.length === 0 ? "" : `New message from ${unread.at(-1)!.name}`}
          </span>
          <span className="hr-rule" aria-hidden="true" />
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
          <h2>{title ?? "The problem"}</h2>
        </div>
        <div className="hr-scroll" tabIndex={0} role="group" aria-label="The problem, in full">
          {room.problem.trim() === "" ? <p className="hr-problem">Your interviewer will put the problem here.</p> : <Markdown source={text} className="hr-problem" userText />}
        </div>
      </section>
      <div className="hr-work">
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
              <span className="hj-mut hj-grow">{lost ? "What the panel runs and writes is not coming through. We keep trying." : "The panel sees your code as you type, and what it prints."}</span>
            )}
          </div>
        </section>
        <Output last={entries.filter((e) => e.run !== null).at(-1) ?? null} runs={runs} busy={running} failed={failed} input={input} sql={written.language === "sql"} onInput={setInput} />
      </div>
      <div className="hr-people">
        <Suspense fallback={<Waiting label="Opening the call…" />}>
          <VideoCall applicationId={id} meetingUrl={room.meetingUrl} interviewer={room.interviewer} />
        </Suspense>
      </div>
      {chat ? (
        <Chat
          entries={entries}
          words={words}
          onWords={setWords}
          send={(text) => rooms.say(id, text).then(put)}
          onClose={() => {
            setChat(false);
            chatButton.current?.focus();
          }}
        />
      ) : null}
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
