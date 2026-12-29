import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CalendarClock, CalendarX2, Camera as CameraIcon, Check, CircleAlert, CircleCheck, Copy, FileCheck2, Hourglass, IdCard, Laptop, ListChecks, Lock, MapPinOff, Maximize2, Mic, MonitorUp, Play, Timer, UserRoundCheck, type LucideIcon } from "lucide-react";
import type { ProctoringPolicy } from "@parikshaa/core/browser";
import { useMedia } from "@parikshaa/brand/kit";
import { ParikshaaClient, type Briefing, type Notice } from "../api.ts";
import { App } from "../App.tsx";
import { CameraUnavailable, openCamera, type Camera } from "../camera.ts";
import { currentShare, shareScreen, ScreenShareUnavailable } from "../screen.ts";
import { checkMicrophone, MicrophoneUnavailable } from "../voice.ts";
import { roomError, type RoomApplication, type RoomError, type TestOpening } from "./client.ts";
import { about, applicationHref, Card, clockWords, Frame, Loading, minutesWords, RULE, stepOf, Tag, To, Trouble, useLoaded, useNow, whenInIndia, type RoomProps } from "./parts.tsx";

/**
 * The door to a job's online test (docs/HIRE-V2.md §10 P12, B23; mock `check`): the privacy notice, the camera and mic,
 * the whole screen, then the rules, one at a time. Nothing starts before the last button. The test itself is the exam
 * page as it stands, opened here with the token the API gives, so a screen shared at the door stays shared inside.
 *
 * The steps come from the test's own policy ({@link stepsOf}). A step more (the phone camera of strict proctoring,
 * lane L5) is a name there, its words in {@link STEP} and its body in {@link Steps}.
 */

type StepName = "notice" | "camera" | "screen" | "rules";
const STEP: Readonly<Record<StepName, { readonly icon: LucideIcon; readonly title: string; readonly sub: string }>> = {
  notice: { icon: Lock, title: "Your data", sub: "What is kept, why, and for how long" },
  camera: { icon: CameraIcon, title: "Camera and mic", sub: "So we can see it is you" },
  screen: { icon: MonitorUp, title: "Whole screen", sub: "One screen, shared for the whole test" },
  rules: { icon: ListChecks, title: "Rules", sub: "Short, and the same for everyone" },
};

const needsCamera = (policy: ProctoringPolicy | null) => policy !== null && (policy.identity || policy.snapshotEverySeconds !== null);
const needsMic = (policy: ProctoringPolicy | null) => policy?.audio === true;
const needsScreen = (policy: ProctoringPolicy | null) => policy?.screenShare === true;

export const stepsOf = (brief: Briefing): readonly StepName[] => [
  ...(brief.notice === null ? [] : (["notice"] as const)),
  ...(needsCamera(brief.proctoring) || needsMic(brief.proctoring) ? (["camera"] as const) : []),
  ...(needsScreen(brief.proctoring) ? (["screen"] as const) : []),
  "rules",
];

/** Why the test did not open, where the page can say more than the server's words. */
type Shut = { readonly kind: "early"; readonly opensAt: string } | { readonly kind: "closed"; readonly closesAt: string } | { readonly kind: "waiting" } | { readonly kind: "outside" } | { readonly kind: "unavailable" };

