import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { joinCall, Ladder, type Call, type CallPass, type CallPerson, type CallView, type JoinCall, type Picture } from "./live-call";

/**
 * The call of a live interview (row 106; docs/HIRE-V2.md §10 M5): the same
 * part for the candidate's page and the console's, told by `side`. It holds
 * the pictures, the buttons, the question about recording, the phone, and the
 * way out to the interview's link. The problem, the code and the notes are the
 * page's own and nothing here touches them, so a call that ends loses none.
 * Styles in `live-room.css`, after `tokens.css`.
 */

export interface RecordingNotice {
  readonly hash: string;
  readonly keepDays: number;
  readonly en: readonly string[];
  readonly hi: readonly string[];
}

/** What the API says of the call (`GET …/video`). */
export interface RoomView {
  readonly provider: "livekit" | "fake" | null;
  readonly opensAt: string;
  readonly closesAt: string;
  readonly open: boolean;
  readonly people: readonly { readonly identity: string; readonly name: string; readonly role: "applicant" | "phone" | "panel" }[];
  readonly phone: { readonly linked: boolean; readonly label: string | null };
  readonly outside: { readonly url: string; readonly since: string | null };
  readonly recording: { readonly on: boolean; readonly notice: RecordingNotice | null; readonly answer: "agreed" | "declined" | "withdrawn" | null };
}

export interface PhoneLink {
  readonly url: string;
  readonly expiresAt: string;
  readonly qr: { readonly size: number; readonly modules: readonly string[] };
}

/** The page's own client, spoken to by these. Each throws with a message fit to be read. */
export interface RoomApi {
  view(): Promise<RoomView>;
  pass(): Promise<CallPass>;
  outside(on: boolean): Promise<RoomView>;
  /** The candidate's side. */
  answer?(agree: boolean, noticeHash: string): Promise<RoomView>;
  linkPhone?(): Promise<PhoneLink>;
  dropPhone?(): Promise<RoomView>;
  /** The panel's side. */
  record?(on: boolean): Promise<RoomView>;
}

const EVERY_MS = 5_000;

const PATHS = {
  mic: "M12 19v3 M19 10v2a7 7 0 0 1-14 0v-2 M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z",
  micOff: "M12 19v3 M15 9.34V5a3 3 0 0 0-5.68-1.33 M16.95 16.95A7 7 0 0 1 5 12v-2 M18.89 13.23A7 7 0 0 0 19 12v-2 M2 2l20 20 M9 9v3a3 3 0 0 0 5.12 2.12",
  camera: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5 M4 6h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z",
  screen: "M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3 M8 21h8 M12 17v4 m17-12 5-5 M17 3h5v5",
  phone: "M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z M12 18h.01",
  leave: "m16 17 5-5-5-5 M21 12H9 M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
  link: "M15 3h6v6 M10 14 21 3 M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
  dot: "M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z",
} as const;
/** Icon paths after Lucide (ISC licence). */
function Icon({ name }: { readonly name: keyof typeof PATHS }) {
  return (
    <svg className="lr-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} />
    </svg>
  );
}

const time = (iso: string) => new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", day: "numeric", month: "short" }).format(new Date(iso));
const said = (error: unknown, otherwise: string) => (error instanceof Error && error.message !== "" ? error.message : otherwise);

function Video({ picture, me }: { readonly picture: Picture; readonly me: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => (ref.current === null ? undefined : picture(ref.current)), [picture]);
  return <video ref={ref} className={me ? "lr-mine" : undefined} autoPlay playsInline muted aria-hidden="true" />;
}

function Tile({ name, person, screen, soundOnly }: { readonly name: string; readonly person: CallPerson; readonly screen: boolean; readonly soundOnly: boolean }) {
  const picture = screen ? person.screen : person.camera;
  return (
    <figure className={`lr-tile${person.speaking && !screen ? " lr-speaks" : ""}${screen ? " lr-screen" : ""}`}>
      {picture === null ? <span className="lr-blank">{soundOnly ? "Sound only" : "Camera off"}</span> : <Video picture={picture} me={person.me && !screen} />}
      <figcaption>
        <span>{screen ? `${name}, screen` : name}</span>
        {screen || person.micOn || person.identity.endsWith("-phone") ? null : <span className="lr-off">Muted</span>}
      </figcaption>
    </figure>
  );
}

