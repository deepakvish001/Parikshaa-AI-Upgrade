import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { ApiError } from "../api.ts";
import { Name } from "../learn/logo.tsx";
import { useLook } from "../look.ts";
import { ContestClient, type PhoneEvent } from "./client.ts";
import {
  DESK_MAX_CHARS,
  DESK_SIDE,
  ROOM_MAX_CHARS,
  ROOM_SHOTS,
  ROOM_SIDE,
  PhotoSender,
  ago,
  codeFromPath,
  deviceIdOf,
  grab,
  loadSession,
  saveSession,
  type EyeEnd,
  type EyeSession,
} from "./eye.ts";
import "./eye.css";

/**
 * The phone "third eye" (docs/learn/CONTEST.md §3.2 E1, §6.6; lane C7): the page a phone opens from the QR or the code
 * the contest laptop shows (`/eye/<code>`). It asks for the back camera, pairs with the code, takes four photos of the
 * room, shows how to place the phone, then sends a photo of the desk at the contest's interval with the screen kept
 * awake. Built for a phone first (390 and 320 px); English, as the contest's pages are. The candidate confirms the
 * phone on the laptop first: until they do the server keeps none of its photos, so the page asks for that yes and the
 * room photo is taken again after it.
 */

type Problem = "denied" | "no_camera" | "offline" | "busy" | "unconfirmed";
type Ended = EyeEnd | "invalid";

/** The phone's battery, where its browser tells (Chrome on Android does; Safari does not). */
export interface BatteryReading {
  readonly level: number;
  readonly charging: boolean;
}

/** What the page needs from outside, so a test can stand in for the camera, the network and the clock. */
export interface EyeDeps {
  readonly client: Pick<ContestClient, "claimEye" | "eyePhoto" | "eyeEvents">;
  readonly camera: () => Promise<MediaStream>;
  /** Null where the browser does not tell. */
  readonly battery: () => Promise<BatteryReading | null>;
  readonly capture: (video: HTMLVideoElement, side: number, maxChars: number) => string | null;
  readonly storage: Pick<Storage, "getItem" | "setItem" | "removeItem">;
  readonly now: () => number;
  readonly path: string;
}

const backCamera = () =>
  navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });

const readBattery = async (): Promise<BatteryReading | null> => {
  const get = (navigator as Navigator & { getBattery?: () => Promise<BatteryReading> }).getBattery;
  if (get === undefined) return null;
  try {
    const { level, charging } = await get.call(navigator);
    return { level, charging };
  } catch {
    return null;
  }
};

/** How often the watching phone looks at its battery again. */
const BATTERY_EVERY_MS = 60_000;
/** Below this, and not charging, the page asks for the charger. */
const BATTERY_LOW = 0.2;

const TURNS = ["in front of you", "to your right", "behind you", "to your left"] as const;

const ENDED: Readonly<Record<Ended, { readonly title: string; readonly body: string }>> = {
  closed: { title: "You have finished", body: "Nothing more is needed from this phone. You can close this page." },
  unlinked: { title: "This phone was unlinked", body: "It no longer sends photos. To pair a phone again, ask the laptop for a new code." },
  expired: { title: "This phone's link has ended", body: "If you have not finished, ask the laptop for a new code and open it on this phone." },
  full: { title: "All photos sent", body: "This phone has sent every photo it needs to. You can close this page." },
  invalid: {
    title: "This code cannot pair a phone",
    body: "It was used already, it has expired (a code lasts five minutes), or it was typed wrong. Ask the laptop for a new one.",
  },
};

const PROBLEM: Readonly<Record<Problem, string>> = {
  denied: "The camera is blocked for this page. Allow the camera for this site in your browser's settings, then try again.",
  no_camera: "This browser cannot use the camera. Open the link in Chrome or Safari.",
  offline: "Could not reach Parikshaa. Check this phone's connection, then try again.",
  busy: "Too many tries just now. Wait a minute, then try again.",
  unconfirmed: "On the laptop, say yes: this phone is yours. Then take this photo again.",
};

function useDeps(given: Partial<EyeDeps> | undefined, token: () => string | null): EyeDeps {
  return useMemo(
    () => ({
      client: new ContestClient("eye", { eye: token }),
      camera: backCamera,
      battery: readBattery,
      capture: grab,
      storage: sessionStorage,
      now: () => Date.now(),
      path: window.location.pathname,
      ...given,
    }),
    // Made once for the page.
    [],
  );
}