export default function TestDoor(props: RoomProps) {
  const { client, applicationId: id, nav } = props;
  const { it, again } = useLoaded(async () => {
    const [application, brief] = await Promise.all([client.application(id), client.briefing(id)]);
    return { application, brief };
  }, id);
  const [token, setToken] = useState<string | null>(null);
  const [shut, setShut] = useState<Shut | null>(null);
  const [failed, setFailed] = useState<RoomError | null>(null);
  const [busy, setBusy] = useState(false);
  const opening = useRef<TestOpening>({});

  /** Opens the test, or goes on with it. A refusal says what is missing: the page then asks for that. */
  const open = useCallback(
    async (more: TestOpening = {}) => {
      opening.current = { ...opening.current, ...more };
      setBusy(true);
      setFailed(null);
      try {
        const opened = await client.openTest(id, opening.current);
        setShut(null);
        setToken(opened.token);
      } catch (caught) {
        const error = roomError(caught);
        const said = (key: string) => String(error.detail[key]);
        setToken(null);
        if (error.is("not_open_yet")) setShut({ kind: "early", opensAt: said("opensAt") });
        else if (error.is("window_closed")) setShut({ kind: "closed", closesAt: said("closesAt") });
        else if (error.is("waiting_for_start")) setShut({ kind: "waiting" });
        else if (error.is("outside_network")) setShut({ kind: "outside" });
        else if (error.is("out_of_credits")) setShut({ kind: "unavailable" });
        // The notice changed, or the camera is asked for after all: read what the test asks again, and start over.
        else if (error.is("consent_required") || error.is("camera_required")) {
          opening.current = {};
          again();
        } else setFailed(error);
      }
      setBusy(false);
    },
    [client, id, again],
  );

  // Held until everyone is let in: asked again every few seconds.
  useEffect(() => {
    if (shut?.kind !== "waiting") return;
    const timer = setInterval(() => void open(), 5_000);
    return () => clearInterval(timer);
  }, [shut, open]);

  const phone = useMedia("(pointer: coarse) and (max-width: 820px)");
  const [onPhone, setOnPhone] = useState(false);

  if (token !== null) return <Exam key={token} token={token} nav={nav} applicationId={id} onExpired={() => void open()} />;

  const back = applicationHref(id);
  const frame = (sub: string, children: ReactNode, main = "dn1") => (
    <Frame nav={nav} back={back} title="Get ready" sub={sub} main={main}>
      {children}
    </Frame>
  );
  if (it.state === "loading") return frame("", <Loading label="Opening your test…" />);
  if (it.state === "error") return frame("", <Trouble error={it.error} retry={again} nav={nav} applicationId={id} />);
  const { application, brief } = it.data;
  const sub = about(application);
  const mine = (
    <To nav={nav} href={back} className="btn">
      Your application
    </To>
  );

  if (failed !== null) return frame(sub, <Trouble error={failed} retry={() => void open()} nav={nav} applicationId={id} />);
  if (shut?.kind === "waiting")
    return frame(
      sub,
      <Card icon={Hourglass} title="Waiting for the start">
        <p className="sub" role="status">
          The test begins for everyone together. Leave this page open and you are let in.
        </p>
      </Card>,
    );
  if (shut?.kind === "outside")
    return frame(
      sub,
      <Card icon={MapPinOff} tone={3} title="This test opens only from the place it is held">
        <p className="sub">Use the network you were told to use, then try again.</p>
        <button type="button" className="btn pri" disabled={busy} onClick={() => void open()}>
          Try again
        </button>
      </Card>,
    );
  if (shut?.kind === "unavailable")
    return frame(
      sub,
      <Card icon={CircleAlert} tone={3} title="The test cannot open right now">
        <p className="sub" role="alert">
          This is on the company's side, not yours, and {application.company.name} has been told. Try again later today. If time runs short, write to them.
        </p>
        <div className="row wrap">
          <button type="button" className="btn pri" disabled={busy} onClick={() => void open()}>
            Try again
          </button>
          {mine}
        </div>
      </Card>,
    );
  if (shut?.kind === "early" || (!brief.started && client.now() < Date.parse(brief.opensAt)))
    return frame(sub, <Early opensAt={shut?.kind === "early" ? shut.opensAt : brief.opensAt} client={client} onOpen={() => (setShut(null), again())} />);
  if (shut?.kind === "closed" || client.now() >= Date.parse(brief.closesAt))
    return frame(
      sub,
      <Card icon={CalendarX2} tone={3} title="The time for this test is over">
        <p className="sub">It closed on {whenInIndia(shut?.kind === "closed" ? shut.closesAt : brief.closesAt)}, India time. If something kept you from it, write to {application.company.name}: they can give you more time.</p>
        {mine}
      </Card>,
    );

  // A phone cannot share its screen; without that, whoever has nothing else may go on.
  const phoneCan = !needsScreen(brief.proctoring);
  if (phone && !onPhone) return frame(sub, <OnComputer brief={brief} email={props.me.email} {...(phoneCan ? { onPhone: () => setOnPhone(true) } : {})}>{mine}</OnComputer>);

  if (brief.started)
    return frame(
      sub,
      <Card icon={Timer} title="Your test is open">
        <p className="sub">What you have saved is there, and the clock is still running.{needsScreen(brief.proctoring) ? " You are asked to share your screen again." : ""}</p>
        <button type="button" className="btn grn l" disabled={busy} onClick={() => void open()}>
          <Play className="i" aria-hidden="true" />
          {busy ? "Opening…" : "Go on with the test"}
        </button>
      </Card>,
    );
  return (
    <Frame nav={nav} back={back} title="Get ready" sub={sub} right={<span className="mut sm hide">Nothing starts until the last step</span>} main="ckm">
      <Steps key={brief.notice?.version ?? 0} brief={brief} application={application} busy={busy} onStart={(asked) => void open(asked)} />
    </Frame>
  );
}

