import { useCallback, useEffect, useRef, useState } from "react";
import { joinCall, type Call, type CallPass, type JoinCall } from "@parikshaa/brand/live-call";
import { Name } from "../learn/logo.tsx";
import { useLook } from "../look.ts";
import { ask, CallRefused } from "./applicant.ts";
import "./interview-phone.css";

/**
 * The phone as an interview's second camera (row 106; docs/hire/lanes/L6.md):
 * `/interview-phone#<link>`, from the QR on the candidate's computer. It
 * sends the back camera to the call and nothing else: no sound, and it shows
 * nothing of the call. The link works once; what the phone gets for it is kept
 * for the tab, so a reload carries on.
 */

const KEPT = "parikshaa.interview-phone";
const DEVICE = "parikshaa.interview-phone.device";
/** After the connection is lost for good, it is tried again this often. */
const AGAIN_MS = 5_000;

interface Linked {
  readonly phone: string;
  readonly title: string;
  readonly endsAt: string;
}

export interface PhoneDeps {
  readonly link: string;
  readonly storage: Pick<Storage, "getItem" | "setItem" | "removeItem">;
  readonly join: JoinCall;
  readonly claim: (link: string, deviceId: string) => Promise<Linked>;
  readonly pass: (phone: string) => Promise<CallPass>;
}

const defaults = (): PhoneDeps => ({
  link: decodeURIComponent(window.location.hash.slice(1)),
  storage: sessionStorage,
  join: joinCall,
  claim: (link, deviceId) => ask<Linked>("POST", "/api/interview-phone/claim", null, { link, deviceId }),
  pass: (phone) => ask<CallPass>("POST", "/api/interview-phone/pass", null, { phone }),
});

function kept(storage: PhoneDeps["storage"], link: string): Linked | null {
  try {
    const read = JSON.parse(storage.getItem(KEPT) ?? "null") as { link?: string; linked?: Linked } | null;
    return read?.linked !== undefined && (link === "" || read.link === link) ? read.linked : null;
  } catch {
    return null;
  }
}

type Stage = "start" | "joining" | "on" | "again" | "done";

export default function InterviewPhone({ deps: given }: { readonly deps?: Partial<PhoneDeps> }) {
  useLook();
  const [deps] = useState<PhoneDeps>(() => ({ ...defaults(), ...given }));
  const [linked, setLinked] = useState(() => kept(deps.storage, deps.link));
  const [stage, setStage] = useState<Stage>("start");
  const [problem, setProblem] = useState<string | null>(null);
  const [done, setDone] = useState("The interview's call has ended. You can close this page.");
  const call = useRef<Call | null>(null);
  const video = useRef<HTMLVideoElement>(null);
  const retry = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const finish = useCallback((words: string) => {
    deps.storage.removeItem(KEPT);
    setDone(words);
    setStage("done");
  }, [deps]);

  const connect = useCallback(
    async (to: Linked, again: boolean): Promise<void> => {
      setStage(again ? "again" : "joining");
      try {
        const made = await deps.join(await deps.pass(to.phone), { mic: false, camera: true, back: true });
        call.current = made;
        let out: (() => void) | null = null;
        const read = () => {
          const v = made.view();
          if (v.state === "ended") {
            out?.();
            if (v.end === "removed") finish("Your computer took this phone out of the call. To use it again, scan a new code there.");
            else if (v.end === "elsewhere") finish("Another phone took this one's place.");
            else if (v.end === "over") finish("The interview's call has ended. You can close this page.");
            else if (v.end === "lost") {
              setStage("again");
              retry.current = setTimeout(() => void connect(to, true), AGAIN_MS);
            }
            return;
          }
          const picture = v.people.find((p) => p.me)?.camera ?? null;
          if (picture !== null && out === null && video.current !== null) out = picture(video.current);
          setProblem(picture === null && v.state === "on" ? "The camera is off. Allow the camera for this site in your browser's settings, then reload this page." : null);
          setStage(v.state === "again" ? "again" : "on");
        };
        made.subscribe(read);
        read();
      } catch (error) {
        if (error instanceof CallRefused && error.problems.some((p) => p === "phone_gone" || p === "over")) return finish("This phone is not linked to an interview any more. You can close this page.");
        if (again) retry.current = setTimeout(() => void connect(to, true), AGAIN_MS);
        else {
          setProblem(error instanceof CallRefused ? error.message : "The camera could not be sent. Check the connection and try again.");
          setStage("start");
        }
      }
    },
    [deps, finish],
  );

  const begin = async () => {
    setProblem(null);
    setStage("joining");
    let to = linked;
    if (to === null) {
      let device = deps.storage.getItem(DEVICE);
      if (device === null) deps.storage.setItem(DEVICE, (device = crypto.randomUUID()));
      try {
        to = await deps.claim(deps.link, device);
      } catch (error) {
        setProblem(error instanceof Error ? error.message : "Ask your computer for a new code.");
        setStage("start");
        return;
      }
      deps.storage.setItem(KEPT, JSON.stringify({ link: deps.link, linked: to }));
      setLinked(to);
    }
    await connect(to, false);
  };

  useEffect(() => {
    document.title = "Phone camera · Parikshaa";
    return () => {
      clearTimeout(retry.current);
      void call.current?.leave();
    };
  }, []);

  // The phone stays awake while it shows the desk, and wakes again when the page comes back.
  const sending = stage === "on" || stage === "again";
  useEffect(() => {
    if (!sending) return;
    let lock: { release: () => Promise<void> } | null = null;
    const wake = () => {
      if (document.visibilityState === "visible") void navigator.wakeLock?.request("screen").then((l) => (lock = l)).catch(() => undefined);
    };
    wake();
    document.addEventListener("visibilitychange", wake);
    return () => {
      document.removeEventListener("visibilitychange", wake);
      void lock?.release().catch(() => undefined);
    };
  }, [sending]);

  return (
    <main className="iphone">
      <header>
        <Name />
        <span>Phone camera</span>
      </header>
      <section className="iphone-card">
        {stage === "done" ? (
          <>
            <h1>All done</h1>
            <p>{done}</p>
          </>
        ) : sending ? (
          <>
            <h1>{stage === "on" ? "Good. Now leave me here." : "Connecting again…"}</h1>
            <p role="status">{stage === "on" ? "The panel can see this picture. Keep the phone plugged in, and do not lock it." : "The picture comes back by itself. Leave this page open."}</p>
          </>
        ) : (
          <>
            <h1>{linked?.title ?? "Your phone as a second camera"}</h1>
            <p>Stand the phone an arm away, to your side, so that it sees your screen, your hands and the desk. The panel of your interview sees its picture. It sends no sound.</p>
            {deps.link === "" && linked === null ? (
              <p role="alert">Open this page by scanning the code on your computer.</p>
            ) : (
              <button type="button" disabled={stage === "joining"} onClick={() => void begin()}>
                {stage === "joining" ? "Starting…" : "Start the camera"}
              </button>
            )}
          </>
        )}
        {problem === null ? null : (
          <p className="iphone-problem" role="alert">
            {problem}
          </p>
        )}
      </section>
      <video ref={video} className={sending ? "iphone-video" : "iphone-video iphone-none"} autoPlay playsInline muted aria-label="What this phone shows" />
    </main>
  );
}
