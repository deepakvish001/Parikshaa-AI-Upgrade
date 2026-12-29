import { useEffect, useRef, useState } from "react";
import type { ProctoringPolicy } from "@parikshaa/core/browser";
import { CameraUnavailable, openCamera, type Camera } from "../camera.ts";
import { Button, Tag } from "../hire/kit.tsx";
import { shareScreen, ScreenShareUnavailable } from "../screen.ts";
import { checkMicrophone, MicrophoneUnavailable } from "../voice.ts";
import { Mark } from "./icons.tsx";

/** The camera, the mic and the whole screen, each got working by the candidate: at the test's door, and when they try their computer before the day. */

export const needsCamera = (policy: ProctoringPolicy | null) => policy !== null && (policy.identity || policy.snapshotEverySeconds !== null);
export const needsMic = (policy: ProctoringPolicy | null) => policy?.audio === true;
export const needsScreen = (policy: ProctoringPolicy | null) => policy?.screenShare === true;

const CAMERA_FAILED = {
  denied: "The camera is blocked. Allow it beside the page's address, then try again.",
  missing: "No camera was found, or another app is using it. Connect it or close that app, then try again.",
  unsupported: "This browser cannot use the camera. Open this page in Chrome or Edge.",
} as const;
const MIC_FAILED = {
  denied: "The mic is blocked. Allow it beside the page's address, then try again.",
  missing: "No mic was found. Connect one, then try again.",
  unsupported: "This browser cannot use the mic. Open this page in Chrome or Edge.",
} as const;
const SCREEN_FAILED = {
  denied: "The screen was not shared. Press the button again and allow it.",
  window: "That was one window or tab. Choose the whole screen.",
  unsupported: "This browser cannot share the screen. Open this page on a computer, in Chrome or Edge.",
} as const;

export interface CameraStepProps {
  /** Whether each is asked for. */
  readonly wantsCamera: boolean;
  readonly wantsMic: boolean;
  readonly camera: Camera | null;
  readonly onCamera: (camera: Camera | null) => void;
  readonly mic: boolean;
  readonly onMic: (on: boolean) => void;
}

export function CameraStep({ wantsCamera, wantsMic, camera, onCamera, mic, onMic }: CameraStepProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const camOk = !wantsCamera || camera !== null;
  const micOk = !wantsMic || mic;
  const done = camOk && micOk;
  useEffect(() => {
    if (camera === null || video.current === null) return;
    video.current.srcObject = camera.stream;
    void video.current.play?.()?.catch(() => undefined);
  }, [camera]);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => void (alive.current = false);
  }, []);
  const allow = async () => {
    setFailure(null);
    setBusy(true);
    try {
      if (!camOk) {
        const opened = await openCamera();
        // They left while the browser was asking: it is not kept on.
        if (!alive.current) return opened.stop();
        opened.onEnded(() => onCamera(null));
        onCamera(opened);
      }
      if (!micOk) {
        await checkMicrophone();
        onMic(true);
      }
    } catch (error) {
      setFailure(error instanceof CameraUnavailable ? CAMERA_FAILED[error.reason] : error instanceof MicrophoneUnavailable ? MIC_FAILED[error.reason] : CAMERA_FAILED.missing);
    }
    setBusy(false);
  };
  const what = wantsCamera && wantsMic ? "camera and mic" : wantsCamera ? "camera" : "mic";
  return (
    <div className="hj-g2 hr-see">
      <figure className="hr-shot">
        {camera === null ? <Mark name="camera" /> : <video ref={video} muted playsInline aria-label="Your camera's picture" />}
        <figcaption>
            <Mark name="camera" />
            {camera === null ? "Off" : "Your camera"}
          </figcaption>
      </figure>
      <div className="hr-say">
        <h2>{done ? (wantsCamera ? "We can see you" : "Your mic works") : `Turn on your ${what}`}</h2>
        <p className="hj-sub">{done && wantsCamera ? "Sit so that your whole face is clear, with light in front of you." : done ? "You can go on." : "Your browser asks first. Press Allow."}</p>
        {wantsMic ? <p className="hj-mut">The mic measures loudness. In the test, your voice is not recorded.</p> : null}
        <div role="status">
          {done ? (
            <Tag tone="good" icon="check">
              Working
            </Tag>
          ) : null}
        </div>
        {done ? null : (
          <Button look="primary" busy={busy} onClick={() => void allow()}>
            {failure === null ? `Allow the ${what}` : "Try again"}
          </Button>
        )}
        {failure === null ? null : (
          <p className="hj-error" role="alert">
            {failure}
          </p>
        )}
      </div>
    </div>
  );
}

/** `about`: what is and is not kept of the screen, which the test's own policy says. */
export function ScreenStep({ shared, onShared, about }: { readonly shared: boolean; readonly onShared: (shared: boolean) => void; readonly about: string }) {
  const [failure, setFailure] = useState<string | null>(null);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => void (alive.current = false);
  }, []);
  const share = async () => {
    setFailure(null);
    try {
      const got = await shareScreen();
      if (!alive.current) return got.stop();
      got.onEnded(() => onShared(false));
      onShared(true);
    } catch (error) {
      setFailure(SCREEN_FAILED[error instanceof ScreenShareUnavailable ? error.reason : "unsupported"]);
    }
  };
  return (
    <div className="hr-say">
      <h2>{shared ? "Your whole screen is shared" : "Share your whole screen"}</h2>
      <p className="hj-sub">
        {shared ? "It works." : "Close anything private first: mail, chats, photos. Then choose the whole screen, not a window or a tab."} {about}
      </p>
      <div role="status">
        {shared ? (
          <Tag tone="good" icon="check">
            Shared
          </Tag>
        ) : null}
      </div>
      {shared ? null : (
        <Button look="primary" onClick={() => void share()}>
          <Mark name="monitor-up" />
          {failure === null ? "Share the screen" : "Try again"}
        </Button>
      )}
      {failure === null ? null : (
        <p className="hj-error" role="alert">
          {failure}
        </p>
      )}
    </div>
  );
}
