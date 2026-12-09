import { useCallback, useEffect, useRef, useState } from "react";
import { BEAT_EVERY_MS, type ProctoringPolicy } from "@parikshaa/core/browser";
import { openCamera, type Camera } from "../camera.ts";
import { extendedDisplay, onDisplaysChange, shareScreen, type ScreenShare } from "../screen.ts";
import type { PageEvent, ProctorTransport, SendOptions } from "../proctor/transport.ts";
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
 * the camera stopping, the beat every 15 s that carries warnings, pauses and the board's version back). Its only
 * events are the full screen's own (exits, returns, the automatic submit) and the network's, so what the overlay counts
 * is what the server counts (core `countedExit`). Wiring C2 means returning a ProctorView from `useStrictProctoring`
 * and calling it in ContestLive.tsx in place of this one: nothing else on the pages changes.
 *
 * Lane C2's `useStrictProctoring(transport, policy, phase, options)` gives the same facts by other names; the view is
 * then: `fullscreen` = !(strict.fullscreen?.show ?? false), `exits` = strict.fullscreen?.counted ?? 0, `screenShare` =
 * strict.screenShared === null ? "not_needed" : on/off, `camera` likewise from strict.cameraOn, `secondScreen` and
 * `online` as they are, `beat` = the last answer its `onAnswer` gave, `reshare` = strict.shareAgain() resolving to
 * null, `restartCamera` = strict.restartCamera, `expectExit` as it is, `allowPaste` = strict.noteCopy, `report(events)`
 * = strict.report(kind, detail) for each. Its `onAutoSubmit` is left out: the workspace submits at the limit itself.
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
  /** Send events now (an automatic submit, say). */
  report(events: readonly PageEvent[]): void;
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
}

/** The transport from the contest client: events, photos, screen pictures and the beat, with the tab's device id. */
export function contestTransport(client: ContestClient): ProctorTransport {
  return {
    events: (events: readonly PageEvent[], options: SendOptions = {}) => client.proctorEvents(events, options),
    snapshot: (image: string) => client.snapshot(image),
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

const inFullscreen = () => typeof document !== "undefined" && document.fullscreenElement != null;

/** The page's own minimum, until lane C2's detectors are wired (see the module's note). */
export function usePageProctor({ transport, policy, media, phase, deviceId, letter, eye }: ProctorOptions): ProctorView {
  const [fullscreen, setFullscreen] = useState(inFullscreen);
  const [exits, setExits] = useState(0);
  const [screenShare, setScreenShare] = useState<ProctorView["screenShare"]>(policy.screenShare === true ? (media.screen === null ? "off" : "on") : "not_needed");
  const [camera, setCamera] = useState<ProctorView["camera"]>(needsCamera(policy) ? (media.camera === null ? "off" : "on") : "not_needed");
  const [secondScreen, setSecondScreen] = useState(extendedDisplay);
  const [browserOnline, setBrowserOnline] = useState(() => typeof navigator === "undefined" || navigator.onLine !== false);
  const [failures, setFailures] = useState(0);
  const [beat, setBeat] = useState<BeatAnswer | null>(null);
  const expectedUntil = useRef(0);
  const leftAt = useRef<number | null>(null);
  const counted = useRef(0);
  const live = phase === "live";

  const report = useCallback(
    (events: readonly PageEvent[]) => {
      if (transport === null || events.length === 0) return;
      void transport.events(events).catch(() => undefined);
    },
    [transport],
  );

  // Full screen: every exit is reported; one the page expected is marked so, and not counted (core countedExit).
  useEffect(() => {
    const onChange = () => {
      const now = inFullscreen();
      setFullscreen(now);
      if (!live) return;
      if (!now) {
        const expected = Date.now() < expectedUntil.current;
        leftAt.current = Date.now();
        if (!expected) {
          counted.current += 1;
          setExits(counted.current);
        }
        report([{ kind: "fullscreen_exit", clientAt: Date.now(), detail: expected ? { n: counted.current, expected: true } : { n: counted.current } }]);
      } else if (leftAt.current !== null) {
        report([{ kind: "fullscreen_return", clientAt: Date.now(), detail: { awayMs: Date.now() - leftAt.current } }]);
        leftAt.current = null;
      }
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, [live, report]);

  // The share and the camera stopping (the browser's "Stop sharing", a camera unplugged).
  useEffect(() => {
    if (policy.screenShare === true) setScreenShare(media.screen === null ? "off" : "on");
    media.screen?.onEnded(() => setScreenShare("off"));
  }, [media.screen, policy.screenShare]);
  useEffect(() => {
    if (needsCamera(policy)) setCamera(media.camera === null ? "off" : "on");
    media.camera?.onEnded(() => setCamera("off"));
  }, [media.camera, policy]);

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

  // The beat: what the page sees, every 15 s, and back what the server says (§6.7).
  const status = useRef<BeatStatus>(statusNow(deviceId, screenShare, camera, eye, browserOnline, letter));
  status.current = statusNow(deviceId, screenShare, camera, eye, browserOnline, letter);
  useEffect(() => {
    if (transport === null || phase === "done") return;
    let stopped = false;
    const send = () =>
      transport.beat(status.current).then(
        (answer) => {
          if (stopped) return;
          setBeat(answer);
          setFailures(0);
        },
        () => !stopped && setFailures((n) => n + 1),
      );
    void send();
    const timer = setInterval(() => void send(), BEAT_EVERY_MS);
    return () => {
      stopped = true;
      clearInterval(timer);
    };
  }, [transport, phase]);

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
    report([
      { kind: "offline", clientAt: Date.now() - awayMs, detail: { awayMs } },
      { kind: "online", clientAt: Date.now(), detail: { awayMs } },
    ]);
  }, [online, report]);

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
      media.screen.onEnded(() => setScreenShare("off"));
      return true;
    } catch {
      return false;
    }
  }, [media]);

  const restartCamera = useCallback(async () => {
    expectedUntil.current = Date.now() + EXPECT_MS;
    try {
      media.camera?.stop();
      media.camera = await openCamera();
      setCamera("on");
      media.camera.onEnded(() => setCamera("off"));
      return true;
    } catch {
      return false;
    }
  }, [media]);

  const expectExit = useCallback(() => {
    expectedUntil.current = Date.now() + EXPECT_MS;
  }, []);

  const allowPaste = useCallback(() => undefined, []);

  return { fullscreen, exits, screenShare, camera, secondScreen, online, beat, enterFullscreen, reshare, restartCamera, expectExit, allowPaste, report };
}

/**
 * The system check's face test (§2.1 step 3): load the face model and count the faces in the camera's picture. Lane
 * C2's face-model.ts fills it when wired; until then the check says the face check is checked in the lobby.
 */
export type FaceProbe = (video: HTMLVideoElement) => Promise<{ readonly loaded: boolean; readonly faces: number }>;
export const faceProbe: FaceProbe | null = null;

/** Whether a policy keeps the camera on (a photo ID, photos, the face check). */
export const needsCamera = (policy: ProctoringPolicy): boolean => policy.identity === true || (policy.snapshotEverySeconds ?? null) !== null || policy.faceCheck === true;

function statusNow(deviceId: string, screenShare: ProctorView["screenShare"], camera: ProctorView["camera"], eye: BeatStatus["eye"], online: boolean, letter: string | null): BeatStatus {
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
    queued: 0,
    letter,
  };
}
