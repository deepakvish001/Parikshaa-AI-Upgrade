import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import type { ProctoringPolicy } from "@parikshaa/core/browser";
import type { Camera } from "../camera.ts";
import type { BeatAnswer, BeatStatus, ScreenSnapshot } from "../contest/client.ts";
import { currentShare, extendedDisplay, onDisplaysChange, shareScreen, ScreenShareUnavailable, type ScreenShare } from "../screen.ts";
import { listenForVoice } from "../voice.ts";
import { startBeat, type Beat } from "./beat.ts";
import { CopyRegistry, guardClipboard } from "./clipboard.ts";
import { watchDevtools } from "./devtools.ts";
import { eventQueue, type EventQueue } from "./event-queue.ts";
import { loadFaceDetector, startFaceCheck, videoFrames, type FaceDetector, type FaceStatus } from "./face.ts";
import { watchFocus, type FocusWatch } from "./focus.ts";
import { enterFullscreen, overlayOf, watchFullscreen, type FullscreenWatch } from "./fullscreen.ts";
import { guardKeys } from "./keys.ts";
import { photoQueue } from "./photo-queue.ts";
import type { Report, Stop } from "./report.ts";
import { startScreenPhotos, type ScreenPhotos } from "./screen-snapshots.ts";
import type { ProctorTransport } from "./transport.ts";
import { startWebcam, type Webcam } from "./webcam.ts";

/**
 * A proctored contest's watching, in one hook (docs/learn/CONTEST.md §6; lane C2, for lane C3's lobby and workspace).
 *
 * The contest's policy says what runs (§6.1: Standard, Strict, Maximum, or the admin's own mix); `phase` says when:
 *
 * - "lobby" (the attempt exists, the contest has not started): the beat, the event queue, and the face model loading
 *   in the background, so nothing large arrives at the start;
 * - "live": everything the policy asks for (full screen, focus, clipboard, keys, developer tools, webcam photos and the
 *   face check, the shared screen and its pictures, a second screen, sound);
 * - "done": all stopped, the last events sent.
 *
 * Everything reported goes through `transport` (C0b's ProctorTransport, filled by the page's contest client; null
 * until the page has one, and nothing runs), the
 * photos through a small in-memory queue for a network that comes and goes. The hook returns what the page's overlays
 * need (full screen left, the share or the camera stopped, a second screen, offline) and the actions behind their
 * buttons, which must be called from a click (a browser asks for full screen, a screen or a camera only then).
 *
 * All of it is what this browser reports. A changed browser could report less; the server keeps its own checks, and
 * every finding is for a person to weigh.
 */

export type ProctorPhase = "lobby" | "live" | "done";
export type ShareProblem = "denied" | "window" | "unsupported";
export type EyeBeat = BeatStatus["eye"];

export interface StrictProctoringOptions {
  readonly attemptId: string;
  /** This tab's device id (device.ts), sent with each beat. */
  readonly deviceId: string;
  /** The workspace's root: the clipboard is guarded here. Default: the page's body. */
  readonly root?: RefObject<HTMLElement | null>;
  /** The camera the lobby opened (identity photos, the preview): the lobby stops it. */
  readonly camera?: Camera | null;
  /** The share the lobby took; default the one running (screen.ts currentShare). */
  readonly share?: ScreenShare | null;
  /** Low-bandwidth mode: smaller webcam photos, a third as often. */
  readonly lite?: boolean;
  /** The problem on screen, for the wall. */
  readonly letter?: string | null;
  /** The phone's state, as the page knows it (lane C7). */
  readonly eye?: EyeBeat;
  /** The exits from full screen reached `autoSubmitAfter`: the page submits the contest. */
  readonly onAutoSubmit?: () => void;
  /** Each beat's answer: the time, a pause, warnings, announcements, the board's version. */
  readonly onAnswer?: (answer: BeatAnswer) => void;
  /**
   * The server refused a beat, events or a photo (its error, with the status: `session_superseded` when the contest
   * moved to another device, the attempt over): the page shows what it means. What was refused is not sent again.
   */
  readonly onRefused?: (error: unknown) => void;
  readonly storage?: Storage | null;
  /** Stand-ins, for tests. */
  readonly loadDetector?: () => Promise<FaceDetector>;
  readonly openCamera?: () => Promise<Camera>;
  readonly listen?: typeof listenForVoice;
  readonly askShare?: typeof shareScreen;
}

