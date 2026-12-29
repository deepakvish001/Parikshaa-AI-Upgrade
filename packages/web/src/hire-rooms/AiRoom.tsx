import { useCallback, useEffect, useRef, useState, type ClipboardEvent, type DragEvent, type FormEvent } from "react";
import { CircleCheck, CircleX, ClipboardPaste, Clock3, Eye, MessagesSquare, PanelTop, Play, RotateCcw, Sparkles, UserRoundCheck, WifiOff } from "lucide-react";
import { Dialog } from "@parikshaa/brand/ui";
import { forgetDraft, useAnswerDraft } from "./answer-draft.ts";
import { roomError, type AiRoomView, type AiRule, type RoomApplication, type RoomError } from "./client.ts";
import { Code, LanguageSelect } from "./Code.tsx";
import { about, applicationHref, Card, Clock, Frame, Loading, minutesWords, RULE, stepOf, Tag, timeInIndia, To, Trouble, useLoaded, useNow, useOnline, whenInIndia, type RoomProps } from "./parts.tsx";

/**
 * The AI interview (docs/HIRE-V2.md §10 P8, B25, B26, B38; mock `ai-room`): what it is before it begins, then the
 * conversation beside a box for code, against the server's clock. Pastes and time out of view are counted with each
 * answer, and the candidate is told so before and during. No score is ever here, nor any sign of one.
 */

const MAX_TEXT = 8_000;
const MAX_CODE = 40_000;
/** What is written is sent by itself this long before the end, when the server would no longer take it. */
const LAST_CALL_MS = 6_000;

export default function AiRoom(props: RoomProps) {
  const { client, applicationId: id, nav } = props;
  const { it, again, put } = useLoaded(async () => {
    const [application, room] = await Promise.all([client.application(id), client.ai(id)]);
    return { application, room };
  }, id);
  const back = applicationHref(id);
  if (it.state !== "ready")
    return (
      <Frame nav={nav} back={back} title="AI interview" sub="" main="dn1">
        {it.state === "loading" ? <Loading label="Opening your interview…" /> : <Trouble error={it.error} retry={again} nav={nav} applicationId={id} />}
      </Frame>
    );
  const { application, room } = it.data;
  const show = (next: AiRoomView) => put({ application, room: next });
  if (room.status === "invited") return <Before {...props} application={application} room={room} onRoom={show} />;
  if (room.status === "in_progress") return <Talk {...props} application={application} room={room} onRoom={show} />;
  return <After {...props} application={application} room={room} />;
}

interface Inside extends RoomProps {
  readonly application: RoomApplication;
  readonly room: AiRoomView;
}

const ruleOf = (application: RoomApplication): AiRule | null => stepOf(application, "ai_interview")?.aiRule ?? null;

