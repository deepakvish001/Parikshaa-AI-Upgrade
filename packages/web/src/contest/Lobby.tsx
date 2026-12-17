import { useEffect, useId, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Camera, CircleAlert, CircleCheck, Eye, EyeOff, Maximize, Mic, MonitorUp, RefreshCw, Smartphone } from "lucide-react";
import { FocusBar, useMedia } from "@parikshaa/brand/kit";
import type { ProctoringPolicy } from "@parikshaa/core/browser";
import { IdentityCapture } from "../components/IdentityCapture.tsx";
import { openCamera, type Camera as CameraStream } from "../camera.ts";
import { extendedDisplay, shareScreen, ScreenShareUnavailable } from "../screen.ts";
import type { ContestBrief, ContestClient, ContestNotice, EyeLink, EyeState } from "./client.ts";
import { contestKey, useContest } from "./context.tsx";
import { qrPath } from "./eye.ts";
import { NoticeText } from "./Notice.tsx";
import { codeOf, cx } from "./parts.tsx";
import { needsCamera, type ContestMedia } from "./proctor-seam.ts";
import { clockOf, leftInWords, useServerNow, whenOf } from "./time.ts";
import "./contest-live.css";

/**
 * L4–L8, the lobby (docs/learn/CONTEST.md §2.1 step 4, §3.1): it opens `lobby_minutes` before the start, and the
 * learner goes through its steps in order: a guardian's consent (under 18, §12.2), the contest's notice, the devices
 * (camera, microphone, the whole screen), then the attempt is made; their photo and photo ID, the phone on the desk
 * (Maximum), and the rules with the button that goes full screen. The problems wait for the start: at it, the
 * workspace opens by itself. Each step is a panel beside the rail of steps; the bar on top counts down to the start.
 */

export type StepId = "guardian" | "consent" | "devices" | "identity" | "phone" | "rules";

export interface Step {
  readonly id: StepId;
  readonly label: string;
  readonly done: boolean;
}

export const LOBBY_MIN_WIDTH = 1024;

export function LobbyFrame({ title, revealAt, steps, current, children }: { readonly title: string; readonly revealAt: string; readonly steps: readonly Step[]; readonly current: StepId; readonly children: ReactNode }) {
  const { href, follow } = useContest();
  const slug = useSlug();
  const now = useServerNow();
  const left = (Date.parse(revealAt) - now) / 1000;
  const narrow = useMedia(`(max-width: ${LOBBY_MIN_WIDTH - 1}px)`);
  return (
    <div className="ct-focus">
      <FocusBar
        back={{ href: href(`contest/${slug}`), label: "Back to the contest's page", onNavigate: follow(`contest/${slug}`) }}
        title={title}
        sub="Lobby"
        center={
          left > 0 ? (
            <span className="ct-timer" role="timer" aria-label={`Starts in ${leftInWords(left).replace(" left", "")}`}>
              Starts in {clockOf(left)}
            </span>
          ) : (
            <span className="ct-timer ct-t-tick">Started</span>
          )
        }
      />
      {narrow ? (
        <ComputerOnly />
      ) : (
        <div className="ct-lobby">
          <ol className="ct-rail" aria-label="Lobby steps">
            {steps.map((step, i) => (
              <li key={step.id} className={cx(step.done && "ct-done", step.id === current && "ct-current")} aria-current={step.id === current ? "step" : undefined}>
                <span className="ct-rail-n" aria-hidden="true">
                  {step.done ? <CircleCheck /> : i + 1}
                </span>
                <span>
                  {step.label}
                  <span className="ct-sr">{step.done ? ", done" : step.id === current ? ", now" : ""}</span>
                </span>
              </li>
            ))}
          </ol>
          <section className="ct-step" aria-live="polite">
            {children}
          </section>
        </div>
      )}
    </div>
  );
}

/** The contest's slug, from the address (contest/<slug>/live). */
function useSlug(): string {
  const { pathname } = useContest();
  return /\/contest\/([a-z0-9-]+)\//.exec(pathname)?.[1] ?? "";
}

export function ComputerOnly() {
  return (
    <div className="kit-state">
      <h1 className="kit-state-title">This contest is taken on a computer</h1>
      <p className="kit-state-body">
        Open this page on a laptop or desktop at least {LOBBY_MIN_WIDTH} px wide, in Chrome, Edge or Firefox. If you are
        on a computer, make the window wider.
      </p>
    </div>
  );
}

