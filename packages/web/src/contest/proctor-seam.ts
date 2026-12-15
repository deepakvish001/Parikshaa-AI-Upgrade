import { useCallback, useEffect, useRef, useState } from "react";
import { BEAT_EVERY_MS, type ProctoringPolicy } from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import { openCamera, type Camera } from "../camera.ts";
import { extendedDisplay, onDisplaysChange, shareScreen, type ScreenShare } from "../screen.ts";
import { probeFace } from "../proctor/face.ts";
import type { PageEvent, ProctorTransport, SendOptions, SnapshotOptions } from "../proctor/transport.ts";
import { useStrictProctoring } from "../proctor/useStrictProctoring.ts";
import type { BeatAnswer, BeatStatus, ContestClient, ScreenSnapshot } from "./client.ts";
import { syncClock } from "./time.ts";

/**
 * Where the contest's pages meet its proctoring (docs/learn/CONTEST.md §6): the transport the detectors send through,
 * filled from the contest client (lane C3), and what the pages need to know back from the proctoring, as a
 * {@link ProctorView}: whether the page is in full screen and how many exits counted, whether the screen share and
 * camera still run, a second screen, the network, and the server's last beat.
 *
 * The detectors themselves are lane C2's (`proctor/*`, `useStrictProctoring`). Until they are wired in, the contest
 * page runs {@link usePageProctor}: the least the pages cannot do without (full screen and its overlay, the share and
 * the camera stopping, the beat every 15 s that carries warnings, pauses and the board's version back). Its events are
 * full screen's (exits, returns; leaving the workspace, a reload and the automatic submit among them), the share's and
 * the camera's stopping and starting, and the network's, so what the overlay counts is what the server counts (core
 * `countedExit`). The exits counted are kept on the device under the attempt, and an event the network did not take
 * waits there too until it goes (§6.7), with the keys and shapes lane C2 uses. It takes no photo, no picture of the
 * screen and no look at the face, and guards no paste: a contest that asks for one of those does not open here
 * ({@link seamGaps}). Wiring C2 means returning a ProctorView from `useStrictProctoring` and calling it in
 * ContestLive.tsx in place of this one, and dropping the `seamGaps` block there: nothing else on the pages changes.
 *
 * Lane C2's `useStrictProctoring(transport, policy, phase, options)` gives the same facts by other names; the view is
 * then: `fullscreen` = !(strict.fullscreen?.show ?? false), `exits` = strict.fullscreen?.counted ?? 0, `screenShare` =
 * strict.screenShared === null ? "not_needed" : on/off, `camera` likewise from strict.cameraOn, `secondScreen` and
 * `online` as they are, `beat` = the last answer its `onAnswer` gave, `reshare` = strict.shareAgain() resolving to
 * null, `restartCamera` = strict.restartCamera, `expectExit` as it is, `allowPaste` = strict.noteCopy, `report(events)`
 * = strict.report(kind, detail) for each, `flush` = strict.flush. `leave` and `closed` have no match there yet: its
 * full-screen watch counts a leaving on the next load instead (its memory says full screen, the page is out of it), and
 * keeps the count after a submit. Its `onAutoSubmit` is left out: ContestLive submits at the limit itself.
 *
 * Everything here is the page's own report, which a changed browser could forge; the server keeps its own observations
 * apart, and a person weighs all of it.
 */

/** The streams the lobby starts and the contest keeps: the camera, the shared screen, the microphone. */
export interface ContestMedia {
  camera: Camera | null;
  screen: ScreenShare | null;
  mic: MediaStream | null;
}

export const noMedia = (): ContestMedia => ({ camera: null, screen: null, mic: null });