function Before({ client, applicationId: id, nav, application, room, onRoom }: Inside & { readonly onRoom: (room: AiRoomView) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<RoomError | null>(null);
  const rule = ruleOf(application);
  const start = async () => {
    setBusy(true);
    setError(null);
    try {
      onRoom(await client.startAi(id));
    } catch (caught) {
      const failed = roomError(caught);
      // It may have begun all the same, with the first question not asked yet: then the room is where to be.
      const now = failed.kind === "signed_out" ? null : await client.ai(id).catch(() => null);
      if (now !== null && now.status !== "invited") return onRoom(now);
      setError(failed);
      setBusy(false);
    }
  };
  return (
    <Frame nav={nav} back={applicationHref(id)} title="AI interview" sub={about(application)} main="dn1">
      <Card icon={MessagesSquare} tone={1} title="Before you begin">
        <ul className="kr">
          <li>
            <Clock3 className="i" aria-hidden="true" />
            <span>
              {room.questions} questions, each with one follow-up, in at most {minutesWords(room.minutes)}. The clock starts when you press Start and does not stop.
            </span>
          </li>
          <li>
            <Sparkles className="i" aria-hidden="true" />
            <span>The interviewer is an AI, and you write to each other. It knows the job and your resume, but not your name or contact details.</span>
          </li>
          <li>
            <UserRoundCheck className="i" aria-hidden="true" />
            <span>A person at {application.company.name} reads all of it and decides. The AI decides nothing.</span>
          </li>
          <li>
            <RotateCcw className="i" aria-hidden="true" />
            <span>If the page closes or your internet drops, open it again and go on where you were. The clock keeps running.</span>
          </li>
        </ul>
        {rule === null ? null : (
          <div className="row wrap">
            <Tag tone={RULE[rule].tone} icon={Sparkles}>
              {RULE[rule].tag}
            </Tag>
            <span className="sub grow">{RULE[rule].say}</span>
          </div>
        )}
        <div className="told" role="note" aria-label="What is counted">
          <Eye className="i" aria-hidden="true" />
          <div>
            <b>What is counted.</b> With each answer, this page sends how many times you pasted, how many characters that was, and how long the page was out of view. The team can see it. It rejects nobody by itself.
          </div>
        </div>
        {error === null ? null : <Said error={error} nav={nav} />}
        <div className="row wrap">
          <button type="button" className="btn grn l" disabled={busy} onClick={() => void start()}>
            <Play className="i" aria-hidden="true" />
            {busy ? "Starting…" : "Start the interview"}
          </button>
          {application.aiInterview === null ? null : <span className="mut sm">Begin by {whenInIndia(application.aiInterview.closesAt)}, India time</span>}
        </div>
      </Card>
    </Frame>
  );
}

/** Why the last thing pressed did not go through. */
function Said({ error, nav }: { readonly error: RoomError; readonly nav: RoomProps["nav"] }) {
  return (
    <div className="err" role="alert">
      {error.kind === "offline"
        ? "Not sent: you are not connected. What you wrote is kept here. Try again once you are back."
        : error.kind === "signed_out"
          ? "You have been signed out. What you wrote is kept in this tab. "
          : error.is("spend_cap_reached") || error.kind === "server"
            ? "The interviewer cannot reply just now. That is on our side, not yours. Try again in a moment."
            : `${error.message}.`}
      {error.kind === "signed_out" ? (
        <button type="button" className="btn s" onClick={() => nav.signIn()}>
          Sign in
        </button>
      ) : null}
    </div>
  );
}

function Talk({ client, applicationId: id, nav, application, room, onRoom }: Inside & { readonly onRoom: (room: AiRoomView) => void }) {
  const now = useNow(client);
  const online = useOnline();
  const { draft, put, pasted, signals } = useAnswerDraft(id, room.turns.length);
  const [sending, setSending] = useState<{ readonly text: string; readonly code: string } | null>(null);
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState<RoomError | null>(null);
  const [leaving, setLeaving] = useState(false);
  const box = useRef<HTMLTextAreaElement>(null);
  const talk = useRef<HTMLDivElement>(null);
  const rule = ruleOf(application);

  const left = room.endsAt === null ? null : Date.parse(room.endsAt) - now;
  const theirTurn = room.turns.at(-1)?.speaker !== "interviewer";
  const busy = sending !== null || asking;
  const empty = draft.text.trim() === "" && draft.code.trim() === "";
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
    setSending({ text: draft.text.trim(), code: code ?? "" });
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
      onRoom(await client.answerAi(id, { text: draft.text, code, language: code === null ? null : draft.language, signals: signals() }));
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
      nav={nav}
      back={applicationHref(id)}
      onLeave={() => setLeaving(true)}
      title="AI interview"
      sub={about(application)}
      middle={left === null ? null : <Clock left={left} />}
      right={
        <span className="live3">
          <ClipboardPaste className="i" aria-hidden="true" />
          <Eye className="i" aria-hidden="true" />
          <span className="hide">Pastes and time away are counted</span>
        </span>
      }
      main="air"
    >
      <section className="box fill" aria-label="Your code" onPasteCapture={onPaste} onDropCapture={onDrop}>
        <div className="bh">
          <h2>
            <PanelTop className="i" aria-hidden="true" />
            Your canvas
          </h2>
          <span className="grow" />
          <LanguageSelect value={draft.language} onChange={(language) => put({ language })} />
        </div>
        <Code value={draft.code} language={draft.language} label="Your code" disabled={busy} onChange={(code) => put({ code })} />
        <div className="sh-f">
          <span className="mut sm grow">What is here goes with your answer when you press Send. Leave it empty if you need no code.</span>
          {rule === null ? null : (
            <Tag tone={RULE[rule].tone} icon={Sparkles}>
              {RULE[rule].tag}
            </Tag>
          )}
        </div>
      </section>
      <section className="box fill" aria-label="Conversation with the AI interviewer" onPasteCapture={onPaste} onDropCapture={onDrop}>
        <div className="aih">
          <span className={busy ? "orb on" : "orb"} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          <div className="grow">
            <h2>AI interviewer</h2>
            <p className="mut sm">
              An AI, not a person. Question {Math.max(room.asked, 1)} of {room.questions}.
            </p>
          </div>
        </div>
        <div className="scr" ref={talk} role="log" aria-label="Conversation" tabIndex={0}>
          <ul className="ait">
            <Turns room={room} />
            {sending === null ? null : <Mine text={sending.text} code={sending.code} />}
            {busy ? (
              <li>
                <p className="mut">Reading your answer…</p>
              </li>
            ) : null}
          </ul>
        </div>
        <form className="ans" onSubmit={submit}>
          {error === null ? null : <Said error={error} nav={nav} />}
          {online ? null : (
            <p className="row sm" role="status">
              <WifiOff className="i" aria-hidden="true" />
              You are not connected. Keep writing: it stays in this tab. The clock is still running.
            </p>
          )}
          {theirTurn && !busy && !over ? (
            <div className="row wrap">
              <p className="grow sub">Your answer is saved, but the next question has not come.</p>
              <button type="button" className="btn pri" onClick={() => void ask()}>
                Ask for it
              </button>
            </div>
          ) : (
            <>
              <label>
                <span className="vh">Your answer</span>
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
              <div className="row">
                <p id="hr-answer-help" className={tooLong ? "err grow" : "mut sm grow"}>
                  {tooLong
                    ? `Too long: at most ${MAX_TEXT.toLocaleString("en-IN")} characters of words and ${MAX_CODE.toLocaleString("en-IN")} of code.`
                    : "If the time runs out, what you have written is sent as it is."}
                </p>
                <button type="submit" className="btn pri" disabled={busy || empty || tooLong || over}>
                  {sending === null ? "Send" : "Sending…"}
                </button>
              </div>
            </>
          )}
        </form>
      </section>
      {leaving ? (
        <Dialog label="Leave the interview?" onClose={() => setLeaving(false)}>
          <div className="bh">
            <h2>Leave the interview?</h2>
          </div>
          <div className="bb">
            <p className="sub">The clock keeps running. You can come back from your application{room.endsAt === null ? "" : ` until the time is over, at ${timeInIndia(room.endsAt)}`}.</p>
          </div>
          <div className="sh-f">
            <span className="grow" />
            <button type="button" className="btn pri" onClick={() => setLeaving(false)}>
              Stay
            </button>
            <button type="button" className="btn" onClick={() => nav.go(applicationHref(id))}>
              Leave
            </button>
          </div>
        </Dialog>
      ) : null}
    </Frame>
  );
}

