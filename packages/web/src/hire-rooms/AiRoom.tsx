import { Suspense, useCallback, useEffect, useMemo, useRef, useState, type ClipboardEvent, type DragEvent, type FormEvent } from "react";
import type { Drawing } from "@parikshaa/brand/drawing";
import type { MyApplication } from "../hire/client.ts";
import { Ask, Button, ButtonLink } from "../hire/kit.tsx";
import type { RoomProps } from "../hire/rooms.ts";
import { hrefs } from "../hire/routes.ts";
import { moment, plural, time } from "../hire/words.ts";
import { lazy } from "../lazy-chunk.ts";
import { forgetDraft, useAnswerDraft } from "./answer-draft.ts";
import { roomError, useRooms, type AiRoomView, type RoomError, type RoomsClient } from "./client.ts";
import { Code, LanguageSelect } from "./RoomCode.tsx";
import { Mark } from "./icons.tsx";
import { about, Card, Clock, Failed, Frame, Points, Rule, sentence, stepOf, Trouble, useLoaded, useNow, useOnline, Waiting } from "./room-kit.tsx";

const DrawingPad = lazy(() => import("./DrawingPad.tsx"));
const Picture = lazy(() => import("@parikshaa/brand/drawing"));

/**
 * The AI interview (docs/HIRE-V2.md §10 P8, B25, B26, B38; mock `ai-room`): what it is before it begins, then the
 * conversation beside a box for code, against the server's clock. Pastes and time out of view are counted with each
 * answer, and the candidate is told so before and during. No score is ever here, nor any sign of one.
 */

const MAX_TEXT = 8_000;
const MAX_CODE = 40_000;
/** What is written is sent by itself this long before the end, when the server would no longer take it. */
const LAST_CALL_MS = 6_000;

export default function AiRoom({ application, client, refresh, leave }: RoomProps) {
  const rooms = useRooms(client);
  const { id } = application;
  const { it, again, put } = useLoaded(() => rooms.ai(id), id);
  const frame = { back: hrefs.application(id), title: "AI interview", sub: about(application) };
  if (it.state !== "ready")
    return <Frame {...frame}>{it.state === "loading" ? <Waiting label="Opening your interview…" /> : <Trouble error={it.error} retry={again} applicationId={id} />}</Frame>;
  const room = it.data;
  const show = (next: AiRoomView) => {
    put(next);
    // The application's page says "in progress", then "with the team".
    if (next.status !== room.status) void refresh();
  };
  const inside = { application, rooms, room, frame };
  if (room.status === "invited") return <Before {...inside} onRoom={show} />;
  if (room.status === "in_progress") return <Talk {...inside} onRoom={show} leave={leave} />;
  return <After {...inside} />;
}

/** The questions with an answer, as the server counts them. */
const answered = (room: AiRoomView): number => room.turns.filter((t, i) => t.kind === "question" && room.turns[i + 1]?.kind === "answer").length;

interface Inside {
  readonly application: MyApplication;
  readonly rooms: RoomsClient;
  readonly room: AiRoomView;
  readonly frame: { readonly back: string; readonly title: string; readonly sub: string };
}