export interface ProctorView {
  /** The page is in full screen now. */
  readonly fullscreen: boolean;
  /** Exits from full screen that count (not those the page expected: a permission prompt, the share picker). */
  readonly exits: number;
  /** The share of the whole screen, where the policy asks for it. */
  readonly screenShare: "on" | "off" | "not_needed";
  readonly camera: "on" | "off" | "not_needed";
  /** A second screen is connected, where the browser can tell. */
  readonly secondScreen: boolean;
  /** The network: the browser's word, and the beat getting through. */
  readonly online: boolean;
  /** The server's last answer to a beat; null before the first. */
  readonly beat: BeatAnswer | null;
  /** Ask for full screen again: needs the learner's click. False where the browser refused. */
  enterFullscreen(): Promise<boolean>;
  /** Share the whole screen again after it stopped. False where it was refused or a window was chosen. */
  reshare(): Promise<boolean>;
  /** Turn the camera on again after it stopped. False where it is still not available. */
  restartCamera(): Promise<boolean>;
  /** The next exit from full screen is the page's own doing (a prompt it opens): it is reported, not counted. */
  expectExit(reason: string): void;
  /** Text the page itself put on the clipboard (a sample's Copy button): pasting it back is not from outside. */
  allowPaste(text: string): void;
  /** Send events now. What the network does not take waits on the device (§6.7); what the server refuses is dropped. */
  report(events: readonly PageEvent[]): Promise<void>;
  /**
   * Send every event that waits (in flight, or kept on the device), for at most 5 s: awaited before a submit, since the
   * server refuses events on a submitted attempt. True when all went; what could not go stays on the device.
   */
  flush(): Promise<boolean>;
  /**
   * The learner leaves the live workspace on purpose (Leave, or Back answered so). Out of full screen, that is an exit
   * like any other: counted, never expected, and reported before the page goes. The exits counted after it.
   */
  leave(): Promise<number>;
  /**
   * The attempt is submitted (Finish, at the limit, the time up): nothing more counts, and the count kept on the device
   * is let go, so an attempt an invigilator reopens is not submitted again at once by what the last load counted.
   */
  closed(): void;
}

export interface ProctorOptions {
  readonly transport: ProctorTransport | null;
  readonly policy: ProctoringPolicy;
  readonly media: ContestMedia;
  /** In the lobby the page beats and keeps its streams; live, it also holds full screen to account. */
  readonly phase: "lobby" | "live" | "done";
  readonly deviceId: string;
  /** The problem open on the screen, for the wall. */
  readonly letter: string | null;
  /** What the page knows of the phone, for the beat. */
  readonly eye: BeatStatus["eye"];
  /** The attempt: the exits counted, and the events that wait, are kept on the device under it across a reload. */
  readonly attemptId: string | null;
  /** Where they are kept: `localStorage` when left out; null keeps them in memory only. */
  readonly storage?: Storage | null;
}

/** The transport from the contest client: events, photos, screen pictures and the beat, with the tab's device id. */
export function contestTransport(client: ContestClient): ProctorTransport {
  return {
    events: (events: readonly PageEvent[], options: SendOptions = {}) => client.proctorEvents(events, options),
    snapshot: (image: string, options: SnapshotOptions = {}) => client.snapshot(image, options.trigger),
    screenSnapshot: (shot: ScreenSnapshot) => client.screenSnapshot(shot),
    beat: async (status: BeatStatus) => {
      const sent = Date.now();
      const answer = await client.beat(status);
      syncClock(answer.now, sent + (Date.now() - sent) / 2);
      return answer;
    },
  };
}

/** How long after `expectExit` an exit is the page's own (§6.2: the share picker, a permission prompt). */
const EXPECT_MS = 5_000;
/** Two beats that fail in a row: the page says it is offline (§6.7). */
const OFFLINE_AFTER = 2;
/** Events kept on the device at most (§6.7), and sent at most this many a request. */
export const QUEUE_MAX = 500;
const BATCH = 50;
/** How long a submit waits for the events still to go, and Leave for its exit. */
const FLUSH_MS = 5_000;
const LEAVE_MS = 3_000;

const inFullscreen = () => typeof document !== "undefined" && document.fullscreenElement != null;

/** What a reload must not forget (the same key and shape as lane C2's fullscreen.ts): the exits, and full screen. */
interface ExitMemory {
  readonly counted: number;
  readonly inFullscreen: boolean;
}