export default function EyeApp({ deps: given }: { readonly deps?: Partial<EyeDeps> }) {
  useLook();
  const tokenRef = useRef<string | null>(null);
  const deps = useDeps(given, () => tokenRef.current);
  const [code, setCode] = useState(() => codeFromPath(deps.path));
  const [session, setSessionState] = useState<EyeSession | null>(() => (code === null ? null : loadSession(deps.storage, code)));
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [ended, setEnded] = useState<Ended | null>(null);
  const [lastPhotoAt, setLastPhotoAt] = useState<number | null>(null);
  const [waiting, setWaiting] = useState(0);
  const [online, setOnline] = useState(() => navigator.onLine);
  const [now, setNow] = useState(() => deps.now());
  const [battery, setBattery] = useState<BatteryReading | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  tokenRef.current = session?.eyeToken ?? null;

  const setSession = useCallback(
    (next: EyeSession | null) => {
      saveSession(deps.storage, next);
      setSessionState(next);
    },
    [deps],
  );

  const sender = useMemo(() => new PhotoSender((photo) => deps.client.eyePhoto(photo)), [deps]);
  const unsent = useRef<PhoneEvent[]>([]);
  /** The camera's track is muted (another app has the camera, the system paused it): its picture is a stale frame. */
  const muted = useRef(false);
  const report = useCallback(
    (kind: PhoneEvent) => {
      const kinds = [...unsent.current, kind].slice(-20);
      unsent.current = [];
      deps.client.eyeEvents(kinds).catch(() => {
        unsent.current = kinds;
      });
    },
    [deps],
  );

  const stop = useCallback((why: Ended) => {
    setEnded(why);
    setStream((current) => {
      current?.getTracks().forEach((t) => t.stop());
      return null;
    });
  }, []);

  useEffect(() => {
    document.title = "Phone camera · Parikshaa";
  }, []);

  // The camera's picture on the page, and what happens to the camera.
  useEffect(() => {
    const video = videoRef.current;
    if (stream === null || video === null) return;
    video.srcObject = stream;
    void Promise.resolve(video.play?.()).catch(() => undefined);
    const track = stream.getVideoTracks()[0];
    if (track === undefined) return;
    muted.current = track.muted === true;
    const off = () => {
      muted.current = true;
      report("phone_camera_off");
    };
    const on = () => {
      muted.current = false;
      report("phone_camera_on");
    };
    const gone = () => {
      report("phone_camera_off");
      setStream(null);
    };
    track.addEventListener("mute", off);
    track.addEventListener("unmute", on);
    track.addEventListener("ended", gone);
    return () => {
      track.removeEventListener("mute", off);
      track.removeEventListener("unmute", on);
      track.removeEventListener("ended", gone);
    };
  }, [stream, report]);

  useEffect(() => () => stream?.getTracks().forEach((t) => t.stop()), [stream]);

  const sending = session !== null && stream !== null && ended === null;
  const everySeconds = sending && session.placed ? session.everySeconds : null;

  // Going to the background, coming back on line, the clock on the page.
  useEffect(() => {
    if (!sending) return;
    const hidden = () => {
      if (document.visibilityState === "hidden") report("phone_backgrounded");
    };
    const up = () => {
      setOnline(true);
      void sender.flush().then((r) => (r === "sent" || r === "held" || r === "pending" ? setWaiting(sender.waiting) : stop(r)));
    };
    const down = () => setOnline(false);
    const tick = setInterval(() => setNow(deps.now()), 1000);
    document.addEventListener("visibilitychange", hidden);
    window.addEventListener("online", up);
    window.addEventListener("offline", down);
    return () => {
      clearInterval(tick);
      document.removeEventListener("visibilitychange", hidden);
      window.removeEventListener("online", up);
      window.removeEventListener("offline", down);
    };
  }, [sending, sender, report, stop, deps]);

  /** Take a photo and send it: whether it went or waits to go; "pending" when the candidate has not said yes yet. */
  const shoot = useCallback(
    async (kind: "phone" | "room"): Promise<boolean | "pending"> => {
      const video = videoRef.current;
      // A muted camera shows its last frame: no photo, rather than the same one again (the server sees the gap).
      if (kind === "phone" && muted.current) return false;
      const image = video === null ? null : deps.capture(video, kind === "room" ? ROOM_SIDE : DESK_SIDE, kind === "room" ? ROOM_MAX_CHARS : DESK_MAX_CHARS);
      if (image === null) return false;
      const photo = { image, kind, clientAt: deps.now() };
      const result = await sender.send(photo);
      if (result === "pending" && kind === "room") sender.discard(photo);
      setWaiting(sender.waiting);
      if (result === "sent") setLastPhotoAt(deps.now());
      if (result === "pending") return kind === "room" ? "pending" : true;
      if (result !== "sent" && result !== "held") {
        stop(result);
        return false;
      }
      return true;
    },
    [deps, sender, stop],
  );

  // The battery, while the phone watches: a phone that dies mid-contest goes quiet, and that is on the record.
  useEffect(() => {
    if (everySeconds === null) return;
    let live = true;
    const look = () => {
      deps
        .battery()
        .then((reading) => {
          if (live) setBattery(reading);
        })
        .catch(() => undefined);
    };
    look();
    const every = setInterval(look, BATTERY_EVERY_MS);
    return () => {
      live = false;
      clearInterval(every);
    };
  }, [everySeconds, deps]);

  // The desk, at the contest's interval, the screen kept awake (§6.6 step 4).
  useEffect(() => {
    if (everySeconds === null) return;
    const every = setInterval(() => void shoot("phone"), everySeconds * 1000);
    let lock: { release: () => Promise<void> } | null = null;
    const wake = () => {
      void navigator.wakeLock
        ?.request("screen")
        .then((l) => (lock = l))
        .catch(() => undefined);
    };
    const back = () => {
      if (document.visibilityState === "visible") wake();
    };
    wake();
    void shoot("phone");
    document.addEventListener("visibilitychange", back);
    return () => {
      clearInterval(every);
      document.removeEventListener("visibilitychange", back);
      void lock?.release().catch(() => undefined);
    };
  }, [everySeconds, shoot]);

  const begin = async () => {
    if (code === null) return;
    setBusy(true);
    setProblem(null);
    let media: MediaStream;
    try {
      if (navigator.mediaDevices === undefined && given?.camera === undefined) throw new Error("no camera");
      media = await deps.camera();
    } catch (error) {
      setProblem((error as { name?: string }).name === "NotAllowedError" ? "denied" : "no_camera");
      setBusy(false);
      return;
    }
    let current = session;
    if (current === null) {
      try {
        const claimed = await deps.client.claimEye(code, deviceIdOf(deps.storage));
        current = { code, eyeToken: claimed.eyeToken, everySeconds: claimed.everySeconds, endsAt: claimed.endsAt, title: claimed.title, ...(claimed.test === true ? { test: true as const } : {}), roomDone: 0, placed: false };
      } catch (error) {
        media.getTracks().forEach((t) => t.stop());
        setBusy(false);
        if (error instanceof ApiError && (error.status === 404 || error.status === 400)) setEnded("invalid");
        else setProblem(error instanceof ApiError && error.status === 429 ? "busy" : "offline");
        return;
      }
      setSession(current);
    }
    tokenRef.current = current.eyeToken;
    setStream(media);
    setBusy(false);
  };

  const roomShot = async () => {
    if (session === null) return;
    setBusy(true);
    setProblem(null);
    const shot = await shoot("room");
    if (shot === "pending") setProblem("unconfirmed");
    else if (shot) setSession({ ...session, roomDone: session.roomDone + 1 });
    setBusy(false);
  };

  const enter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const typed = String(new FormData(event.currentTarget).get("code") ?? "").trim();
    if (typed === "") return;
    window.history.replaceState(null, "", `/eye/${encodeURIComponent(typed)}`);
    setCode(typed);
    setEnded(null);
    setSessionState(loadSession(deps.storage, typed));
  };

  // A job's test at Maximum uses the same page (docs/HIRE-V2.md §10 M4); which it is, the claim says.
  const what = session?.test === true ? "test" : "contest";

  const view = (() => {
    if (ended !== null) {
      const { title, body } = ENDED[ended];
      return (
        <>
          <h1 id="eye-title">{title}</h1>
          <p>{body}</p>
          {ended === "invalid" || ended === "unlinked" || ended === "expired" ? (
            <form className="eye-form" onSubmit={enter}>
              <CodeField />
              <button type="submit">Pair with this code</button>
            </form>
          ) : null}
        </>
      );
    }
    if (code === null) {
      return (
        <>
          <h1 id="eye-title">Pair this phone</h1>
          <p>Type the code your laptop shows, or scan its QR code with this phone's camera.</p>
          <form className="eye-form" onSubmit={enter}>
            <CodeField />
            <button type="submit">Continue</button>
          </form>
        </>
      );
    }
    if (session === null || stream === null) {
      return (
        <>
          <h1 id="eye-title">{session === null ? "Use this phone as a second camera" : "Turn the camera back on"}</h1>
          <p>
            For your contest or test it watches your desk: you from the side, the laptop's screen, the keyboard and your hands. It sends a photo every half minute or so
            to its reviewers. Nothing else on this phone is seen.
          </p>
          <p className="eye-muted">
            Code <span className="eye-code">{code}</span>
          </p>
          <button type="button" className="eye-main" onClick={() => void begin()} disabled={busy}>
            {busy ? "Pairing…" : session === null ? "Allow camera and pair" : "Turn the camera on"}
          </button>
        </>
      );
    }
    if (session.roomDone < ROOM_SHOTS) {
      const n = session.roomDone + 1;
      return (
        <>
          <h1 id="eye-title">Show the room</h1>
          <p>
            Hold the phone up and take four photos, turning a quarter each time. Photo {n} of {ROOM_SHOTS}: the wall {TURNS[session.roomDone]}.
          </p>
          <p className="eye-muted">First, on the laptop, say yes when it asks whether this phone is yours: photos are taken only after that.</p>
          <button type="button" className="eye-main" onClick={() => void roomShot()} disabled={busy}>
            {busy ? "Sending…" : `Take photo ${n} of ${ROOM_SHOTS}`}
          </button>
        </>
      );
    }
    if (!session.placed) {
      return (
        <>
          <h1 id="eye-title">Place the phone</h1>
          <Guide />
          <ul className="eye-list">
            <li>About 1 to 1.5 m away, to your side, at an angle.</li>
            <li>Turned sideways (landscape), steady against something.</li>
            <li>In the picture: you from the side, the laptop's screen, the keyboard and your hands.</li>
            <li>Plugged in to charge, if you can.</li>
          </ul>
          <button type="button" className="eye-main" onClick={() => setSession({ ...session, placed: true })}>
            It is in place
          </button>
        </>
      );
    }
    return (
      <>
        <h1 id="eye-title">Watching your desk</h1>
        <p className="eye-big">Do not touch the phone until the {what} ends.</p>
        {/* Its clock ticks every second: not read out each time (the card's other changes are). */}
        <dl className="eye-facts" aria-live="off">
          <div>
            <dt>Last photo</dt>
            <dd>{ago(lastPhotoAt, now)}</dd>
          </div>
          <div>
            <dt>Connection</dt>
            <dd>{online ? "Online" : "Offline"}</dd>
          </div>
          <div>
            <dt>Battery</dt>
            <dd>{battery === null ? "Not shown by this browser" : `${Math.round(battery.level * 100)}%${battery.charging ? ", charging" : ""}`}</dd>
          </div>
          <div>
            <dt>{what === "test" ? "Test" : "Contest"}</dt>
            <dd>{session.title}</dd>
          </div>
        </dl>
        {battery !== null && !battery.charging && battery.level < BATTERY_LOW ? (
          <p className="eye-problem" role="alert">
            The battery is low. Plug the phone in without moving it, if you can.
          </p>
        ) : null}
      </>
    );
  })();

  return (
    <main className="eye" data-theme="dark">
      <header className="eye-head">
        <span className="eye-brand">
          <Name />
          <span className="visually-hidden">Parikshaa</span>
        </span>
        <span>Phone camera</span>
      </header>
      {ended === null && (!online || waiting > 0) && session !== null ? (
        <p className="eye-banner" role="status">
          {online ? "Sending" : "Offline: photos are kept on this phone and sent when the connection is back"}
          {waiting > 0 ? ` (${waiting} waiting)` : ""}.
        </p>
      ) : null}
      <section className="eye-card" aria-labelledby="eye-title" aria-live="polite">
        {view}
        {problem === null ? null : (
          <p className="eye-problem" role="alert">
            {PROBLEM[problem]}
          </p>
        )}
      </section>
      {stream !== null && ended === null ? (
        <video ref={videoRef} className={everySeconds === null ? "eye-video" : "eye-video small"} aria-label="What the phone's camera sees" playsInline muted autoPlay />
      ) : null}
    </main>
  );
}

function CodeField() {
  return (
    <label className="eye-field">
      Code
      <input name="code" autoComplete="off" autoCapitalize="characters" spellCheck={false} inputMode="text" placeholder="ABCD-EFGHJ-KMNPQ" required />
    </label>
  );
}

/** Seen from above: the desk, the laptop, the candidate, and the phone off to their side at an angle. */
function Guide() {
  return (
    <svg className="eye-guide" viewBox="0 0 160 100" aria-hidden="true">
      <rect x="40" y="30" width="80" height="40" rx="3" className="desk" />
      <rect x="62" y="36" width="36" height="16" rx="2" className="laptop" />
      <circle cx="80" cy="84" r="9" className="you" />
      <rect x="138" y="80" width="8" height="14" rx="2" className="phone" transform="rotate(-45 142 87)" />
      <path d="M136 82 L96 50" className="ray" />
    </svg>
  );
}