/** A QR from the server's rows of modules. */
function Qr({ qr }: { readonly qr: PhoneLink["qr"] }) {
  const path = qr.modules.flatMap((row, y) => [...row].flatMap((m, x) => (m === "1" ? [`M${x + 4} ${y + 4}h1v1h-1z`] : []))).join("");
  const side = qr.size + 8;
  return (
    <svg className="lr-qr" viewBox={`0 0 ${side} ${side}`} role="img" aria-label="QR code: scan it with your phone" shapeRendering="crispEdges">
      <path fill="#fff" d={`M0 0h${side}v${side}H0z`} />
      <path fill="#000" d={path} />
    </svg>
  );
}

function Ask({ notice, busy, onAnswer, onClose }: { readonly notice: RecordingNotice; readonly busy: boolean; readonly onAnswer: (agree: boolean) => void; readonly onClose?: (() => void) | undefined }) {
  const [hindi, setHindi] = useState(false);
  const [first, ...rest] = hindi ? notice.hi : notice.en;
  return (
    <section className="lr-ask" aria-label={hindi ? "रिकॉर्डिंग" : "Recording"} lang={hindi ? "hi" : "en"}>
      <h3>{first}</h3>
      <ul>
        {rest.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <div className="lr-choices">
        {/* Alike in size and place: neither is the one we would rather have. */}
        <button type="button" className="lr-choice" disabled={busy} onClick={() => onAnswer(true)}>
          {hindi ? "हाँ, रिकॉर्ड कर सकते हैं" : "Yes, it may be recorded"}
        </button>
        <button type="button" className="lr-choice" disabled={busy} onClick={() => onAnswer(false)}>
          {hindi ? "नहीं, रिकॉर्ड न करें" : "No, do not record"}
        </button>
      </div>
      <div className="lr-row">
        <button type="button" className="lr-plain" lang={hindi ? "en" : "hi"} onClick={() => setHindi(!hindi)}>
          {hindi ? "Read in English" : "हिंदी में पढ़ें"}
        </button>
        {onClose === undefined ? null : (
          <button type="button" className="lr-plain" onClick={onClose}>
            {hindi ? "बंद करें" : "Close"}
          </button>
        )}
      </div>
    </section>
  );
}

const NOBODY: CallView = { state: "ended", end: null, poor: false, people: [], mic: false, camera: false, sharing: false, soundOnly: false, muffled: false };
const ENDED = {
  left: "You left the call.",
  elsewhere: "You joined on another device, so the call moved there.",
  removed: "You are no longer in this call.",
  over: "The call has ended.",
  lost: "The connection to the room was lost.",
} as const;

export function LiveRoom({ api, side, join = joinCall, now = Date.now }: { readonly api: RoomApi; readonly side: "applicant" | "panel"; /** For a test. */ readonly join?: JoinCall; readonly now?: () => number }) {
  const [room, setRoom] = useState<RoomView | null>(null);
  const [call, setCall] = useState<Call | null>(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [phone, setPhone] = useState<PhoneLink | null>(null);
  const [changing, setChanging] = useState(false);
  const ladder = useRef(new Ladder());
  const live = useRef<Call | null>(null);
  live.current = call;

  const view = useSyncExternalStore(call?.subscribe ?? (() => () => undefined), call?.view ?? (() => NOBODY));
  const inCall = call !== null && view.state !== "ended";

  const load = useCallback(() => api.view().then(setRoom, (error: unknown) => setRoom((was) => (was === null ? (setProblem(said(error, "The call could not be opened. Reload the page.")), was) : was))), [api]);
  useEffect(() => {
    void load();
    const every = setInterval(() => void load(), EVERY_MS);
    return () => clearInterval(every);
  }, [load]);
  // The page is left: so is the call.
  useEffect(() => () => void live.current?.leave(), []);
  useEffect(() => {
    if (room?.phone.linked === true) setPhone(null);
  }, [room?.phone.linked]);

  const act = async (what: () => Promise<unknown>, otherwise: string) => {
    setBusy(true);
    setProblem(null);
    try {
      await what();
    } catch (error) {
      setProblem(said(error, otherwise));
    } finally {
      setBusy(false);
    }
  };

  // Down the ladder, on what the network does.
  useEffect(() => {
    if (call === null) return;
    const step = () => {
      const before = ladder.current.rung;
      const rung = ladder.current.read(call.view(), now());
      if (rung === before) return;
      if (rung === "sound") void call.setSoundOnly(true).catch(() => undefined);
      if (rung === "link") {
        void call.leave();
        void api.outside(true).then(setRoom, () => undefined);
      }
    };
    const stop = call.subscribe(step);
    const every = setInterval(step, 1000);
    return () => {
      stop();
      clearInterval(every);
    };
  }, [call, api, now]);

  // The other side went to the link: so does this one.
  const outsideSince = room?.outside.since ?? null;
  useEffect(() => {
    if (outsideSince !== null) void live.current?.leave();
  }, [outsideSince]);

  const enter = () =>
    act(async () => {
      if (outsideSince !== null) setRoom(await api.outside(false));
      ladder.current.up();
      setCall(await join(await api.pass(), { mic: true, camera: true }));
    }, "The video did not start. Use the interview's link.");

  if (room === null) return <section className="lr" aria-label="Video call">{problem === null ? <p className="lr-note" role="status">Opening the call…</p> : <p className="lr-problem" role="alert">{problem}</p>}</section>;

  const link = (words: string, main: boolean) => (
    <a className={main ? "lr-main" : "lr-plain"} href={room.outside.url} target="_blank" rel="noopener noreferrer">
      <Icon name="link" />
      {words}
    </a>
  );
  // This server has no room of its own.
  if (room.provider === null) return <section className="lr" aria-label="Video call"><div className="lr-row">{link("Join the video call", true)}<span className="lr-note">It opens in a new tab. Keep this page open beside it.</span></div></section>;

  const { recording } = room;
  const names = new Map(room.people.map((p) => [p.identity, p.name]));
  const alerts: ReactNode[] = [];
  if (problem !== null) alerts.push(<p key="problem" className="lr-problem" role="alert">{problem}</p>);

  if (!room.open && !inCall) {
    const over = Date.parse(room.closesAt) <= now();
    return (
      <section className="lr" aria-label="Video call">
        <p className="lr-note">{over || Date.parse(room.opensAt) <= now() ? "This call is over." : `The call opens here at ${time(room.opensAt)}, India time.`}</p>
      </section>
    );
  }

  const mustAnswer = side === "applicant" && recording.notice !== null && recording.answer === null;
  const reply = (agree: boolean) =>
    void act(async () => {
      setRoom(await api.answer!(agree, recording.notice!.hash));
      setChanging(false);
    }, "Your answer was not saved. Try again.");
  if (side === "applicant" && recording.notice !== null && (changing || (mustAnswer && !inCall))) {
    return (
      <section className="lr" aria-label="Video call">
        {alerts}
        <Ask notice={recording.notice} busy={busy} onAnswer={reply} onClose={mustAnswer ? undefined : () => setChanging(false)} />
      </section>
    );
  }

  const linkPhone = () => void act(async () => setPhone(await api.linkPhone!()), "The phone link was not made. Try again.");
  const tiles = view.people
    .flatMap((p) => [{ p, screen: true }, { p, screen: false }])
    .filter(({ p, screen }) => !screen || p.screen !== null)
    // A shared screen first, then the others, oneself last.
    .sort((a, b) => Number(b.screen) - Number(a.screen) || Number(a.p.me) - Number(b.p.me));

  return (
    <section className="lr" aria-label="Video call">
      <div className="lr-bar">
        {recording.on ? (
          <strong className="lr-rec" role="status">
            <Icon name="dot" />
            Recording
          </strong>
        ) : null}
        {inCall ? <span className="lr-note" role="status">{view.state === "again" ? "Connecting again…" : view.soundOnly ? "Sound only: the connection is weak" : view.poor ? "The connection is weak" : view.people.length < 2 ? "You are in. Waiting for the others." : ""}</span> : null}
      </div>
      {alerts}
      {inCall ? (
        <>
          <div className="lr-tiles">
            {tiles.map(({ p, screen }) => (
              <Tile key={`${p.identity}/${screen}`} name={p.me ? "You" : (names.get(p.identity) ?? "Someone")} person={p} screen={screen} soundOnly={view.soundOnly} />
            ))}
          </div>
          {view.muffled ? (
            <button type="button" className="lr-main" onClick={() => void call.hear()}>
              Turn the sound on
            </button>
          ) : null}
          <div className="lr-tools" role="group" aria-label="Call">
            <button type="button" aria-pressed={!view.mic} onClick={() => void act(() => call.setMic(!view.mic), "The microphone did not start. Allow it in your browser.")}>
              <Icon name={view.mic ? "mic" : "micOff"} />
              {view.mic ? "Mute" : "Unmute"}
            </button>
            {view.soundOnly ? (
              <button type="button" onClick={() => void act(async () => (ladder.current.up(), await call.setSoundOnly(false)), "The picture did not start.")}>
                <Icon name="camera" />
                Try video again
              </button>
            ) : (
              <>
                <button type="button" aria-pressed={!view.camera} onClick={() => void act(() => call.setCamera(!view.camera), "The camera did not start. Allow it in your browser.")}>
                  <Icon name="camera" />
                  {view.camera ? "Camera off" : "Camera on"}
                </button>
                <button type="button" aria-pressed={view.sharing} onClick={() => void act(() => call.setSharing(!view.sharing), "The screen was not shared.")}>
                  <Icon name="screen" />
                  {view.sharing ? "Stop sharing" : "Share screen"}
                </button>
              </>
            )}
            {side === "applicant" && api.linkPhone !== undefined && !room.phone.linked ? (
              <button type="button" disabled={busy} onClick={linkPhone}>
                <Icon name="phone" />
                Add my phone
              </button>
            ) : null}
            {side === "panel" && recording.notice !== null ? (
              <button type="button" disabled={busy || (!recording.on && recording.answer !== "agreed")} onClick={() => void act(async () => setRoom(await api.record!(!recording.on)), "The recording did not change. Try again.")}>
                <Icon name="dot" />
                {recording.on ? "Stop recording" : "Record"}
              </button>
            ) : null}
            <button type="button" className="lr-leave" onClick={() => void call.leave()}>
              <Icon name="leave" />
              Leave
            </button>
          </div>
        </>
      ) : outsideSince !== null ? (
        <div className="lr-out">
          <p>
            <strong>The call goes on at the interview's own link.</strong> Your page here stays as it is: keep it open beside the call.
          </p>
          <div className="lr-row">
            {link("Go to the call", true)}
            <button type="button" className="lr-plain" disabled={busy} onClick={() => void enter()}>
              Come back to the room
            </button>
          </div>
        </div>
      ) : (
        <div className="lr-out">
          {call !== null && view.end !== null ? <p role="status">{ENDED[view.end]}</p> : <p>Your camera and microphone turn on when you join. You can turn either off.</p>}
          <div className="lr-row">
            <button type="button" className="lr-main" disabled={busy} onClick={() => void enter()}>
              <Icon name="camera" />
              {busy ? "Joining…" : call === null ? "Join the call" : "Join again"}
            </button>
            {link("Use the interview's link instead", false)}
          </div>
        </div>
      )}
      {phone === null ? null : (
        <div className="lr-phone">
          <Qr qr={phone.qr} />
          <div>
            <p>
              <strong>Scan this with your phone.</strong> It opens a page that shows the panel your desk from the side. The phone sends no sound. The code works once, until {time(phone.expiresAt)}.
            </p>
            <button type="button" className="lr-plain" onClick={() => setPhone(null)}>
              Close
            </button>
          </div>
        </div>
      )}
      {side === "applicant" && room.phone.linked ? (
        <p className="lr-note">
          Your phone is linked: {room.phone.label}.{" "}
          <button type="button" className="lr-plain" disabled={busy} onClick={() => void act(async () => setRoom(await api.dropPhone!()), "The phone was not removed. Try again.")}>
            Remove it
          </button>
        </p>
      ) : null}
      {recording.notice === null ? null : side === "panel" ? (
        <p className="lr-note">
          {recording.answer === "agreed" ? `The candidate agreed to be recorded. It is deleted after ${recording.notice.keepDays} days at most.` : recording.answer === null ? "The candidate has not said yet whether they may be recorded." : "The candidate does not want to be recorded."}
        </p>
      ) : (
        <p className="lr-note">
          {recording.answer === "agreed" ? "You said this interview may be recorded." : "You said no to recording."}{" "}
          <button type="button" className="lr-plain" onClick={() => setChanging(true)}>
            Read it again or change it
          </button>
        </p>
      )}
    </section>
  );
}