const exitsKey = (attemptId: string) => `parikshaa.contest.${attemptId}.fullscreen`;
/** The events that wait (lane C2's event-queue.ts key). */
export const queueKey = (attemptId: string) => `parikshaa.contest.${attemptId}.events`;

function loadExits(storage: Storage | null, attemptId: string): ExitMemory | null {
  try {
    const value = JSON.parse(storage?.getItem(exitsKey(attemptId)) ?? "null") as Partial<ExitMemory> | null;
    return value !== null && Number.isInteger(value.counted) && (value.counted ?? -1) >= 0 && typeof value.inFullscreen === "boolean" ? { counted: value.counted!, inFullscreen: value.inFullscreen } : null;
  } catch {
    return null;
  }
}

function saveExits(storage: Storage | null, attemptId: string, memory: ExitMemory): void {
  try {
    storage?.setItem(exitsKey(attemptId), JSON.stringify(memory));
  } catch {
    // Full or refused: the server counts the same exits.
  }
}

function loadQueue(storage: Storage | null, attemptId: string): PageEvent[] {
  try {
    const value: unknown = JSON.parse(storage?.getItem(queueKey(attemptId)) ?? "[]");
    return Array.isArray(value) ? (value as PageEvent[]).filter((e) => typeof e?.kind === "string" && typeof e.clientAt === "number").slice(-QUEUE_MAX) : [];
  } catch {
    return [];
  }
}

function saveQueue(storage: Storage | null, attemptId: string, events: readonly PageEvent[]): void {
  try {
    if (events.length === 0) storage?.removeItem(queueKey(attemptId));
    else storage?.setItem(queueKey(attemptId), JSON.stringify(events.slice(-QUEUE_MAX)));
  } catch {
    // Full or refused: these go when the network does.
  }
}

/** A send that failed on the way (no network, the server down or busy) is kept; one the server refused is not. */
const keepable = (error: unknown): boolean => !(error instanceof ApiError) || error.status >= 500 || error.status === 429;

const localStore = (): Storage | null => {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null;
  }
};

