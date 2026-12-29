import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRoomLog } from "@parikshaa/brand/room-log";
import { Markdown } from "@parikshaa/brand/markdown";
import { DRAFTS } from "../hire/context.tsx";
import { Ask, Button } from "../hire/kit.tsx";
import { lazy } from "../lazy-chunk.ts";
import { roomError, type LiveRoomView, type RoomError, type RoomProblem, type RoomsClient } from "./client.ts";
import { CallLink } from "./CallLink.tsx";
import { Code, LanguageSelect } from "./RoomCode.tsx";
import { useCodeSaving, type Saving } from "./code-saving.ts";
import { Mark } from "./icons.tsx";
import type { RoomBar } from "./LiveRoom.tsx";
import { Clock, clockWords, cx, Frame, Waiting } from "./room-kit.tsx";

const Chat = lazy(() => import("./RoomLog.tsx").then((m) => ({ default: m.Chat })));
const Output = lazy(() => import("./RoomLog.tsx").then((m) => ({ default: m.Output })));
const VideoCall = lazy(() => import("./VideoCall.tsx"), CallLink);

/**
 * Inside an interview with people (docs/HIRE-V2.md §10 B25; mock `live-you`, `final-you`): the problem, the candidate's
 * code saved as they type and run for both sides, the chat (RoomLog.tsx), and the people on video (VideoCall.tsx). The
 * notes and the scorecard are the panel's: they are not sent here and are not shown.
 */

const SAYS: Readonly<Record<Saving, string>> = { saved: "Saved", saving: "Saving…", waiting: "Not saved yet. Trying again", refused: "Not saved" };

/** The panel may add a problem: they are asked for again this often. */
const PROBLEMS_MS = 5_000;
type Written = Pick<RoomProblem, "code" | "language">;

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
  // The first is the room's own; more may be added as it goes on.
  const [problems, setProblems] = useState<readonly RoomProblem[]>([{ n: 1, problem: room.problem, language: room.language, code: room.code, tests: 0 }]);
  const [n, setN] = useState(1);
  useEffect(() => {
    let here = true;
    const look = () => void rooms.problems(id).then((all) => here && setProblems(all.problems), () => undefined);
    look();
    const timer = setInterval(look, PROBLEMS_MS);
    return () => {
      here = false;
      clearInterval(timer);
    };
  }, [rooms, id]);
  const at = problems.find((p) => p.n === n) ?? problems[0]!;
  // What is written to each, as this page has it: newer than the server's while it is being saved.
  const [written, setWritten] = useState<ReadonlyMap<number, Written>>(new Map());
  const mine = written.get(at.n) ?? at;
  // Come back to: what the server is known to have. What it has not is in the tab, and is sent again from there.
  const [saved, setSaved] = useState<ReadonlyMap<number, Written>>(new Map());
  const [saving, setSaving] = useState<Saving>("saved");
  const onWritten = useCallback((of: number, what: Written, how: Saving) => {
    setWritten((was) => (was.get(of)?.code === what.code && was.get(of)?.language === what.language ? was : new Map([...was, [of, what]])));
    setSaving(how);
    if (how === "saved") setSaved((was) => new Map([...was, [of, what]]));
  }, []);
  const words1 = at.n === 1 ? room.problem : at.problem;
  const [title, text] = titled(words1);
  const [ending, setEnding] = useState(false);
  const read = useCallback((after: number) => rooms.log(id, after), [rooms, id]);
  const { entries, runs, lost, put } = useRoomLog(read, true);
  const [running, setRunning] = useState(false);
  const [failed, setFailed] = useState<RoomError | null>(null);
  const [inputs, setInputs] = useState<ReadonlyMap<number, string>>(new Map());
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
      put(await rooms.run(id, { code: mine.code, language: mine.language, input: inputs.get(at.n) ?? "", problem: at.n }));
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
      middle={
        problems.length < 2 ? null : (
          <div className="hr-which" role="group" aria-label="Problems">
            {problems.map((p) => (
              <button key={p.n} type="button" aria-pressed={p.n === at.n} aria-label={`Problem ${p.n}`} onClick={() => (setN(p.n), setFailed(null))}>
                Q{p.n}
              </button>
            ))}
          </div>
        )
      }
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
          {words1.trim() === "" ? <p className="hr-problem">Your interviewer will put the problem here.</p> : <Markdown source={text} className="hr-problem" userText />}
        </div>
      </section>
      <div className="hr-work">
        <CodeBox key={at.n} rooms={rooms} id={id} n={at.n} from={saved.get(at.n) ?? at} lost={lost} onWritten={onWritten} />
        <Suspense fallback={<Waiting label="Opening…" />}>
          <Output key={`o${at.n}`} last={entries.filter((e) => e.run !== null && (e.run.problem ?? 1) === at.n).at(-1) ?? null} runs={runs} busy={running} failed={failed} input={inputs.get(at.n) ?? ""} sql={mine.language === "sql"} tests={at.tests} onInput={(input) => setInputs(new Map([...inputs, [at.n, input]]))} />
        </Suspense>
      </div>
      <div className="hr-people">
        <Suspense fallback={<Waiting label="Opening the call…" />}>
          <VideoCall applicationId={id} meetingUrl={room.meetingUrl} interviewer={room.interviewer} />
        </Suspense>
      </div>
      {chat ? (
        <Suspense fallback={<Waiting label="Opening the chat…" />}>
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
        </Suspense>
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

/** The code of one problem, saved as it is typed. */
function CodeBox({ rooms, id, n, from, lost, onWritten }: { readonly rooms: RoomsClient; readonly id: string; readonly n: number; readonly from: Written; readonly lost: boolean; readonly onWritten: (n: number, written: Written, saving: Saving) => void }) {
  const client = useMemo(() => (n === 1 ? rooms : { saveCode: (_: string, code: string, language: string) => rooms.saveProblem(id, n, code, language) }), [rooms, id, n]);
  const { written, write, saving } = useCodeSaving(client, n === 1 ? id : `${id}.${n}`, from);
  useEffect(() => onWritten(n, written, saving), [n, written, saving, onWritten]);
  return (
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
