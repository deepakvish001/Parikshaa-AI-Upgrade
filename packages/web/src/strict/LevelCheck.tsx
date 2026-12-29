import { useEffect, useState } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";
import type { ProctoringPolicy } from "@parikshaa/core/browser";
import { openCamera, type Camera } from "../camera.ts";
import { CameraCheck } from "../components/CameraCheck.tsx";
import { startBlocks, virtualCameraOfStream } from "../proctor/virtual-camera.ts";
import { extendedDisplay, onDisplaysChange } from "../screen.ts";
import { useWords } from "./words.ts";
import "./strict.css";

/** Whether this browser can take a strict test at all: a computer's, that shares a whole screen and goes to full screen. */
export const canTake = (policy: ProctoringPolicy): boolean =>
  (policy.screenShare !== true || typeof navigator.mediaDevices?.getDisplayMedia === "function") && (policy.fullscreen?.enforce !== true || typeof document.documentElement.requestFullscreen === "function");

/**
 * The computer, before a job's test is opened (docs/HIRE-V2.md §10 M4): whether it can take the test, one screen, a real
 * camera, and then the ordinary check of the camera, the screen and the microphone. Nothing starts here. The shared screen
 * stays shared into the test where the test opens in the same page.
 */
export function LevelCheck({ policy, onReady, open = openCamera }: { readonly policy: ProctoringPolicy; readonly onReady: () => void; readonly open?: () => Promise<Camera> }) {
  const { w } = useWords();
  const [extended, setExtended] = useState(extendedDisplay);
  const [virtual, setVirtual] = useState(false);
  useEffect(() => onDisplaysChange(() => setExtended(extendedDisplay())), []);
  if (!canTake(policy)) {
    return (
      <section className="st-box" aria-labelledby="st-check-title">
        <h2 id="st-check-title">{w("checkTitle")}</h2>
        <p className="st-grave">{w("checkBrowser")}</p>
      </section>
    );
  }
  const second = startBlocks(policy, { extendedDisplay: extended, virtualCamera: null }).length > 0;
  /** The camera's name is told only once it is allowed: one that is a program is let go again, and said so. */
  const real = async (): Promise<Camera> => {
    setVirtual(false);
    const camera = await open();
    if (!startBlocks(policy, { extendedDisplay: false, virtualCamera: virtualCameraOfStream(camera.stream) }).includes("virtual_camera")) return camera;
    camera.stop();
    setVirtual(true);
    throw new Error("virtual camera");
  };
  return (
    <>
      <p className={second || virtual ? "st-ok st-grave" : "st-ok"} role="status">
        {second || virtual ? <CircleAlert aria-hidden="true" /> : <CircleCheck aria-hidden="true" />}
        {w(second ? "checkSecond" : virtual ? "virtual" : "checkOk")}
      </p>
      <CameraCheck policy={policy} open={real} onReady={() => !second && onReady()} told={<p>{w("beginBody")}</p>} />
    </>
  );
}