function Mine({ text, code }: { readonly text: string; readonly code: string | null }) {
  return (
    <li className="me">
      <span className="vh">You: </span>
      {text === "" ? null : <p>{text}</p>}
      {code === null || code === "" ? null : (
        <pre tabIndex={0} aria-label="The code you sent">
          <code>{code}</code>
        </pre>
      )}
    </li>
  );
}

function Turns({ room }: { readonly room: AiRoomView }) {
  return room.turns.map((turn, i) =>
    turn.speaker === "candidate" ? (
      <Mine key={i} text={turn.body} code={turn.code} />
    ) : (
      <li key={i}>
        <span className="vh">Interviewer: </span>
        <p>{turn.body}</p>
      </li>
    ),
  );
}

function After({ applicationId: id, nav, application, room }: Inside) {
  useEffect(() => forgetDraft(id), [id]);
  const off = room.status === "cancelled";
  const answers = room.turns.filter((t) => t.speaker === "candidate").length;
  return (
    <Frame nav={nav} back={applicationHref(id)} title="AI interview" sub={about(application)} main="dn1">
      <Card icon={off ? CircleX : CircleCheck} tone={off ? 3 : 8} title={off ? "This interview was called off" : "The interview is over"}>
        <p className="sub" role="status">
          {off ? "Nothing is asked of you now. Your application page says what comes next." : `Thank you. A person at ${application.company.name} reads it next, and you will hear from them.`}
        </p>
        {off ? null : (
          <>
            <p className="mut">
              {answers === 0 ? "No answer was sent." : `${answers} ${answers === 1 ? "answer" : "answers"} sent.`}
            </p>
            {room.turns.length === 0 ? null : (
              <details>
                <summary>Read the conversation</summary>
                <ul className="ait">
                  <Turns room={room} />
                </ul>
              </details>
            )}
          </>
        )}
        <To nav={nav} href={applicationHref(id)} className="btn pri">
          Track your application
        </To>
      </Card>
    </Frame>
  );
}