function Before({ application, rooms, room, frame, onRoom }: Inside & { readonly onRoom: (room: AiRoomView) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<RoomError | null>(null);
  const start = async () => {
    setBusy(true);
    setError(null);
    try {
      onRoom(await rooms.startAi(application.id));
    } catch (caught) {
      const failed = roomError(caught);
      // It may have begun all the same, with the first question not asked yet: then the room is where to be.
      const now = failed.kind === "signed_out" ? null : await rooms.ai(application.id).catch(() => null);
      if (now !== null && now.status !== "invited") return onRoom(now);
      setError(failed);
      setBusy(false);
    }
  };
  return (
    <Frame {...frame}>
      <Card icon="messages-square" tone={1} title="Before you begin">
        <Points
          items={[
            ["clock", `${plural(room.questions, "question")}, each with one follow-up, in at most ${plural(room.minutes, "minute")}. The clock starts when you press Start and does not stop.`],
            ["sparkles", "The interviewer is an AI, and you write to each other. It knows the job and your resume, but not your name or contact details."],
            ["panel-top", "Beside the conversation there is a canvas for code or a drawing. The AI is told that there is a drawing and cannot see it; the people who read your interview can."],
            ["user-round-check", `A person at ${application.company.name} reads all of it and decides. The AI decides nothing.`],
            ["circle-check", "You can finish before the time is over. Questions you do not reach are marked as not reached, never as wrong."],
            ["rotate-ccw", "If the page closes or your internet drops, open it again and go on where you were. The clock keeps running."],
          ]}
        />
        <Rule step={stepOf(application, "ai_interview")} says />
        <div className="hj-note" role="note" aria-label="What is counted">
          <p>
            <b>What is counted.</b> With each answer, this page sends how many times you pasted, how many characters that was, and how long the page was out of view. The team can see it. It rejects nobody by itself.
          </p>
        </div>
        {error === null ? null : <Said error={error} />}
        <div className="hj-row hj-wrap">
          <Button look="go" size="l" icon="play" busy={busy} onClick={() => void start()}>
            {busy ? "Starting…" : "Start the interview"}
          </Button>
          {application.aiInterview === null ? null : <span className="hj-mut">Begin by {moment(application.aiInterview.closesAt)}</span>}
        </div>
      </Card>
    </Frame>
  );
}

/** Why the last thing pressed did not go through. What was written is kept whatever it was. */
function Said({ error }: { readonly error: RoomError }) {
  if (error.kind === "refused" && !error.is("spend_cap_reached")) return <Failed error={error} />;
  return (
    <p className="hj-error" role="alert">
      {error.kind === "offline" ? "Not sent: you are not connected. What you wrote is kept here. Try again once you are back." : "The interviewer cannot reply just now. That is on our side, not yours. Try again in a moment."}
    </p>
  );
}

function Talk({ application, rooms: client, room, frame, onRoom, leave }: Inside & { readonly onRoom: (room: AiRoomView) => void; readonly leave: () => void }) {
  const { id } = application;
  const now = useNow(client);
  const online = useOnline();
  const { draft, put, pasted, signals } = useAnswerDraft(id, room.turns.length);
  const [sending, setSending] = useState<{ readonly text: string; readonly code: string; readonly drawing: Drawing | null } | null>(null);
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState<RoomError | null>(null);
  const [canvas, setCanvas] = useState<"code" | "drawing">(draft.drawing !== null && draft.code === "" ? "drawing" : "code");
  const [leaving, setLeaving] = useState(false);
  const [finishing, setFinishing] = useState<"asked" | "sent" | null>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const talk = useRef<HTMLDivElement>(null);
  const step = useMemo(() => stepOf(application, "ai_interview"), [application]);

  const left = room.endsAt === null ? null : Date.parse(room.endsAt) - now;
  const theirTurn = room.turns.at(-1)?.speaker !== "interviewer";
  const busy = sending !== null || asking;
  const empty = draft.text.trim() === "" && draft.code.trim() === "" && draft.drawing === null;
  const tooLong = draft.text.length > MAX_TEXT || draft.code.length > MAX_CODE;

  // The newest words in view.
  useEffect(() => {
    const el = talk.current;
    if (el !== null) el.scrollTop = el.scrollHeight;
  }, [room.turns.length, sending]);

  /** The room as the server has it: after a call that failed, it may have gone further than this page knows. */
  const show = useRef(onRoom);
  show.current = onRoom;
  const refresh = useCallback(async () => {
    try {
      show.current(await client.ai(id));
      return true;
    } catch (caught) {
      setError(roomError(caught));
      return false;
    }
  }, [client, id]);

  /** The last answer's fate is not known: the connection went before the reply came. */
  const unsure = useRef(false);

  const send = async () => {
    if (busy || theirTurn || empty || tooLong) return;
    const code = draft.code.trim() === "" ? null : draft.code;
    setError(null);
    setSending({ text: draft.text.trim(), code: code ?? "", drawing: draft.drawing });
    try {
      if (unsure.current) {
        // Had it arrived, the same words would answer the next question too.
        const there = await client.ai(id);
        unsure.current = false;
        if (there.turns.length !== room.turns.length || there.status !== "in_progress") {
          onRoom(there);
          return setSending(null);
        }
      }
      onRoom(await client.answerAi(id, { text: draft.text, code, language: code === null ? null : draft.language, drawing: draft.drawing, signals: signals() }));
    } catch (caught) {
      const failed = roomError(caught);
      setError(failed);
      if (failed.kind === "offline") unsure.current = true;
      // Kept, but the next question did not come? Then the draft belongs to it no more, and the room says so.
      if (failed.kind !== "offline" && failed.kind !== "signed_out") await client.ai(id).then(onRoom, () => undefined);
    }
    setSending(null);
    box.current?.focus({ preventScroll: true });
  };
  const ask = async () => {
    setAsking(true);
    setError(null);
    try {
      onRoom(await client.startAi(id));
    } catch (caught) {
      setError(roomError(caught));
    }
    setAsking(false);
    box.current?.focus({ preventScroll: true });
  };

  const finish = async () => {
    setFinishing("sent");
    setError(null);
    try {
      return onRoom(await client.finishAi(id));
    } catch (caught) {
      const failed = roomError(caught);
      setError(failed);
      // It may have ended all the same, or something came in between: see where it stands.
      if (failed.kind !== "signed_out") await client.ai(id).then(onRoom, () => undefined);
    }
    setFinishing(null);
  };

  // Near the end, what is written goes by itself; at the end, the server closes the interview and this page hears of it.
  const over = left !== null && left <= 0;
  const lastCall = left !== null && left <= LAST_CALL_MS && !over;
  const sendRef = useRef(send);
  sendRef.current = send;
  useEffect(() => {
    if (lastCall) void sendRef.current();
  }, [lastCall]);
  useEffect(() => {
    if (!over || busy) return;
    void refresh();
    const timer = setInterval(() => void refresh(), 4_000);
    return () => clearInterval(timer);
  }, [over, busy, refresh]);

  // Back on the network: an answer whose reply was lost may have arrived.
  const was = useRef(online);
  useEffect(() => {
    if (online && !was.current) void refresh().then((there) => there && setError(null));
    was.current = online;
  }, [online, refresh]);

  const onPaste = (event: ClipboardEvent) => pasted(event.clipboardData.getData("text"));
  const onDrop = (event: DragEvent) => pasted(event.dataTransfer.getData("text"));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    void send();
  };

  return (
    <Frame
      {...frame}
      onLeave={() => setLeaving(true)}
      middle={left === null ? null : <Clock left={left} />}
      right={
        <>
          <span className="hr-told">
            <Mark name="clipboard-paste" />
            <Mark name="eye" />
            <span>Pastes and time away are counted</span>
          </span>
          <Button look="go" busy={busy} onClick={() => setFinishing("asked")}>
            Finish
          </Button>
        </>
      }
      layout="talk"
    >
      <section className="hj-box hr-fill" aria-label="Your code" onPasteCapture={onPaste} onDropCapture={onDrop}>
        <div className="hj-bh">
          <h2>
            <Mark name="panel-top" />
            Your canvas
          </h2>
          <span className="hj-grow" />
          {canvas === "code" ? <LanguageSelect value={draft.language} onChange={(language) => put({ language })} /> : null}
          <div className="hr-which" role="group" aria-label="Canvas">
            {(["code", "drawing"] as const).map((side) => (
              <button key={side} type="button" aria-pressed={canvas === side} onClick={() => setCanvas(side)}>
                {side === "code" ? "Code" : "Drawing"}
              </button>
            ))}
          </div>
        </div>
        {canvas === "code" ? (
          <Code value={draft.code} language={draft.language} label="Your code" disabled={busy} onChange={(code) => put({ code })} />
        ) : (
          <Suspense fallback={<Waiting label="Opening the drawing…" />}>
            <DrawingPad key={room.turns.length} drawing={draft.drawing} disabled={busy} onDrawing={(drawing) => put({ drawing })} />
          </Suspense>
        )}
        <div className="hj-foot">
          <span className="hj-mut hj-grow">{canvas === "code" ? "What is here goes with your answer when you press Send. Leave it empty if you need no code." : "Your drawing goes with your answer when you press Send. The AI is told that there is one and cannot see it; the people who read your interview can."}{canvas === "code" && draft.drawing !== null ? " Your drawing goes with it." : ""}</span>
          <Rule step={step} />
        </div>
      </section>
      <section className="hj-box hr-fill" aria-label="Conversation with the AI interviewer" onPasteCapture={onPaste} onDropCapture={onDrop}>
        <div className="hr-ai">
          <span className={busy ? "hr-orb hr-orb-on" : "hr-orb"} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          <div className="hj-grow">
            <h2>AI interviewer</h2>
            <p className="hj-mut">
              An AI, not a person. Question {Math.max(room.asked, 1)} of {room.questions}.
            </p>
          </div>
        </div>
        <div className="hr-scroll" ref={talk} role="log" aria-label="Conversation" tabIndex={0}>
          <ul className="hr-talk">
            <Turns room={room} />
            {sending === null ? null : <Mine text={sending.text} code={sending.code} drawing={sending.drawing} />}
            {busy ? (
              <li>
                <p className="hj-mut">Reading your answer…</p>
              </li>
            ) : null}
          </ul>
        </div>
        <form className="hr-answer" onSubmit={submit}>
          {error === null ? null : <Said error={error} />}
          {online ? null : (
            <p className="hj-mut" role="status">
              You are not connected. Keep writing: it stays in this tab. The clock is still running.
            </p>
          )}
          {theirTurn && !busy && !over ? (
            <div className="hj-row hj-wrap">
              <p className="hj-grow hj-sub">Your answer is saved, but the next question has not come.</p>
              <Button look="primary" onClick={() => void ask()}>
                Ask for it
              </Button>
            </div>
          ) : (
            <>
              <label>
                <span className="hj-vh">Your answer</span>
                <textarea
                  ref={box}
                  rows={3}
                  value={sending === null ? draft.text : ""}
                  readOnly={busy}
                  placeholder="Write your answer here"
                  aria-describedby="hr-answer-help"
                  aria-invalid={tooLong}
                  onChange={(event) => put({ text: event.target.value })}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter" || !(event.ctrlKey || event.metaKey)) return;
                    event.preventDefault();
                    void send();
                  }}
                />
              </label>
              <div className="hj-row">
                <p id="hr-answer-help" className={tooLong ? "hj-error hj-grow" : "hj-mut hj-grow"}>
                  {tooLong
                    ? `Too long: at most ${MAX_TEXT.toLocaleString("en-IN")} characters of words and ${MAX_CODE.toLocaleString("en-IN")} of code.`
                    : "If the time runs out, what you have written is sent as it is. "}
                  {tooLong ? null : <span className="hr-narrow">Pastes and time away are counted.</span>}
                </p>
                <Button type="submit" look="primary" busy={sending !== null} disabled={!busy && (empty || tooLong || over)}>
                  {sending === null ? "Send" : "Sending…"}
                </Button>
              </div>
            </>
          )}
        </form>
      </section>
      {finishing !== null ? (
        <Ask
          title="Finish the interview?"
          onClose={() => setFinishing((was) => (was === "sent" ? was : null))}
          foot={
            <>
              <Button busy={finishing === "sent"} onClick={() => setFinishing(null)}>
                Keep going
              </Button>
              <Button look="go" busy={finishing === "sent"} onClick={() => void finish()}>
                {finishing === "sent" ? "Finishing…" : "Finish"}
              </Button>
            </>
          }
        >
          <p className="hj-sub">
            {answered(room)} of {plural(room.questions, "question")} answered. {answered(room) < room.questions ? "The rest are marked as not reached, never as wrong. " : ""}You cannot come back after this.
          </p>
          {empty ? null : <p className="hj-sub">What you have written and not sent will not be sent. To send it, keep going and press Send first.</p>}
        </Ask>
      ) : null}
      {leaving ? (
        <Ask
          title="Leave the interview?"
          onClose={() => setLeaving(false)}
          foot={
            <>
              <Button look="primary" onClick={() => setLeaving(false)}>
                Stay
              </Button>
              <Button onClick={leave}>Leave</Button>
            </>
          }
        >
          <p className="hj-sub">{sentence(`The clock keeps running. You can come back from your application${room.endsAt === null ? "" : ` until the time is over, at ${time(room.endsAt)} India time`}`)}</p>
        </Ask>
      ) : null}
    </Frame>
  );
}