function StepHead({ title, children }: { readonly title: string; readonly children?: ReactNode }) {
  return (
    <header className="ct-step-head">
      <h2 className="ct-title">{title}</h2>
      {children === undefined ? null : <p className="ct-lede">{children}</p>}
    </header>
  );
}

function Problem({ children }: { readonly children: ReactNode }) {
  return (
    <p className="ct-field-error" role="alert">
      <CircleAlert aria-hidden="true" />
      {children}
    </p>
  );
}

// --- a guardian's consent (§12.2) ----------------------------------------------------------------------------------------

export function GuardianStep({ slug, onDone }: { readonly slug: string; readonly onDone: () => void }) {
  const { site, client } = useContest();
  const queryClient = useQueryClient();
  const id = useId();
  const key = contestKey(site, "guardian", slug);
  const state = useQuery({ queryKey: key, queryFn: () => client.guardian(slug), refetchInterval: (q) => (q.state.data?.state === "pending" ? 5000 : false) });
  const [name, setName] = useState("");
  const [channel, setChannel] = useState<"email" | "phone">("email");
  const [contact, setContact] = useState("");
  const ask = useMutation({ mutationFn: () => client.askGuardian(slug, { channel, contact: contact.trim(), guardianName: name.trim() }), onSuccess: (next) => queryClient.setQueryData(key, next) });
  const resend = useMutation({ mutationFn: () => client.resendGuardian(slug), onSuccess: (next) => queryClient.setQueryData(key, next) });
  const given = state.data?.state === "given";
  useEffect(() => {
    if (given) onDone();
  }, [given, onDone]);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (name.trim() !== "" && contact.trim() !== "" && !ask.isPending) ask.mutate();
  };
  const view = state.data;
  const asking = view === undefined || view.state === "none" || view.state === "refused" || view.state === "expired" || view.state === "revoked";
  return (
    <>
      <StepHead title="A parent's or guardian's consent">
        You said you are under 18. The contest opens for you once a parent or guardian agrees, on a page of their own: we send
        them a link.
      </StepHead>
      {state.isError ? <Problem>Could not load where the consent stands. Try again in a moment.</Problem> : null}
      {view?.state === "refused" ? <p className="ct-callout">They did not agree. You can ask them again, or ask someone else who is your guardian.</p> : null}
      {view?.state === "expired" ? <p className="ct-callout">The link expired before they answered. Send a new one.</p> : null}
      {view?.state === "pending" ? (
        <div className="ct-stack" role="status">
          <p>
            A link went to <b>{view.contactMasked ?? "your guardian"}</b>
            {view.guardianName === null ? "" : ` for ${view.guardianName}`}. Waiting for them to answer
            {view.codeExpiresAt === null ? "" : `; it works until ${whenOf(view.codeExpiresAt)}`}.
          </p>
          <button type="button" className="ct-btn" disabled={resend.isPending || view.sendsLeft === 0} onClick={() => resend.mutate()}>
            <RefreshCw aria-hidden="true" />
            Send the link again ({view.sendsLeft} left)
          </button>
          {resend.isError ? <Problem>Sending again did not work. Wait a minute, then try.</Problem> : null}
        </div>
      ) : null}
      {asking ? (
        <form className="ct-form ct-narrow" onSubmit={submit} aria-label="Ask a guardian">
          <div className="ct-field">
            <label htmlFor={`${id}-name`}>Their name</label>
            <input id={`${id}-name`} required maxLength={120} value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <fieldset className="ct-fieldset">
            <legend>Send the link by</legend>
            <label className="ct-check">
              <input type="radio" name={`${id}-ch`} checked={channel === "email"} onChange={() => setChannel("email")} />
              <span>Email</span>
            </label>
            <label className="ct-check">
              <input type="radio" name={`${id}-ch`} checked={channel === "phone"} onChange={() => setChannel("phone")} />
              <span>Phone (SMS)</span>
            </label>
          </fieldset>
          <div className="ct-field">
            <label htmlFor={`${id}-contact`}>{channel === "email" ? "Their email" : "Their phone number"}</label>
            <input id={`${id}-contact`} required type={channel === "email" ? "email" : "tel"} value={contact} onChange={(e) => setContact(e.target.value)} />
            <span className="ct-help">Not your own: the link is for them alone.</span>
          </div>
          {ask.isError ? <Problem>{codeOf(ask.error) === "guardian_contact_is_learner" ? "That is your own email or phone, or another learner's. Give your guardian's." : "Sending did not work. Try again in a moment."}</Problem> : null}
          <button type="submit" className="ct-btn ct-btn-pri" disabled={ask.isPending}>
            Send them the link
          </button>
        </form>
      ) : null}
    </>
  );
}