export interface StrictProctoring {
  /** The full-screen overlay: shown when out, the exits counted, and whether the next one submits. */
  readonly fullscreen: { readonly show: boolean; readonly counted: number; readonly limit: number | null; readonly lastChance: boolean } | null;
  /** From a click: full screen again. */
  enterFullscreen(): Promise<boolean>;
  /** The next exit from full screen, within 5 s, is the page's own doing (a permission prompt): not counted. */
  expectExit(reason: string): void;
  /** Null when the policy does not share the screen. */
  readonly screenShared: boolean | null;
  /** From a click: share the whole screen again. */
  shareAgain(): Promise<ShareProblem | null>;
  /** Null when the policy does not use the camera. */
  readonly cameraOn: boolean | null;
  /** From a click: the camera again. */
  restartCamera(): Promise<boolean>;
  readonly face: FaceStatus | null;
  /** A second screen is connected (with the screen shared). */
  readonly secondScreen: boolean;
  readonly online: boolean;
  /** Events waiting on the device. */
  readonly queued: number;
  /** A sample's Copy button: what it copies may be pasted in the page. */
  noteCopy(text: string): void;
  /** Report an event the page sees itself. */
  readonly report: Report;
  /** The server's clock, as the last beat told it. */
  serverNow(): number;
}

/** The parts of a policy that change what runs: the hook restarts only when one of them does. */
function policyKey(policy: ProctoringPolicy | null): string {
  return policy === null ? "none" : JSON.stringify(policy);
}

/** A share no longer watched (the contest ended, or the hook restarted). */
const noShare = (): void => undefined;

interface Session {
  readonly storage: Storage | null;
  readonly queue: EventQueue;
  beat: Beat | null;
  fullscreen: FullscreenWatch | null;
  focus: FocusWatch | null;
  webcam: Webcam | null;
  screenPhotos: ScreenPhotos | null;
  watchShare: (share: ScreenShare) => void;
  shareOffSince: number | null;
}

