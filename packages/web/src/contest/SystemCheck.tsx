import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Camera, CircleCheck, CircleX, Gauge, Globe, LoaderCircle, Maximize, Mic, Monitor, MonitorUp, ScanFace, Laptop, CircleMinus } from "lucide-react";
import { useMedia } from "@parikshaa/brand/kit";
import type { ProctoringPolicy } from "@parikshaa/core/browser";
import { openCamera, type Camera as CameraStream } from "../camera.ts";
import { extendedDisplay, shareScreen } from "../screen.ts";
import type { CheckKey, SystemCheck as CheckResult } from "./client.ts";
import { contestKey, useContest } from "./context.tsx";
import { Failed, Frame, Loading } from "./parts.tsx";
import { faceProbe, needsCamera } from "./proctor-seam.ts";

/**
 * L3, the system check (docs/learn/CONTEST.md §2.1 step 3, §3.1): before the lobby, and any time before it, the
 * learner sees whether this computer can take the contest: the browser, a desktop-sized screen, full screen, the
 * camera with a preview, the microphone, sharing the whole screen (and stopping it), a second screen, the face check's
 * model where the contest checks faces, and the network (latency and a 300 KB upload). The result goes to the
 * registration, where the admin sees it; nothing of the camera or the screen is sent.
 */

export type Status = "idle" | "running" | "pass" | "fail" | "skip";

interface Row {
  readonly key: CheckKey;
  readonly name: string;
  readonly icon: ReactNode;
  /** Needs the learner's click (a permission prompt). */
  readonly asks?: boolean;
  readonly fix: string;
}

/** The checks a contest asks for, by its policy: the camera only where it watches, the screen only where it is shared. */
export function rowsFor(policy: ProctoringPolicy): readonly Row[] {
  const rows: Row[] = [
    { key: "browser", name: "Browser", icon: <Globe aria-hidden="true" />, fix: "Use a recent Chrome, Edge or Firefox on a computer." },
    { key: "desktop", name: "Screen at least 1024 px wide", icon: <Laptop aria-hidden="true" />, fix: "A contest is taken on a computer: a phone or a small window will not do. Make the window wider." },
    { key: "fullscreen", name: "Full screen", icon: <Maximize aria-hidden="true" />, fix: "This browser cannot go full screen. Use Chrome, Edge or Firefox." },
  ];
  if (needsCamera(policy)) rows.push({ key: "camera", name: "Camera", icon: <Camera aria-hidden="true" />, asks: true, fix: "Allow the camera for this site (the camera icon in the address bar), and close other apps that use it." });
  if (policy.audio === true) rows.push({ key: "microphone", name: "Microphone", icon: <Mic aria-hidden="true" />, asks: true, fix: "Allow the microphone for this site. Only how loud it is is used: no sound is sent." });
  if (policy.screenShare === true) rows.push({ key: "screen_share", name: "Share the whole screen", icon: <MonitorUp aria-hidden="true" />, asks: true, fix: "Choose 'Entire screen' (not a window or a tab), and allow it. On a Mac, give the browser Screen Recording in System Settings." });
  if (policy.singleScreen !== undefined || policy.screenShare === true)
    rows.push({ key: "second_screen", name: "One screen", icon: <Monitor aria-hidden="true" />, fix: policy.singleScreen === "require" ? "Unplug the second screen: this contest does not start while one is connected." : "A second screen is recorded for a reviewer. Unplug it if you can." });
  if (policy.faceCheck === true) {
    rows.push({ key: "webgl", name: "Graphics for the face check", icon: <ScanFace aria-hidden="true" />, fix: "Turn on hardware acceleration in the browser's settings; the check still runs, more slowly, without it." });
    rows.push({ key: "face_model", name: "Face check loads", icon: <ScanFace aria-hidden="true" />, fix: "Reload the page; if it fails again, the connection may be blocking it." });
    rows.push({ key: "face_seen", name: "Your face is seen", icon: <ScanFace aria-hidden="true" />, fix: "Face the camera in good light, with nothing behind you that looks like a face." });
  }
  rows.push({ key: "network", name: "Network", icon: <Gauge aria-hidden="true" />, fix: "Move nearer the Wi-Fi, or use a wired connection. Photos need a steady upload." });
  return rows;
}