// --- the notice (L5) -----------------------------------------------------------------------------------------------------

export function ConsentStep({ notice, onAgree }: { readonly notice: ContestNotice | null; readonly onAgree: (consent: { readonly noticeVersion: number; readonly noticeHash: string }) => void }) {
  const [ticked, setTicked] = useState(false);
  if (notice === null)
    return (
      <>
        <StepHead title="Your consent" />
        <p className="ct-callout" role="status">
          This contest cannot open yet: its organisers have not set up their privacy notice. Nothing is collected until they do.
        </p>
      </>
    );
  return (
    <>
      <StepHead title="What is collected, and your consent">
        Read what this contest records and why. Agreeing records this notice exactly as shown.
      </StepHead>
      <div className="ct-card ct-notice-card">
        <NoticeText notice={notice} />
      </div>
      <label className="ct-check">
        <input type="checkbox" checked={ticked} onChange={(e) => setTicked(e.target.checked)} />
        <span>I have read the notice, and I agree to what it says is collected during this contest.</span>
      </label>
      <button type="button" className="ct-btn ct-btn-pri" disabled={!ticked} onClick={() => onAgree({ noticeVersion: notice.version, noticeHash: notice.hash })}>
        I agree
      </button>
    </>
  );
}

// --- the devices -----------------------------------------------------------------------------------------------------------

type DeviceState = "idle" | "asking" | "on" | "refused";

/**
 * Turn on what the contest watches with: the camera, the microphone (its loudness only), the whole screen. Then the
 * attempt is made (or picked up again) by `onReady`.
 */