// --- the steps ----------------------------------------------------------------------------------------------------------

function Steps({ brief, application, busy, onStart }: { readonly brief: Briefing; readonly application: RoomApplication; readonly busy: boolean; readonly onStart: (asked: TestOpening) => void }) {
  const steps = stepsOf(brief);
  const policy = brief.proctoring;
  const [at, setAt] = useState(0);
  const [agreed, setAgreed] = useState(false);
  const [camera, setCamera] = useState<Camera | null>(null);
  const [mic, setMic] = useState(false);
  const [shared, setShared] = useState(() => currentShare() !== null);
  const [known, setKnown] = useState(false);
  const step = steps[at]!;
  const heading = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  // The step's own box is read out when it comes, not only seen.
  useEffect(() => {
    if (moved.current) heading.current?.focus();
    moved.current = true;
  }, [at]);
  // The camera is seen here only: the test opens it for itself.
  const held = useRef(camera);
  held.current = camera;
  const started = useRef(false);
  useEffect(
    () => () => {
      held.current?.stop();
      if (!started.current) currentShare()?.stop();
    },
    [],
  );

  const ready: Readonly<Record<StepName, boolean>> = {
    notice: agreed,
    camera: (!needsCamera(policy) || camera !== null) && (!needsMic(policy) || mic),
    screen: shared,
    rules: known,
  };
  // As far as every step before is done: one that stopped (the share, the camera) is asked for again.
  const reach = steps.findIndex((s) => !ready[s]);
  const furthest = reach === -1 ? steps.length - 1 : reach;
  const all = reach === -1;
  const start = () => {
    started.current = true;
    camera?.stop();
    onStart({ ...(brief.notice === null ? {} : { consent: { noticeVersion: brief.notice.version } }), ...(needsCamera(policy) ? { camera: true } : {}) });
  };

  return (
    <>
      <ol className="cks" aria-label="Steps before the test">
        {steps.map((name, i) => {
          const { icon: Mark, title, sub } = STEP[name];
          const done = i !== at && ready[name] && i < Math.max(at, furthest);
          const words = name === "camera" && !needsMic(policy) ? "Camera" : name === "camera" && !needsCamera(policy) ? "Mic" : title;
          return (
            <li key={name} className={i === at ? "n" : done ? "y" : ""}>
              <button type="button" aria-label={`${words}. ${sub}${done ? ". Done" : ""}`} aria-current={i === at ? "step" : undefined} disabled={i > furthest && i > at} onClick={() => setAt(i)}>
                <span className="nd">{done ? <Check className="i" aria-hidden="true" /> : <Mark className="i" aria-hidden="true" />}</span>
                <span className="grow">
                  <b>{words}</b>
                  <small>{sub}</small>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <section className="box" aria-label={STEP[step].title}>
        <div className="ckx" ref={heading} tabIndex={-1}>
          {step === "notice" ? (
            <NoticeStep notice={brief.notice!} agreed={agreed} onAgree={setAgreed} />
          ) : step === "camera" ? (
            <CameraStep policy={policy!} camera={camera} onCamera={setCamera} mic={mic} onMic={setMic} />
          ) : step === "screen" ? (
            <ScreenStep shared={shared} onShared={setShared} pictures={policy?.screenSnapshotEverySeconds != null} />
          ) : (
            <RulesStep brief={brief} application={application} known={known} onKnown={setKnown} />
          )}
        </div>
        <div className="sh-f">
          {at === 0 ? null : (
            <button type="button" className="btn" onClick={() => setAt(at - 1)}>
              Back
            </button>
          )}
          <span className="grow" />
          {step === "rules" ? (
            <button type="button" className="btn grn l" disabled={!all || busy} onClick={start}>
              <Play className="i" aria-hidden="true" />
              {busy ? "Opening…" : "Start the test"}
            </button>
          ) : (
            <button type="button" className="btn pri" disabled={!ready[step]} onClick={() => setAt(at + 1)}>
              Next
            </button>
          )}
        </div>
      </section>
    </>
  );
}

function NoticeStep({ notice, agreed, onAgree }: { readonly notice: Notice; readonly agreed: boolean; readonly onAgree: (agreed: boolean) => void }) {
  const hi = notice.translations?.hi;
  const [hindi, setHindi] = useState(false);
  const own = hindi && hi !== undefined ? hi : notice;
  const lang = hindi && hi !== undefined ? "hi" : undefined;
  return (
    <>
      <div className="row wrap">
        <h2>What is kept about you</h2>
        {hi === undefined ? null : (
          <button type="button" className="btn s" lang={hindi ? "en" : "hi"} onClick={() => setHindi(!hindi)}>
            {hindi ? "Read in English" : "हिन्दी में पढ़ें"}
          </button>
        )}
      </div>
      <div className="ntc">
        <dl className="dl3">
          <div>
            <dt>Who keeps it</dt>
            <dd>{notice.controllerName}</dd>
          </div>
          <div>
            <dt>Why</dt>
            <dd>{notice.purpose}</dd>
          </div>
          <div>
            <dt>For how long</dt>
            <dd>{notice.retentionDays} days</dd>
          </div>
          <div>
            <dt>Questions</dt>
            <dd>
              {notice.grievance.name},{" "}
              <a className="ul" href={`mailto:${notice.grievance.email}`}>
                {notice.grievance.email}
              </a>
            </dd>
          </div>
        </dl>
        <div lang={lang}>
          <h3>{lang === "hi" ? "क्या रखा जाता है" : "What is collected"}</h3>
          <ul>
            {own.collected.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div lang={lang}>
          <h3>{lang === "hi" ? "आपके अधिकार" : "Your rights"}</h3>
          <ul>
            {own.rights.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <label className="ckl">
          <input type="checkbox" checked={agreed} onChange={(event) => onAgree(event.target.checked)} />
          <span>I have read this, and I agree.</span>
        </label>
      </div>
    </>
  );
}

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

function CameraStep({ policy, camera, onCamera, mic, onMic }: { readonly policy: ProctoringPolicy; readonly camera: Camera | null; readonly onCamera: (camera: Camera | null) => void; readonly mic: boolean; readonly onMic: (on: boolean) => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const camOk = !needsCamera(policy) || camera !== null;
  const micOk = !needsMic(policy) || mic;
  const done = camOk && micOk;
  useEffect(() => {
    if (camera === null || video.current === null) return;
    video.current.srcObject = camera.stream;
    void video.current.play?.()?.catch(() => undefined);
  }, [camera]);
  const allow = async () => {
    setFailure(null);
    setBusy(true);
    try {
      if (!camOk) {
        const opened = await openCamera();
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
  const what = needsCamera(policy) && needsMic(policy) ? "camera and mic" : needsCamera(policy) ? "camera" : "mic";
  return (
    <div className="g2">
      <figure className="vt">
        {camera === null ? <CameraIcon className="i" aria-hidden="true" /> : <video ref={video} muted playsInline aria-label="Your camera's picture" />}
        <figcaption>{camera === null ? "Off" : "Your camera"}</figcaption>
      </figure>
      <div className="stackg">
        <h2>{done ? (needsCamera(policy) ? "We can see you" : "Your mic works") : `Turn on your ${what}`}</h2>
        <p className="sub">{done && needsCamera(policy) ? "Sit so that your whole face is clear, with light in front of you." : "Your browser asks first. Press Allow."}</p>
        {needsMic(policy) ? (
          <p className="mut sm row">
            <Mic className="i" aria-hidden="true" />
            The mic measures loudness. In this test, your voice is not recorded.
          </p>
        ) : null}
        <div role="status">
          {done ? (
            <Tag tone="g" icon={CircleCheck}>
              Working
            </Tag>
          ) : null}
        </div>
        {done ? null : (
          <button type="button" className="btn pri" disabled={busy} onClick={() => void allow()}>
            {failure === null ? `Allow the ${what}` : "Try again"}
          </button>
        )}
        {failure === null ? null : (
          <p className="err" role="alert">
            {failure}
          </p>
        )}
      </div>
    </div>
  );
}

function ScreenStep({ shared, onShared, pictures }: { readonly shared: boolean; readonly onShared: (shared: boolean) => void; readonly pictures: boolean }) {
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
      got.onEnded(() => onShared(false));
      onShared(true);
    } catch (error) {
      if (alive.current) setFailure(SCREEN_FAILED[error instanceof ScreenShareUnavailable ? error.reason : "unsupported"]);
    }
  };
  return (
    <>
      <h2>{shared ? "Your whole screen is shared" : "Share your whole screen"}</h2>
      <p className="sub">
        {shared ? "Keep it on until you finish. If it stops, the test asks for it again." : "Close anything private first: mail, chats, photos. Then choose the whole screen, not a window or a tab."}{" "}
        {pictures ? "Pictures of your screen are taken during the test." : "No picture of it is kept: only when sharing stops and starts."}
      </p>
      <div role="status">
        {shared ? (
          <Tag tone="g" icon={CircleCheck}>
            Shared
          </Tag>
        ) : null}
      </div>
      {shared ? null : (
        <button type="button" className="btn pri" onClick={() => void share()}>
          <MonitorUp className="i" aria-hidden="true" />
          {failure === null ? "Share the screen" : "Try again"}
        </button>
      )}
      {failure === null ? null : (
        <p className="err" role="alert">
          {failure}
        </p>
      )}
    </>
  );
}

const minutesOf = (ms: number) => Math.round(ms / 60_000);

function RulesStep({ brief, application, known, onKnown }: { readonly brief: Briefing; readonly application: RoomApplication; readonly known: boolean; readonly onKnown: (known: boolean) => void }) {
  const policy = brief.proctoring;
  const rule = stepOf(application, "assessment")?.aiRule ?? null;
  const ends = Math.min(...[policy?.tabSwitchAutoSubmitAfter, policy?.fullscreen?.autoSubmitAfter].filter((n): n is number => typeof n === "number"));
  const extra = brief.arrangements?.extraMinutes ?? 0;
  const seen = [
    ...(policy?.identity === true ? ["a photo of you and your ID"] : []),
    ...(policy?.snapshotEverySeconds == null ? [] : ["photos from your camera"]),
    ...(policy?.screenSnapshotEverySeconds == null ? [] : ["pictures of your screen"]),
    ...(policy?.browserEvents === true ? ["when you leave the page, copy or paste"] : []),
    ...(policy?.audio === true ? ["when it is loud around you"] : []),
  ];
  return (
    <>
      <h2>Before you start</h2>
      <ul className="kr">
        <li>
          <Timer className="i" aria-hidden="true" />
          <span>
            {minutesWords(minutesOf(brief.durationMs))}
            {extra > 0 ? `, and ${extra} more for you` : ""}, {brief.questionCount} {brief.questionCount === 1 ? "question" : "questions"}. The clock does not stop
          </span>
        </li>
        <li>
          <FileCheck2 className="i" aria-hidden="true" />
          <span>
            {brief.negativeMarks === 0 ? "No marks are taken away for a wrong answer" : `A wrong answer can cost up to ${brief.negativeMarks} ${brief.negativeMarks === 1 ? "mark" : "marks"}`}. {brief.allowRevision ? "You can change an answer until you finish" : "An answer you save cannot be changed"}
          </span>
        </li>
        {policy?.identity === true ? (
          <li>
            <IdCard className="i" aria-hidden="true" />
            <span>Keep your photo ID in your hand: the first thing inside is a photo of you and one of the ID</span>
          </li>
        ) : null}
        {policy?.browserEvents === true || policy?.fullscreen?.enforce === true ? (
          <li>
            <Maximize2 className="i" aria-hidden="true" />
            <span>
              Stay on the test's page{policy.fullscreen?.enforce === true ? ", in full screen" : ""}. If you leave by mistake, come back. {Number.isFinite(ends) ? `At ${ends} times, the test is handed in` : "It is noted with the time, and nothing ends on its own"}
            </span>
          </li>
        ) : null}
        <li>
          <UserRoundCheck className="i" aria-hidden="true" />
          <span>A person looks at everything noted before any decision</span>
        </li>
      </ul>
      {rule === null ? null : (
        <div className="row wrap">
          <Tag tone={RULE[rule].tone}>{RULE[rule].tag}</Tag>
          <span className="sub">{RULE[rule].say}</span>
        </div>
      )}
      <label className="ckl">
        <input type="checkbox" checked={known} onChange={(event) => onKnown(event.target.checked)} />
        <span>{seen.length === 0 ? "I have read the rules." : `I have read the rules, and I know that this is recorded: ${seen.join("; ")}.`}</span>
      </label>
    </>
  );
}

// --- before the steps -----------------------------------------------------------------------------------------------------

function Early({ opensAt, client, onOpen }: { readonly opensAt: string; readonly client: RoomProps["client"]; readonly onOpen: () => void }) {
  const now = useNow(client);
  const left = Date.parse(opensAt) - now;
  const openIt = useRef(onOpen);
  openIt.current = onOpen;
  const due = left <= 0;
  useEffect(() => {
    if (due) openIt.current();
  }, [due]);
  return (
    <Card icon={CalendarClock} title={`Opens on ${whenInIndia(opensAt)}`}>
      <p className="sub">India time{left < 86_400_000 ? <>, in {clockWords(left)}</> : null}. Leave this page open and it lets you in.</p>
      <ul className="kr">
        <li>
          <Laptop className="i" aria-hidden="true" />A laptop with a camera and a mic, plugged in
        </li>
        <li>
          <IdCard className="i" aria-hidden="true" />
          One photo ID
        </li>
      </ul>
    </Card>
  );
}

/** On a phone: the test wants a computer (P12). `onPhone`: it could still be taken here. */
function OnComputer({ brief, email, onPhone, children }: { readonly brief: Briefing; readonly email: string; readonly onPhone?: () => void; readonly children: ReactNode }) {
  const [copied, setCopied] = useState(false);
  const address = `${window.location.host}/my`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/my`);
      setCopied(true);
    } catch {
      // The address is on the page to read.
    }
  };
  return (
    <Card icon={Laptop} title="Open this on a computer">
      <p className="sub">
        This test takes {minutesWords(minutesOf(brief.durationMs))} and needs a laptop or desktop with Chrome or Edge{needsCamera(brief.proctoring) ? ", and a camera" : ""}. Nothing has started yet.
      </p>
      <ol className="kr">
        <li>
          <span aria-hidden="true">1.</span>
          <span>
            On the computer, open <b>{address}</b>
          </span>
        </li>
        <li>
          <span aria-hidden="true">2.</span>
          <span>
            Sign in as <b>{email}</b>
          </span>
        </li>
        <li>
          <span aria-hidden="true">3.</span>
          <span>Open this test before {whenInIndia(brief.closesAt)}, India time</span>
        </li>
      </ol>
      <div className="row wrap">
        <button type="button" className="btn pri" onClick={() => void copy()}>
          {copied ? <Check className="i" aria-hidden="true" /> : <Copy className="i" aria-hidden="true" />}
          <span aria-live="polite">{copied ? "Copied" : "Copy the address"}</span>
        </button>
        {children}
        {onPhone === undefined ? null : (
          <button type="button" className="btn" onClick={onPhone}>
            Take it on this phone
          </button>
        )}
      </div>
    </Card>
  );
}

// --- the test ---------------------------------------------------------------------------------------------------------------

/** The exam page as it stands, with this attempt's token, and the way back to the application once it is over. */
function Exam({ token, nav, applicationId, onExpired }: { readonly token: string; readonly nav: RoomProps["nav"]; readonly applicationId: string; readonly onExpired: () => void }) {
  const [client] = useState(() => new ParikshaaClient(token));
  // Its own memory: the exam's names for what it reads are not the portal's.
  const [queries] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false } } }));
  return (
    <QueryClientProvider client={queries}>
      <App
        client={client}
        onExpired={onExpired}
        onward={
          <div className="hr">
            <To nav={nav} href={applicationHref(applicationId)} className="btn pri">
              Track your application
            </To>
          </div>
        }
      />
    </QueryClientProvider>
  );
}