function Mine({ text, code, drawing }: { readonly text: string; readonly code: string | null; readonly drawing: Drawing | null }) {
  return (
    <li className="hr-me">
      <span className="hj-vh">You: </span>
      {text === "" ? null : <p>{text}</p>}
      {code === null || code === "" ? null : (
        <pre tabIndex={0} aria-label="The code you sent">
          <code>{code}</code>
        </pre>
      )}
      {drawing === null ? null : (
        <Suspense fallback={<p className="hj-mut">Your drawing</p>}>
          <Picture drawing={drawing} label="Your drawing" />
        </Suspense>
      )}
    </li>
  );
}

function Turns({ room }: { readonly room: AiRoomView }) {
  return room.turns.map((turn, i) =>
    turn.speaker === "candidate" ? (
      <Mine key={i} text={turn.body} code={turn.code} drawing={turn.drawing} />
    ) : (
      <li key={i}>
        <span className="hj-vh">Interviewer: </span>
        <p>{turn.body}</p>
      </li>
    ),
  );
}

function After({ application, room, frame }: Inside) {
  useEffect(() => forgetDraft(application.id), [application.id]);
  const off = room.status === "cancelled";
  const answers = room.turns.filter((t) => t.speaker === "candidate").length;
  const missed = room.questions - answered(room);
  return (
    <Frame {...frame}>
      <Card icon={off ? "circle-x" : "circle-check"} tone={off ? 3 : 8} title={off ? "This interview was called off" : "The interview is over"}>
        <p className="hj-sub" role="status">
          {off ? "Nothing is asked of you now. Your application page says what comes next." : `Thank you. A person at ${application.company.name} reads it next, and you will hear from them.`}
        </p>
        {off ? null : (
          <>
            <p className="hj-mut">
              {answers === 0 ? "No answer was sent." : `${plural(answers, "answer")} sent.`}
              {answers > 0 && missed > 0 ? ` ${missed} of ${plural(room.questions, "question")} not reached: marked so, never as wrong.` : ""}
            </p>
            {room.turns.length === 0 ? null : (
              <details>
                <summary>Read the conversation</summary>
                <ul className="hr-talk">
                  <Turns room={room} />
                </ul>
              </details>
            )}
          </>
        )}
        <ButtonLink to={frame.back} look="primary">
          Track your application
        </ButtonLink>
      </Card>
    </Frame>
  );
}