export function DevicesStep({
  policy,
  media,
  onMedia,
  onReady,
  entering,
  enterProblem,
  pin = "",
  onPin,
}: {
  readonly policy: ProctoringPolicy;
  readonly media: ContestMedia;
  readonly onMedia: () => void;
  readonly onReady: () => void;
  readonly entering: boolean;
  readonly enterProblem: string | null;
  /** The start PIN typed (a classroom contest's, policy.startPin). */
  readonly pin?: string;
  readonly onPin?: (pin: string) => void;
}) {
  const wantsCamera = needsCamera(policy);
  const wantsMic = policy.audio === true;
  const wantsScreen = policy.screenShare === true;
  const [camera, setCamera] = useState<DeviceState>(media.camera === null ? "idle" : "on");
  const [mic, setMic] = useState<DeviceState>(media.mic === null ? "idle" : "on");
  const [screen, setScreen] = useState<DeviceState>(media.screen === null ? "idle" : "on");
  const [screenNote, setScreenNote] = useState<string | null>(null);
  const [twoScreens, setTwoScreens] = useState(() => policy.singleScreen === "require" && extendedDisplay());

  const startCamera = async () => {
    setCamera("asking");
    try {
      media.camera?.stop();
      media.camera = await openCamera();
      media.camera.onEnded(() => {
        media.camera = null;
        setCamera("refused");
        onMedia();
      });
      setCamera("on");
    } catch {
      setCamera("refused");
    }
    onMedia();
  };
  const startMic = async () => {
    setMic("asking");
    try {
      media.mic = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      setMic("on");
    } catch {
      setMic("refused");
    }
    onMedia();
  };
  const startScreen = async () => {
    setScreen("asking");
    setScreenNote(null);
    try {
      media.screen = await shareScreen();
      media.screen.onEnded(() => {
        media.screen = null;
        setScreen("refused");
        setScreenNote("Sharing stopped. Share the entire screen again.");
        onMedia();
      });
      setScreen("on");
    } catch (error) {
      setScreen("refused");
      setScreenNote(error instanceof ScreenShareUnavailable && error.reason === "window" ? "That was a window or a tab. Choose the entire screen." : "Sharing was not allowed. Try again, and allow it.");
    }
    onMedia();
  };

  const ready = (!wantsCamera || camera === "on") && (!wantsMic || mic === "on") && (!wantsScreen || screen === "on") && !twoScreens;
  return (
    <>
      <StepHead title="Turn on your devices">
        {wantsCamera || wantsScreen ? "The contest watches with these until it ends. The browser asks for each: allow it." : "Nothing to turn on for this contest: it watches the browser only."}
      </StepHead>
      <ul className="ct-card ct-sys">
        {wantsCamera ? (
          <DeviceRow icon={<Camera aria-hidden="true" />} name="Camera" state={camera} onStart={() => void startCamera()} note={camera === "refused" ? "Allow the camera for this site, and close other apps that use it." : null} />
        ) : null}
        {wantsMic ? <DeviceRow icon={<Mic aria-hidden="true" />} name="Microphone (loudness only, no sound is sent)" state={mic} onStart={() => void startMic()} note={mic === "refused" ? "Allow the microphone for this site." : null} /> : null}
        {wantsScreen ? <DeviceRow icon={<MonitorUp aria-hidden="true" />} name="Share your entire screen" state={screen} onStart={() => void startScreen()} note={screenNote} /> : null}
      </ul>
      {twoScreens ? (
        <div className="ct-stack">
          <Problem>A second screen is connected. This contest does not start while one is: unplug it.</Problem>
          <button type="button" className="ct-btn" onClick={() => setTwoScreens(extendedDisplay())}>
            I unplugged it
          </button>
        </div>
      ) : null}
      {wantsScreen ? <p className="ct-small ct-muted">Pictures of the screen are taken during the contest. Close anything personal now.</p> : null}
      {policy.startPin === true && onPin !== undefined ? (
        <div className="ct-field">
          <label htmlFor="ct-start-pin">Start PIN</label>
          <input id="ct-start-pin" inputMode="numeric" autoComplete="off" maxLength={6} value={pin} onChange={(e) => onPin(e.target.value.replace(/\D/g, ""))} />
          <p className="ct-small ct-muted">The six digits on the invigilator&apos;s screen.</p>
        </div>
      ) : null}
      {enterProblem === null ? null : <Problem>{enterProblem}</Problem>}
      <button type="button" className="ct-btn ct-btn-pri" disabled={!ready || entering || (policy.startPin === true && onPin !== undefined && pin.length !== 6)} aria-busy={entering || undefined} onClick={onReady}>
        {entering ? "One moment…" : "Continue"}
      </button>
    </>
  );
}

function DeviceRow({ icon, name, state, onStart, note }: { readonly icon: ReactNode; readonly name: string; readonly state: DeviceState; readonly onStart: () => void; readonly note: string | null }) {
  return (
    <li className="ct-sys-row">
      <span className="ct-ic-box">{icon}</span>
      <span className="ct-sys-name">
        <b>{name}</b>
        {note === null ? null : <span className="ct-small ct-t-red">{note}</span>}
      </span>
      {state === "on" ? (
        <span className="ct-t-tick ct-inline">
          <CircleCheck aria-hidden="true" />
          On
        </span>
      ) : (
        <button type="button" className="ct-btn ct-btn-sm" disabled={state === "asking"} onClick={onStart}>
          {state === "refused" ? "Try again" : "Turn on"}
        </button>
      )}
    </li>
  );
}

// --- who they are (L6) ---------------------------------------------------------------------------------------------------

export function IdentityStep({ client, camera, onDone }: { readonly client: ContestClient; readonly camera: CameraStream | null; readonly onDone: () => void }) {
  // The camera the devices step started is lent, not handed over: the capture's own stop leaves it running.
  const open = useMemo(() => (camera === null ? openCamera : () => Promise.resolve<CameraStream>({ ...camera, stop: () => undefined })), [camera]);
  return (
    <>
      <StepHead title="Who you are">
        A photo of you, then of a photo ID: a college ID, or an Aadhaar card with its first 8 digits covered. A person
        compares them with your account's name; no AI looks at them.
      </StepHead>
      <IdentityCapture
        open={open}
        onSubmit={async (selfie, id) => {
          await client.identity(selfie, id);
          onDone();
        }}
      />
    </>
  );
}

// --- the phone on the desk (L7, Maximum) ---------------------------------------------------------------------------------