/** The page's own minimum, until lane C2's detectors are wired (see the module's note). */
export function usePageProctor({ transport, policy, media, phase, deviceId, letter, eye, attemptId, storage: given }: ProctorOptions): ProctorView {
  const storage = given === undefined ? localStore() : given;
  const counted = useRef<number | null>(null);
  counted.current ??= attemptId === null ? 0 : (loadExits(storage, attemptId)?.counted ?? 0);
  const [fullscreen, setFullscreen] = useState(inFullscreen);
  const [exits, setExits] = useState(counted.current);
  const [screenShare, setScreenShare] = useState<ProctorView["screenShare"]>(policy.screenShare === true ? (media.screen === null ? "off" : "on") : "not_needed");
  const [camera, setCamera] = useState<ProctorView["camera"]>(needsCamera(policy) ? (media.camera === null ? "off" : "on") : "not_needed");
  const [secondScreen, setSecondScreen] = useState(extendedDisplay);
  const [browserOnline, setBrowserOnline] = useState(() => typeof navigator === "undefined" || navigator.onLine !== false);
  const [failures, setFailures] = useState(0);
  const [beat, setBeat] = useState<BeatAnswer | null>(null);
  const [queued, setQueued] = useState(() => (attemptId === null ? 0 : loadQueue(storage, attemptId).length));
  const expectedUntil = useRef(0);
  const leftAt = useRef<number | null>(null);
  const leaving = useRef(false);
  const isClosed = useRef(false);
  const live = phase === "live";
  const liveRef = useRef(live);
  liveRef.current = live;
  const transportRef = useRef(transport);
  transportRef.current = transport;
  const attemptRef = useRef(attemptId);
  attemptRef.current = attemptId;
  const inflight = useRef(new Set<Promise<void>>());
  const draining = useRef<Promise<boolean> | null>(null);

  const remember = useCallback(
    (inFull: boolean) => {
      const id = attemptRef.current;
      if (id !== null) saveExits(storage, id, { counted: counted.current ?? 0, inFullscreen: inFull });
    },
    [storage],
  );

  const keep = useCallback(
    (events: readonly PageEvent[]) => {
      const id = attemptRef.current;
      if (id === null) return;
      const all = [...loadQueue(storage, id), ...events].slice(-QUEUE_MAX);
      saveQueue(storage, id, all);
      setQueued(all.length);
    },
    [storage],
  );

  const report = useCallback(
    (events: readonly PageEvent[]): Promise<void> => {
      if (events.length === 0) return Promise.resolve();
      const t = transportRef.current;
      if (t === null) {
        keep(events);
        return Promise.resolve();
      }
      const sending = t.events(events).then(
        () => undefined,
        (error: unknown) => {
          if (keepable(error)) keep(events);
        },
      );
      inflight.current.add(sending);
      void sending.finally(() => inflight.current.delete(sending));
      return sending;
    },
    [keep],
  );

  /** Send what waits on the device, oldest first, until it is empty or the network fails again. */
  const drain = useCallback((): Promise<boolean> => {
    if (draining.current !== null) return draining.current;
    const run = (async () => {
      const id = attemptRef.current;
      const t = transportRef.current;
      if (id === null) return true;
      if (t === null) return loadQueue(storage, id).length === 0;
      for (;;) {
        const waiting = loadQueue(storage, id);
        if (waiting.length === 0) return true;
        const batch = waiting.slice(0, BATCH);
        try {
          await t.events(batch);
        } catch (error) {
          if (keepable(error)) return false;
        }
        // Sent, or refused (never sent again): off the device. What was kept meanwhile is behind it.
        const rest = loadQueue(storage, id).slice(batch.length);
        saveQueue(storage, id, rest);
        setQueued(rest.length);
      }
    })().finally(() => {
      draining.current = null;
    });
    draining.current = run;
    return run;
  }, [storage]);

  const flush = useCallback(async (): Promise<boolean> => {
    const all = (async () => {
      await Promise.allSettled([...inflight.current]);
      return drain();
    })();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const late = new Promise<boolean>((resolve) => (timer = setTimeout(() => resolve(false), FLUSH_MS)));
    try {
      return await Promise.race([all, late]);
    } finally {
      clearTimeout(timer);
    }
  }, [drain]);

  // What the last load of this attempt left (lane C2's rule): a page that load left in full screen, found out of it now
  // (a reload, the tab closed, the contest opened in another tab), was left like any other exit.
  useEffect(() => {
    if (attemptId === null) return;
    const memory = loadExits(storage, attemptId);
    counted.current = memory?.counted ?? 0;
    if (memory?.inFullscreen === true && !inFullscreen()) {
      counted.current += 1;
      saveExits(storage, attemptId, { counted: counted.current, inFullscreen: false });
      void report([{ kind: "fullscreen_exit", clientAt: Date.now(), detail: { n: counted.current, how: "reload" } }]);
    }
    setExits(counted.current);
  }, [attemptId, storage, report]);

  const closed = useCallback(() => {
    isClosed.current = true;
    counted.current = 0;
    const id = attemptRef.current;
    if (id !== null) saveExits(storage, id, { counted: 0, inFullscreen: false });
  }, [storage]);

  // Live, the page remembers being in full screen; done, it lets the count go (a closed attempt has nothing to count).
  useEffect(() => {
    if (phase === "done") closed();
    else if (live) remember(inFullscreen());
  }, [live, phase, remember, closed]);

  // Full screen: every exit is reported; one the page expected is marked so, and not counted (core countedExit).
  useEffect(() => {
    const onChange = () => {
      const now = inFullscreen();
      setFullscreen(now);
      if (!live || leaving.current || isClosed.current) return;
      if (!now) {
        const expected = Date.now() < expectedUntil.current;
        leftAt.current = Date.now();
        if (!expected) {
          counted.current = (counted.current ?? 0) + 1;
          setExits(counted.current);
        }
        remember(false);
        void report([{ kind: "fullscreen_exit", clientAt: Date.now(), detail: expected ? { n: counted.current ?? 0, expected: true } : { n: counted.current ?? 0 } }]);
      } else {
        remember(true);
        if (leftAt.current !== null) {
          void report([{ kind: "fullscreen_return", clientAt: Date.now(), detail: { awayMs: Date.now() - leftAt.current } }]);
          leftAt.current = null;
        }
      }
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, [live, report, remember]);

  const leave = useCallback(async (): Promise<number> => {
    if (!liveRef.current || isClosed.current || !inFullscreen()) return counted.current ?? 0;
    leaving.current = true;
    counted.current = (counted.current ?? 0) + 1;
    setExits(counted.current);
    remember(false);
    const n = counted.current;
    // At most a moment: a slow network keeps it in flight, and one that fails keeps it on the device.
    let timer: ReturnType<typeof setTimeout> | undefined;
    await Promise.race([report([{ kind: "fullscreen_exit", clientAt: Date.now(), detail: { n, how: "leave" } }]), new Promise<void>((resolve) => (timer = setTimeout(resolve, LEAVE_MS)))]);
    clearTimeout(timer);
    return n;
  }, [remember, report]);

  // The share and the camera stopping (the browser's "Stop sharing", a camera unplugged): blocked, and reported while
  // live (§6.2). Each stream is watched once, however often the page draws.
  const watched = useRef(new WeakSet<object>());
  const watchShare = useCallback(
    (share: ScreenShare | null) => {
      if (share === null || watched.current.has(share)) return;
      watched.current.add(share);
      share.onEnded(() => {
        setScreenShare("off");
        if (liveRef.current) void report([{ kind: "screen_share_off", clientAt: Date.now() }]);
      });
    },
    [report],
  );
  const watchCamera = useCallback(
    (cam: Camera | null) => {
      if (cam === null || watched.current.has(cam)) return;
      watched.current.add(cam);
      cam.onEnded(() => {
        setCamera("off");
        if (liveRef.current) void report([{ kind: "camera_off", clientAt: Date.now() }]);
      });
    },
    [report],
  );
  useEffect(() => {
    if (policy.screenShare === true) setScreenShare(media.screen === null ? "off" : "on");
    watchShare(media.screen);
  }, [media.screen, policy.screenShare, watchShare]);
  useEffect(() => {
    if (needsCamera(policy)) setCamera(media.camera === null ? "off" : "on");
    watchCamera(media.camera);
  }, [media.camera, policy, watchCamera]);

  useEffect(() => onDisplaysChange(() => setSecondScreen(extendedDisplay())), []);

  useEffect(() => {
    const on = () => setBrowserOnline(true);
    const off = () => setBrowserOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);

  // What waits on the device goes as soon as it can: on opening, and when the network is back.
  useEffect(() => {
    if (transport !== null && attemptId !== null) void drain();
  }, [transport, attemptId, drain]);

  // The beat: what the page sees, every 15 s, and back what the server says (§6.7).
  const status = useRef<BeatStatus>(statusNow(deviceId, screenShare, camera, eye, browserOnline, letter, queued));
  status.current = statusNow(deviceId, screenShare, camera, eye, browserOnline, letter, queued);
  useEffect(() => {
    if (transport === null || phase === "done") return;
    let stopped = false;
    const send = () =>
      transport.beat(status.current).then(
        (answer) => {
          if (stopped) return;
          setBeat(answer);
          setFailures(0);
          if (status.current.queued > 0) void drain();
        },
        () => !stopped && setFailures((n) => n + 1),
      );
    void send();
    const timer = setInterval(() => void send(), BEAT_EVERY_MS);
    return () => {
      stopped = true;
      clearInterval(timer);
    };
  }, [transport, phase, drain]);

  const online = browserOnline && failures < OFFLINE_AFTER;
  const offlineSince = useRef<number | null>(null);
  useEffect(() => {
    if (!online) {
      offlineSince.current ??= Date.now();
      return;
    }
    if (offlineSince.current === null) return;
    // Shown to a reviewer only as the page's word: the server's own beat gap is what counts (§6.7).
    const awayMs = Date.now() - offlineSince.current;
    offlineSince.current = null;
    void report([
      { kind: "offline", clientAt: Date.now() - awayMs, detail: { awayMs } },
      { kind: "online", clientAt: Date.now(), detail: { awayMs } },
    ]);
    void drain();
  }, [online, report, drain]);

  const enterFullscreen = useCallback(async () => {
    try {
      await document.documentElement.requestFullscreen?.({ navigationUI: "hide" });
      const locked = (navigator as Navigator & { keyboard?: { lock?: (keys: string[]) => Promise<void> } }).keyboard;
      await locked?.lock?.(["Escape"]).catch(() => undefined);
      return inFullscreen();
    } catch {
      return false;
    }
  }, []);

  const reshare = useCallback(async () => {
    expectedUntil.current = Date.now() + EXPECT_MS;
    try {
      media.screen = await shareScreen();
      setScreenShare("on");
      watchShare(media.screen);
      if (liveRef.current) void report([{ kind: "screen_share_on", clientAt: Date.now() }]);
      return true;
    } catch {
      return false;
    }
  }, [media, watchShare, report]);

  const restartCamera = useCallback(async () => {
    expectedUntil.current = Date.now() + EXPECT_MS;
    try {
      media.camera?.stop();
      media.camera = await openCamera();
      setCamera("on");
      watchCamera(media.camera);
      if (liveRef.current) void report([{ kind: "camera_on", clientAt: Date.now() }]);
      return true;
    } catch {
      return false;
    }
  }, [media, watchCamera, report]);

  const expectExit = useCallback(() => {
    expectedUntil.current = Date.now() + EXPECT_MS;
  }, []);

  const allowPaste = useCallback(() => undefined, []);

  return { fullscreen, exits, screenShare, camera, secondScreen, online, beat, enterFullscreen, reshare, restartCamera, expectExit, allowPaste, report, flush, leave, closed };
}

/**
 * The system check's face test (§2.1 step 3): load the face model and count the faces in the camera's picture. Lane
 * C2's face-model.ts fills it when wired; until then the check says it is not available on this site yet.
 */
export type FaceProbe = (video: HTMLVideoElement) => Promise<{ readonly loaded: boolean; readonly faces: number }>;
/** Lane C2's probe (proctor/face.ts): the face model loads only when it is called (its chunk is lazy). */
export const faceProbe: FaceProbe | null = (video) => probeFace(video);

/** Whether a policy keeps the camera on (a photo ID, photos, the face check). */
export const needsCamera = (policy: ProctoringPolicy): boolean => policy.identity === true || (policy.snapshotEverySeconds ?? null) !== null || policy.faceCheck === true;

function statusNow(deviceId: string, screenShare: ProctorView["screenShare"], camera: ProctorView["camera"], eye: BeatStatus["eye"], online: boolean, letter: string | null, queued: number): BeatStatus {
  return {
    deviceId,
    visible: typeof document === "undefined" || document.visibilityState !== "hidden",
    focus: typeof document === "undefined" || document.hasFocus(),
    fullscreen: inFullscreen(),
    screenShare: screenShare === "on",
    cameraOn: camera === "on",
    face: null,
    eye,
    online,
    queued,
    letter,
  };
}

/** What the contest's page tells the proctoring beyond {@link ProctorOptions}. */
export interface ContestProctorOptions extends ProctorOptions {
  /** The server refused a beat, events or a photo: `session_superseded`, `disqualified`, a token gone (ContestLive). */
  readonly onRefused?: (error: unknown) => void;
}

/**
 * The contest page's proctoring: lane C2's detectors (`useStrictProctoring`: full screen, focus, clipboard, keys,
 * developer tools, the webcam's photos and face check, the shared screen and its pictures, a second screen, sound, the
 * beat and the event queue), as the {@link ProctorView} the pages read. Only what the contest's policy asks for runs.
 *
 * Two acts are the page's own here. `leave` leaves full screen the way a learner would, so C2's watch counts and
 * reports it, and sends what waits before the page goes. `closed` lets the exits kept on the device go once the attempt
 * is submitted, so an attempt an invigilator reopens starts from the server's count, not from the last load's. The
 * automatic submit at the limit stays ContestLive's, as it was with {@link usePageProctor}.
 */
export function useContestProctor(options: ContestProctorOptions): ProctorView {
  const { transport, policy, media, phase, deviceId, letter, eye, attemptId, onRefused } = options;
  const storage = options.storage === undefined ? localStore() : options.storage;
  const [beat, setBeat] = useState<BeatAnswer | null>(null);
  const strict = useStrictProctoring(attemptId === null ? null : transport, policy, phase, {
    attemptId: attemptId ?? "",
    deviceId,
    camera: media.camera,
    share: media.screen,
    letter,
    eye,
    storage,
    onAnswer: setBeat,
    ...(onRefused === undefined ? {} : { onRefused }),
  });
  const latest = useRef(strict);
  latest.current = strict;
  const [, setKept] = useState(0);
  // A reload from full screen is an exit (§6.3). C2's watch runs only in the live workspace, which the learner enters
  // again from full screen: it would see the page in it and count nothing. So the load counts it here, once, and keeps
  // the count where C2's watch reads it (out of full screen now).
  const enforced = policy.fullscreen?.enforce === true;
  useEffect(() => {
    if (!enforced || attemptId === null || transport === null) return;
    const memory = loadExits(storage, attemptId);
    if (memory === null || !memory.inFullscreen || inFullscreen()) return;
    const n = memory.counted + 1;
    saveExits(storage, attemptId, { counted: n, inFullscreen: false });
    latest.current.report("fullscreen_exit", { n, how: "reload" });
    setKept(n);
  }, [enforced, attemptId, transport, storage]);
  const report = useCallback(async (events: readonly PageEvent[]) => {
    for (const e of events) latest.current.report(e.kind, e.detail);
    await latest.current.flush();
  }, []);
  const leave = useCallback(async () => {
    const before = latest.current.fullscreen?.counted ?? 0;
    // Out of full screen as a learner leaves it: C2's watch counts it, never expected, and reports it.
    const wasIn = inFullscreen();
    if (wasIn) await document.exitFullscreen?.().catch(() => undefined);
    await Promise.race([latest.current.flush(), new Promise((resolve) => setTimeout(resolve, LEAVE_MS))]);
    return wasIn ? Math.max(before + 1, latest.current.fullscreen?.counted ?? 0) : before;
  }, []);
  const closed = useCallback(() => {
    if (attemptId !== null) saveExits(storage, attemptId, { counted: 0, inFullscreen: false });
  }, [attemptId, storage]);
  // Outside the live workspace C2's watch is not running: the exits a reload kept still count (a reload in the lobby
  // that finds the limit reached submits too).
  const kept = strict.fullscreen === null && attemptId !== null ? (loadExits(storage, attemptId)?.counted ?? 0) : 0;
  return {
    fullscreen: !(strict.fullscreen?.show ?? false),
    exits: strict.fullscreen?.counted ?? kept,
    screenShare: strict.screenShared === null ? "not_needed" : strict.screenShared ? "on" : "off",
    camera: strict.cameraOn === null ? "not_needed" : strict.cameraOn ? "on" : "off",
    secondScreen: strict.secondScreen,
    online: strict.online,
    beat,
    enterFullscreen: strict.enterFullscreen,
    reshare: async () => (await strict.shareAgain()) === null,
    restartCamera: strict.restartCamera,
    expectExit: strict.expectExit,
    allowPaste: strict.noteCopy,
    report,
    flush: strict.flush,
    leave,
    closed,
  };
}