/** The browser's name, as the registration keeps it: no version beyond the major, nothing else of the device. */
export function browserName(agent = navigator.userAgent): string {
  // Most specific first: Edge and Opera also say Chrome, and Chrome also says Safari.
  for (const [token, name] of [["Edg", "Edge"], ["OPR", "Opera"], ["Firefox", "Firefox"], ["Chrome", "Chrome"], ["Version", "Safari"]] as const) {
    const found = new RegExp(`${token}/(\\d+)`).exec(agent);
    if (found !== null) return `${name} ${found[1]}`;
  }
  return "Unknown browser";
}

const MIN_WIDTH = 1024;

export function SystemCheck({ slug }: { readonly slug: string }) {
  const { site, client, token } = useContest();
  const brief = useQuery({ queryKey: contestKey(site, "brief", slug, token), queryFn: () => client.brief(slug) });
  return (
    <Frame>
      {brief.isPending ? (
        <Loading label="Loading the system check…" />
      ) : brief.isError ? (
        <Failed error={brief.error} onRetry={() => void brief.refetch()} what="the system check" />
      ) : (
        <CheckBody slug={slug} title={brief.data.title} policy={brief.data.proctoring} signedIn={token !== null} />
      )}
    </Frame>
  );
}

function CheckBody({ slug, title, policy, signedIn }: { readonly slug: string; readonly title: string; readonly policy: ProctoringPolicy; readonly signedIn: boolean }) {
  const { site, client, href, follow } = useContest();
  const queryClient = useQueryClient();
  const narrow = useMedia(`(max-width: ${MIN_WIDTH - 1}px)`);
  const rows = rowsFor(policy);
  const [status, setStatus] = useState<Partial<Record<CheckKey, Status>>>({});
  const [notes, setNotes] = useState<Partial<Record<CheckKey, string>>>({});
  const [net, setNet] = useState<{ latencyMs: number | null; uploadKbps: number | null }>({ latencyMs: null, uploadKbps: null });
  const [saved, setSaved] = useState<"no" | "saving" | "yes" | "failed">("no");
  const camera = useRef<CameraStream | null>(null);
  const preview = useRef<HTMLVideoElement>(null);
  const [cameraOn, setCameraOn] = useState(false);
  const set = useCallback((key: CheckKey, value: Status, note?: string) => {
    setStatus((was) => ({ ...was, [key]: value }));
    if (note !== undefined) setNotes((was) => ({ ...was, [key]: note }));
  }, []);

  // What needs no permission runs at once.
  useEffect(() => {
    const browser = browserName();
    const can = typeof navigator.mediaDevices?.getUserMedia === "function";
    set("browser", can ? "pass" : "fail", browser);
    set("desktop", window.innerWidth >= MIN_WIDTH ? "pass" : "fail", `${window.innerWidth} px`);
    set("fullscreen", document.fullscreenEnabled === true ? "pass" : "fail");
    if (rows.some((r) => r.key === "second_screen")) {
      const two = extendedDisplay();
      set("second_screen", two ? (policy.singleScreen === "require" ? "fail" : "pass") : "pass", two ? "A second screen is connected" : "One screen");
    }
    if (policy.faceCheck === true) {
      const canvas = document.createElement("canvas");
      const gl = (() => {
        try {
          return canvas.getContext("webgl2") ?? canvas.getContext("webgl");
        } catch {
          return null;
        }
      })();
      set("webgl", gl === null ? "fail" : "pass");
      if (faceProbe === null) {
        set("face_model", "skip", "Not available on this site yet");
        set("face_seen", "skip", "Not available on this site yet");
      }
    }
    void testNetwork();
    return () => camera.current?.stop();
    // Once, on opening.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const testNetwork = async () => {
    set("network", "running");
    try {
      const started = performance.now();
      await client.brief(slug);
      const latencyMs = Math.round(performance.now() - started);
      const bytes = new Uint8Array(300 * 1024);
      crypto.getRandomValues?.(bytes.subarray(0, 65_536));
      const ms = await client.uploadCheck(slug, bytes.buffer);
      const uploadKbps = Math.round((300 * 8 * 1000) / Math.max(1, ms));
      setNet({ latencyMs, uploadKbps });
      set("network", latencyMs < 1500 && uploadKbps >= 500 ? "pass" : "fail", `${latencyMs} ms · ${(uploadKbps / 1000).toFixed(1)} Mbps up`);
    } catch {
      set("network", "fail", "Could not reach Parikshaa");
    }
  };

  // The preview is always on the page (hidden until the first Test), so each Test puts its own stream on it and the
  // face model reads that picture once it has a frame: the first Test included, and a new camera on Test again.
  const testCamera = async () => {
    set("camera", "running");
    try {
      camera.current?.stop();
      camera.current = await openCamera();
      setCameraOn(true);
      set("camera", "pass");
      const video = preview.current;
      if (video !== null) await showStream(video, camera.current.stream);
      if (faceProbe !== null && video !== null) {
        set("face_model", "running");
        const found = await faceProbe(video).catch(() => null);
        set("face_model", found?.loaded === true ? "pass" : "fail");
        set("face_seen", found?.faces === 1 ? "pass" : "fail", found === null ? undefined : `${found.faces} face${found.faces === 1 ? "" : "s"} seen`);
      }
    } catch {
      set("camera", "fail");
    }
  };

  const testMic = async () => {
    set("microphone", "running");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      stream.getTracks().forEach((t) => t.stop());
      set("microphone", "pass");
    } catch {
      set("microphone", "fail");
    }
  };

  const testScreen = async () => {
    set("screen_share", "running");
    try {
      const share = await shareScreen();
      share.stop();
      set("screen_share", "pass", "Shared and stopped: in the lobby it stays on for the contest");
    } catch {
      set("screen_share", "fail");
    }
  };

  const run: Partial<Record<CheckKey, () => Promise<void>>> = { camera: testCamera, microphone: testMic, screen_share: testScreen };
  const done = rows.every((r) => status[r.key] === "pass" || status[r.key] === "fail" || status[r.key] === "skip");
  const ok = rows.every((r) => status[r.key] !== "fail");

  // Once every check has an answer, the result goes to the registration (signed in only).
  useEffect(() => {
    if (!done || !signedIn || saved === "saving") return;
    const result: CheckResult = {
      ok,
      items: rows.map((r) => ({ key: r.key, status: status[r.key] === "pass" ? "pass" : status[r.key] === "skip" ? "skip" : "fail", ...(notes[r.key] === undefined ? {} : { note: notes[r.key]!.slice(0, 120) }) })),
      browser: browserName(),
      screenWidth: window.innerWidth,
      latencyMs: net.latencyMs,
      uploadKbps: net.uploadKbps,
    };
    setSaved("saving");
    client.saveCheck(slug, result).then(
      () => {
        setSaved("yes");
        // The brief says the check is done, and the lobby opens to it (§2.1 step 3).
        void queryClient.invalidateQueries({ queryKey: contestKey(site, "brief", slug) });
      },
      () => setSaved("failed"),
    );
    // Saved again only when an answer changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done, ok, JSON.stringify(status)]);

  return (
    <div className="ct-page">
      <header className="ct-head">
        <span className="ct-eyebrow">{title}</span>
        <h1 className="ct-title">Before you start: system check</h1>
        <p className="ct-lede">Run it on the computer you will take the contest on. Nothing of your camera or screen is sent from this page.</p>
      </header>
      {narrow ? (
        <div className="ct-callout ct-tone-coin" role="status">
          <b>A contest is taken on a computer.</b> This screen is narrower than {MIN_WIDTH} px. Open this page on a laptop
          or desktop to check it; the list below is for reading.
        </div>
      ) : null}
      <div className="ct-check-grid">
        <ul className="ct-card ct-sys" aria-label="Checks">
          {rows.map((row) => {
            const s = status[row.key] ?? "idle";
            return (
              <li key={row.key} className="ct-sys-row">
                <span className="ct-ic-box">{row.icon}</span>
                <span className="ct-sys-name">
                  <b>{row.name}</b>
                  {notes[row.key] === undefined ? null : <span className="ct-small ct-muted">{notes[row.key]}</span>}
                  {s === "fail" ? <span className="ct-small ct-t-red">How to fix: {row.fix}</span> : null}
                </span>
                <StatusMark status={s} name={row.name} />
                {row.asks === true && !narrow ? (
                  <button type="button" className="ct-btn ct-btn-sm" disabled={s === "running"} onClick={() => void run[row.key]?.()}>
                    {s === "idle" ? "Test" : "Test again"}
                  </button>
                ) : null}
              </li>
            );
          })}
        </ul>
        <aside className="ct-card ct-previews" aria-label="What is seen">
          {needsCamera(policy) ? (
            <figure className="ct-preview">
              <video ref={preview} muted playsInline hidden={!cameraOn} aria-label="Your camera's picture" />
              {cameraOn ? null : <span className="ct-preview-empty">Press Test beside Camera to see yourself here.</span>}
              <figcaption>Camera: this is what is seen</figcaption>
            </figure>
          ) : (
            <p className="ct-muted">This contest does not use the camera.</p>
          )}
          {policy.screenShare === true ? <p className="ct-small ct-muted">During the contest the whole screen is shared. Close anything personal before you start: pictures of it are taken.</p> : null}
        </aside>
      </div>
      <div className="ct-actions">
        <p className="ct-small" role="status">
          {!signedIn
            ? "Sign in on the contest's page to keep this result."
            : !done
              ? "Some checks still need you: press Test on each."
              : saved === "yes"
                ? ok
                  ? "All set. The result is saved with your registration."
                  : "Saved. Fix what failed, then test again before the lobby."
                : saved === "failed"
                  ? "The result could not be saved. Test again in a moment."
                  : "Saving the result…"}
        </p>
        <a className="ct-btn ct-btn-pri" href={href(`contest/${slug}`)} onClick={follow(`contest/${slug}`)}>
          Back to the contest
        </a>
      </div>
    </div>
  );
}

/** How long the preview may take to show its first frame before the face model reads it anyway. */
export const FIRST_FRAME_MS = 3_000;

/** Puts a camera's stream on the preview and waits for its first frame (or {@link FIRST_FRAME_MS}). */
export async function showStream(video: HTMLVideoElement, stream: MediaStream, waitMs = FIRST_FRAME_MS): Promise<void> {
  video.srcObject = stream;
  void video.play?.()?.catch(() => undefined);
  if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) return;
  await new Promise<void>((resolve) => {
    const done = () => {
      clearTimeout(timer);
      video.removeEventListener("loadeddata", done);
      resolve();
    };
    const timer = setTimeout(done, waitMs);
    video.addEventListener("loadeddata", done);
  });
}

function StatusMark({ status, name }: { readonly status: Status; readonly name: string }) {
  if (status === "pass") return <CircleCheck className="ct-t-tick ct-mark" role="img" aria-label={`${name}: passed`} />;
  if (status === "fail") return <CircleX className="ct-t-red ct-mark" role="img" aria-label={`${name}: failed`} />;
  if (status === "running") return <LoaderCircle className="ct-spin ct-mark" role="img" aria-label={`${name}: checking`} />;
  if (status === "skip") return <CircleMinus className="ct-muted ct-mark" role="img" aria-label={`${name}: checked later`} />;
  return <span className="ct-small ct-muted">Not yet</span>;
}