/** A QR code drawn from the server's modules ("1" dark), as one path: no library on the page (§5.2 #75). */
export function QrCode({ modules, label }: { readonly modules: readonly string[]; readonly label: string }) {
  const size = modules.length;
  // Lane C7's drawing (eye.ts qrPath): a run of dark modules is one rectangle, inside the quiet zone of 4.
  const path = qrPath(modules);
  return (
    <svg className="ct-qr" viewBox={`0 0 ${size + 8} ${size + 8}`} role="img" aria-label={label} shapeRendering="crispEdges">
      <rect width={size + 8} height={size + 8} className="ct-qr-bg" />
      <path d={path} className="ct-qr-fg" />
    </svg>
  );
}

export function EyeStep({ client, onDone }: { readonly client: ContestClient; readonly onDone: () => void }) {
  const [link, setLink] = useState<EyeLink | null>(null);
  const [state, setState] = useState<EyeState | null>(null);
  const [shown, setShown] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const now = useServerNow();

  const newLink = async () => {
    setBusy(true);
    setProblem(null);
    setShown(false);
    try {
      setLink(await client.eyeLink());
      setState(await client.eye());
    } catch (error) {
      // A phone already linked (claimed, paired or lost): its state shows; the learner confirms it or changes phone.
      if (codeOf(error) === "eye_in_use") setState(await client.eye().catch(() => null));
      else setProblem("Could not make a code. Try again in a moment.");
    }
    setBusy(false);
  };

  useEffect(() => {
    let stopped = false;
    void client.eye().then(
      (s) => {
        if (stopped) return;
        setState(s);
        // No code in hand (a code is only shown when it is made: a reload loses it): make one, unless a phone is
        // there, or was (lost: it may come back, or the learner changes it below).
        if (s.state === "none" || s.state === "expired" || s.state === "revoked" || s.state === "waiting") void newLink();
      },
      () => !stopped && void newLink(),
    );
    const timer = setInterval(() => {
      void client.eye().then((s) => !stopped && setState(s), () => undefined);
    }, 3000);
    return () => {
      stopped = true;
      clearInterval(timer);
    };
    // Once: the timer keeps the state fresh.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [client]);

  const confirm = async (yes: boolean) => {
    setBusy(true);
    try {
      const next = await client.confirmEye(yes);
      setState(next);
      if (!yes) await newLink();
    } catch (error) {
      if (codeOf(error) === "no_phone_waiting") {
        setProblem("No phone is waiting to be confirmed: open the link on your phone first.");
        setState(await client.eye().catch(() => null));
      } else setProblem("That did not reach Parikshaa. Try again.");
    }
    setBusy(false);
  };
  const change = async () => {
    setBusy(true);
    try {
      await client.dropEye();
    } catch {
      // A new code replaces it either way.
    }
    setBusy(false);
    await newLink();
  };

  const s = state?.state ?? "none";
  const ago = state?.lastPhotoAt == null ? null : Math.max(0, Math.round((now - Date.parse(state.lastPhotoAt)) / 1000));
  return (
    <>
      <StepHead title="Your phone as a second camera">
        Place the phone 1 to 1.5 m away, at your side at about 45°, in landscape, so it sees you, the laptop's screen, the
        keyboard and your hands. Open its camera on the link below.
      </StepHead>
      {s === "paired" ? (
        <div className="ct-stack" role="status">
          <p className="ct-t-tick ct-inline">
            <CircleCheck aria-hidden="true" />
            Phone connected{ago === null ? "" : ` (last photo ${ago} s ago)`}.
          </p>
          <div className="ct-actions-row">
            <button type="button" className="ct-btn ct-btn-pri" onClick={onDone}>
              Continue
            </button>
            <button type="button" className="ct-btn" disabled={busy} onClick={() => void change()}>
              Change phone
            </button>
          </div>
        </div>
      ) : s === "claimed" ? (
        <div className="ct-stack" role="status">
          <p>
            <Smartphone aria-hidden="true" className="ct-ic-inline" />A phone joined: <b>{state?.phoneLabel ?? "a phone"}</b>. Is this yours?
          </p>
          <div className="ct-actions-row">
            <button type="button" className="ct-btn ct-btn-pri" disabled={busy} onClick={() => void confirm(true)}>
              Yes, it is mine
            </button>
            <button type="button" className="ct-btn" disabled={busy} onClick={() => void confirm(false)}>
              No: make a new code
            </button>
          </div>
        </div>
      ) : s === "lost" ? (
        <div className="ct-stack" role="status">
          <p className="ct-t-coin">
            The phone lost contact{ago === null ? "" : ` (last photo ${ago} s ago)`}. Check that it is on, unlocked and on the
            network, or connect another phone.
          </p>
          <div className="ct-actions-row">
            <button type="button" className="ct-btn" disabled={busy} onClick={() => void change()}>
              Change phone
            </button>
          </div>
        </div>
      ) : link === null ? (
        <div className="ct-stack">
          <p className="ct-muted">{busy ? "Making a code…" : "No code on this page."}</p>
          {busy ? null : (
            <div className="ct-actions-row">
              <button type="button" className="ct-btn ct-btn-pri" onClick={() => void newLink()}>
                Make a new code
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="ct-eye">
          <div className={cx("ct-qr-box", !shown && "ct-blurred")}>
            <QrCode modules={link.qr.modules} label={shown ? "QR code for your phone" : "QR code, hidden until you show it"} />
          </div>
          <div className="ct-stack">
            <button type="button" className="ct-btn" onClick={() => setShown((was) => !was)} aria-pressed={shown}>
              {shown ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
              {shown ? "Hide the code" : "Show the code"}
            </button>
            <p className="ct-small ct-muted">It stays hidden until you show it, so a neighbour in a lab cannot scan it.</p>
            {shown ? (
              <p>
                Or type it on the phone at <b className="ct-mono">{link.url}</b>: <b className="ct-mono">{link.code}</b>
              </p>
            ) : null}
            <p className="ct-small" role="status">
              {s === "waiting" ? `Waiting for your phone… The code works until ${whenOf(link.expiresAt)}.` : s === "expired" ? "The code expired." : "Waiting for your phone…"}
            </p>
            {s === "expired" || s === "revoked" ? (
              <button type="button" className="ct-btn" disabled={busy} onClick={() => void newLink()}>
                Make a new code
              </button>
            ) : null}
          </div>
        </div>
      )}
      {problem === null ? null : <Problem>{problem}</Problem>}
    </>
  );
}

// --- the waiting room (L8) ---------------------------------------------------------------------------------------------

export function RulesStep({ brief, revealAt, started, paused, fullscreenNeeded, onStart }: { readonly brief: ContestBrief; readonly revealAt: string; readonly started: boolean; readonly paused: boolean; readonly fullscreenNeeded: boolean; readonly onStart: () => Promise<boolean> }) {
  const now = useServerNow();
  const left = (Date.parse(revealAt) - now) / 1000;
  const [refused, setRefused] = useState(false);
  const go = async () => setRefused(!(await onStart()));
  return (
    <>
      <StepHead title={started ? "The contest has started" : "Ready: the rules, once more"}>
        {started ? "Go full screen to open the problems." : "The problems open by themselves at the start. Until then, read the rules."}
      </StepHead>
      <ol className="ct-rules">
        {brief.rules.map((rule, i) => (
          <li key={i}>
            <span className="ct-num" aria-hidden="true">
              {i + 1}
            </span>
            <span>{rule}</span>
          </li>
        ))}
      </ol>
      {paused ? <p className="ct-callout ct-tone-coin" role="status">The contest is paused by an invigilator. The problems open when it resumes.</p> : null}
      <div className="ct-start">
        {!started ? (
          <p className="ct-count-big" role="timer" aria-label={leftInWords(left).replace(" left", " to the start")}>
            {clockOf(left)}
          </p>
        ) : null}
        {fullscreenNeeded || started ? (
          <button type="button" className="ct-btn ct-btn-pri ct-btn-lg" onClick={() => void go()}>
            <Maximize aria-hidden="true" />
            {fullscreenNeeded ? (started ? "Go full screen and start" : "Go full screen") : "Start"}
          </button>
        ) : null}
        {refused && fullscreenNeeded ? <Problem>The browser did not go full screen. Press the button again, or press F11.</Problem> : null}
        {fullscreenNeeded ? <p className="ct-small ct-muted">Full screen stays on for the whole contest. Leaving it is recorded{brief.proctoring.fullscreen?.autoSubmitAfter == null ? "" : `, and after ${brief.proctoring.fullscreen.autoSubmitAfter} exits the contest is submitted`}.</p> : null}
      </div>
    </>
  );
}