export function useStrictProctoring(transport: ProctorTransport | null, policy: ProctoringPolicy | null, phase: ProctorPhase, options: StrictProctoringOptions): StrictProctoring {
  const latest = useRef(options);
  latest.current = options;
  const session = useRef<Session | null>(null);
  const registry = useRef(new CopyRegistry());
  const detector = useRef<Promise<FaceDetector> | null>(null);

  const [fullscreen, setFullscreen] = useState<StrictProctoring["fullscreen"]>(null);
  const [screenShared, setScreenShared] = useState<boolean | null>(null);
  const [cameraOn, setCameraOn] = useState<boolean | null>(null);
  const [face, setFace] = useState<FaceStatus | null>(null);
  const [secondScreen, setSecondScreen] = useState(false);
  const [online, setOnline] = useState(true);
  const [queued, setQueued] = useState(0);

  /** What the beat says, kept current by the detectors. */
  const live = useRef({ fullscreen: false, screenShare: false, cameraOn: false, face: null as FaceStatus | null, online: true });
  const key = policyKey(policy);
  const { attemptId } = options;

  // The face model loads in the lobby, once: the start brings nothing large.
  useEffect(() => {
    if (phase === "done" || policy?.faceCheck !== true || detector.current !== null) return;
    detector.current = (latest.current.loadDetector ?? loadFaceDetector)();
    detector.current.catch(() => undefined);
  }, [phase, key]);

  // The beat and the event queue: one of each from the lobby to the end, so nothing is sent twice in between.
  const active = phase !== "done" && policy !== null && transport !== null;
  useEffect(() => {
    if (!active || transport === null) return;
    const o = latest.current;
    const storage = o.storage === undefined ? (typeof localStorage === "undefined" ? null : localStorage) : o.storage;
    const onRefused = (error: unknown) => latest.current.onRefused?.(error);
    const queue = eventQueue({ transport, attemptId, storage, onSize: setQueued, onRefused });
    const s: Session = { storage, queue, beat: null, fullscreen: null, focus: null, webcam: null, screenPhotos: null, watchShare: noShare, shareOffSince: null };
    s.beat = startBeat({
      transport,
      report: queue.report,
      status: () => ({
        deviceId: latest.current.deviceId,
        visible: s.focus?.visible() ?? (typeof document === "undefined" || document.visibilityState !== "hidden"),
        focus: s.focus?.focused() ?? true,
        fullscreen: live.current.fullscreen,
        screenShare: live.current.screenShare,
        cameraOn: live.current.cameraOn,
        face: live.current.face,
        eye: latest.current.eye ?? "none",
        online: live.current.online,
        queued: queue.size,
        letter: latest.current.letter ?? null,
      }),
      onAnswer: (answer) => latest.current.onAnswer?.(answer),
      onRefused,
      onOnline: (on) => {
        live.current.online = on;
        setOnline(on);
      },
    });
    session.current = s;
    return () => {
      s.beat?.stop();
      queue.stop();
      void queue.flush();
      if (session.current === s) session.current = null;
    };
  }, [active, attemptId, transport]);

  // The detectors, while the contest is live.
  useEffect(() => {
    const s = session.current;
    if (phase !== "live" || policy === null || transport === null || s === null) return;
    const o = latest.current;
    const { storage, queue } = s;
    const report = queue.report;
    const stops: Stop[] = [];
    const shoot = (trigger: `event:${string}`) => s.screenPhotos?.shoot(trigger);
    const onRefused = (error: unknown) => latest.current.onRefused?.(error);

    if (policy.fullscreen?.enforce === true) {
      s.fullscreen = watchFullscreen({
        report,
        limit: policy.fullscreen.autoSubmitAfter,
        attemptId,
        storage,
        onChange: (state) => {
          live.current.fullscreen = state.inFullscreen;
          setFullscreen(overlayOf(state));
        },
        onAutoSubmit: () => {
          void queue.flush();
          latest.current.onAutoSubmit?.();
        },
      });
      stops.push(() => s.fullscreen?.stop());
    } else {
      live.current.fullscreen = typeof document !== "undefined" && document.fullscreenElement != null;
    }

    if (policy.browserEvents) {
      s.focus = watchFocus({ report, onAway: () => shoot("event:blur") });
      stops.push(() => s.focus?.stop());
    }

    if (policy.browserEvents || policy.clipboard !== undefined) {
      const root = o.root?.current ?? (typeof document === "undefined" ? null : document.body);
      if (root !== null) {
        stops.push(
          guardClipboard(root, {
            report,
            mode: policy.clipboard ?? "record",
            blockDrop: policy.blockKeys === true || policy.clipboard === "block_outside",
            registry: registry.current,
          }),
        );
      }
    }

    if (policy.blockKeys === true) stops.push(guardKeys({ report }));
    if (policy.devtools === true) stops.push(watchDevtools({ report, onFound: () => shoot("event:devtools") }));

    // The webcam: photos at the interval, and for what the face check finds.
    if (policy.snapshotEverySeconds !== null || policy.faceCheck === true) {
      const photos = photoQueue<string>((image) => transport.snapshot(image), undefined, onRefused);
      const webcam = startWebcam({
        report,
        everySeconds: policy.snapshotEverySeconds,
        send: (image) => photos.send(image),
        camera: o.camera ?? null,
        ...(o.openCamera === undefined ? {} : { open: o.openCamera }),
        lite: o.lite === true,
        onState: (on) => {
          live.current.cameraOn = on;
          setCameraOn(on);
        },
      });
      s.webcam = webcam;
      stops.push(() => webcam.stop());
      if (policy.faceCheck === true) {
        detector.current ??= (o.loadDetector ?? loadFaceDetector)();
        let frames: { draw: (c: HTMLCanvasElement) => boolean; stop: Stop } | null = null;
        let framesOf: MediaStream | null = null;
        stops.push(
          startFaceCheck({
            report,
            detector: detector.current,
            frames: (canvas) => {
              const stream = webcam.stream();
              if (stream !== framesOf) {
                frames?.stop();
                frames = stream === null ? null : videoFrames(stream);
                framesOf = stream;
              }
              return frames?.draw(canvas) ?? false;
            },
            onPhoto: () => webcam.photo(),
            onStatus: (status) => {
              live.current.face = status;
              setFace(status);
            },
          }),
          () => frames?.stop(),
        );
      }
      // A beat that works again sends the photos that waited.
      const retry = () => void photos.retry();
      window.addEventListener("online", retry);
      stops.push(() => window.removeEventListener("online", retry));
    }

    // The shared screen: its stopping, its pictures, a second screen.
    if (policy.screenShare === true) {
      const screenSends = photoQueue<ScreenSnapshot>((shot) => transport.screenSnapshot(shot), undefined, onRefused);
      const every = policy.screenSnapshotEverySeconds ?? null;
      s.watchShare = (share: ScreenShare) => {
        live.current.screenShare = true;
        setScreenShared(true);
        s.screenPhotos?.stop();
        s.screenPhotos = every === null ? null : startScreenPhotos({ stream: share.stream, everySeconds: every, send: (shot) => screenSends.send(shot) });
        share.onEnded(() => {
          if (session.current !== s || s.watchShare === noShare) return;
          live.current.screenShare = false;
          s.shareOffSince = Date.now();
          s.screenPhotos?.stop();
          s.screenPhotos = null;
          setScreenShared(false);
          report("screen_share_off");
        });
      };
      const share = o.share === undefined ? currentShare() : o.share;
      if (share === null) {
        live.current.screenShare = false;
        s.shareOffSince = Date.now();
        setScreenShared(false);
        report("screen_share_off", { reason: "not_shared" });
      } else s.watchShare(share);
      const retry = () => void screenSends.retry();
      window.addEventListener("online", retry);
      stops.push(() => {
        window.removeEventListener("online", retry);
        s.screenPhotos?.stop();
        s.screenPhotos = null;
        s.watchShare = noShare;
      });
    }

    // A second screen: recorded with the screen shared (a hiring exam's secure mode too), or when the policy names
    // one (`singleScreen`); with the share, a picture of the screen goes with it.
    if (policy.screenShare === true || policy.singleScreen !== undefined) {
      let extended = extendedDisplay();
      setSecondScreen(extended);
      if (extended) {
        report("second_screen");
        shoot("event:second_screen");
      }
      stops.push(
        onDisplaysChange(() => {
          const now = extendedDisplay();
          if (now && !extended) {
            report("second_screen");
            shoot("event:second_screen");
          }
          extended = now;
          setSecondScreen(now);
        }),
      );
    }

    if (policy.audio === true) {
      let stopVoice: Stop | null = null;
      let cancelled = false;
      (o.listen ?? listenForVoice)(
        () => report("voice"),
        () => undefined,
      )
        .then((l) => (cancelled ? l.stop() : (stopVoice = () => l.stop())))
        .catch(() => undefined);
      stops.push(() => {
        cancelled = true;
        stopVoice?.();
      });
    }

    return () => {
      for (const stop of stops.reverse()) stop();
      s.fullscreen = null;
      s.focus = null;
      s.webcam = null;
      void queue.flush();
    };
  }, [phase, key, attemptId, transport]);

  const expectExit = useCallback((reason: string) => session.current?.fullscreen?.expectExit(reason), []);

  const shareAgain = useCallback(async (): Promise<ShareProblem | null> => {
    const s = session.current;
    if (s === null) return "unsupported";
    s.fullscreen?.expectExit("screen_share");
    try {
      const share = await (latest.current.askShare ?? shareScreen)();
      if (session.current !== s) {
        share.stop();
        return null;
      }
      const awayMs = s.shareOffSince === null ? 0 : Math.max(0, Date.now() - s.shareOffSince);
      s.shareOffSince = null;
      s.queue.report("screen_share_on", { awayMs });
      s.watchShare(share);
      return null;
    } catch (error) {
      return error instanceof ScreenShareUnavailable ? error.reason : "unsupported";
    }
  }, []);

  const restartCamera = useCallback(async () => {
    const s = session.current;
    if (s?.webcam == null) return false;
    s.fullscreen?.expectExit("camera");
    return s.webcam.restart();
  }, []);

  const report = useCallback<Report>((kind, detail) => session.current?.queue.report(kind, detail), []);

  return {
    fullscreen: phase === "live" && policy?.fullscreen?.enforce === true ? fullscreen : null,
    enterFullscreen: useCallback(() => enterFullscreen(), []),
    expectExit,
    screenShared: policy?.screenShare === true && phase === "live" ? screenShared : null,
    shareAgain,
    cameraOn: policy !== null && (policy.snapshotEverySeconds !== null || policy.faceCheck === true) && phase === "live" ? cameraOn : null,
    restartCamera,
    face: policy?.faceCheck === true ? face : null,
    secondScreen,
    online,
    queued,
    noteCopy: useCallback((text: string) => registry.current.note(text), []),
    report,
    serverNow: useCallback(() => session.current?.beat?.serverNow() ?? Date.now(), []),
  };
}
