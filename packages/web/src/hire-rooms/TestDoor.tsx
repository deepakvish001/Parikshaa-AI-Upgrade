import { use, useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { ProctoringPolicy } from "@parikshaa/core/browser";
import { ParikshaaClient, type Briefing, type Notice } from "../api.ts";
import type { Camera } from "../camera.ts";
import { ExamPage } from "../exam-page.ts";
import type { MyApplication } from "../hire/client.ts";
import { Button, ButtonLink, Tick } from "../hire/kit.tsx";
import { useMe } from "../hire/queries.ts";
import type { RoomProps } from "../hire/rooms.ts";
import { hrefs } from "../hire/routes.ts";
import { moment, plural } from "../hire/words.ts";
import { currentShare } from "../screen.ts";
import { roomError, useRooms, type RoomError, type RoomsClient, type TestOpening } from "./client.ts";
import { CameraStep, needsCamera, needsMic, needsScreen, ScreenStep } from "./devices.tsx";
import { Mark, type RoomIcon } from "./icons.tsx";
import { about, Card, clockWords, Frame, Points, Rule, stepOf, Trouble, useLoaded, useNow, Waiting } from "./room-kit.tsx";
import { Stepper } from "./RoomSteps.tsx";

/**
 * The door to a job's online test (docs/HIRE-V2.md §10 P12, B23; mock `check`): the privacy notice, the camera and mic,
 * the whole screen, then the rules, one at a time. Nothing starts before the last button. The test itself is the exam
 * page as it stands, opened here with the token the API gives, so a screen shared at the door stays shared inside.
 *
 * The steps come from the test's own policy ({@link stepsOf}). A step more (the phone camera of strict proctoring,
 * lane L5) is a name there, its words in {@link STEP} and its body in `Steps`.
 */

type StepKey = "notice" | "camera" | "screen" | "rules";
const STEP: Readonly<Record<StepKey, { readonly icon: RoomIcon; readonly title: string; readonly sub: string }>> = {
  notice: { icon: "lock", title: "Your data", sub: "What is kept, why, and for how long" },
  camera: { icon: "camera", title: "Camera and mic", sub: "So we can see it is you" },
  screen: { icon: "monitor-up", title: "Whole screen", sub: "One screen, shared for the whole test" },
  rules: { icon: "list-checks", title: "Rules", sub: "Short, and the same for everyone" },
};

export const stepsOf = (brief: Briefing): readonly StepKey[] => [
  ...(brief.notice === null ? [] : (["notice"] as const)),
  ...(needsCamera(brief.proctoring) || needsMic(brief.proctoring) ? (["camera"] as const) : []),
  ...(needsScreen(brief.proctoring) ? (["screen"] as const) : []),
  "rules",
];

/** Held in a hand, not a laptop with a small window. */
const isPhone = (): boolean => typeof matchMedia === "function" && matchMedia("(pointer: coarse) and (max-width: 820px)").matches;

/** Why the test did not open, where the page can say more than the server's words. */
type Shut = { readonly kind: "early"; readonly opensAt: string } | { readonly kind: "closed"; readonly closesAt: string } | { readonly kind: "waiting" } | { readonly kind: "outside" } | { readonly kind: "unavailable" };

export default function TestDoor({ application, client: portal, refresh }: RoomProps) {
  const client = useRooms(portal);
  const { id } = application;
  const { it, again } = useLoaded(() => client.briefing(id), id);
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
        // The application's page says that it is in progress.
        if (!opened.resumed) void refresh();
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
    [client, id, again, refresh],
  );

  // Held until everyone is let in: asked again every few seconds.
  useEffect(() => {
    if (shut?.kind !== "waiting") return;
    const timer = setInterval(() => void open(), 5_000);
    return () => clearInterval(timer);
  }, [shut, open]);

  const [phone] = useState(isPhone);
  const [onPhone, setOnPhone] = useState(false);

  if (token !== null) return <Exam key={token} token={token} back={hrefs.application(id)} onExpired={() => void open()} onLeft={refresh} />;

  const back = hrefs.application(id);
  const sub = about(application);
  const one = (children: ReactNode) => (
    <Frame back={back} title="Get ready" sub={sub}>
      {children}
    </Frame>
  );
  if (it.state === "loading") return one(<Waiting label="Opening your test…" />);
  if (it.state === "error") return one(<Trouble error={it.error} retry={again} applicationId={id} />);
  const brief = it.data;
  const company = application.company.name;
  const mine = <ButtonLink to={back}>Your application</ButtonLink>;

  if (failed !== null) return one(<Trouble error={failed} retry={() => void open()} applicationId={id} />);
  if (shut?.kind === "waiting")
    return one(
      <Card icon="hourglass" title="Waiting for the start">
        <p className="hj-sub" role="status">
          The test begins for everyone together. Leave this page open and you are let in.
        </p>
      </Card>,
    );
  if (shut?.kind === "outside")
    return one(
      <Card icon="map-pin-off" tone={3} title="This test opens only from the place it is held">
        <p className="hj-sub">Use the network you were told to use, then try again.</p>
        <Button look="primary" busy={busy} onClick={() => void open()}>
          Try again
        </Button>
      </Card>,
    );
  if (shut?.kind === "unavailable")
    return one(
      <Card icon="circle-alert" tone={3} title="The test cannot open right now">
        <p className="hj-sub" role="alert">
          This is on the company's side, not yours, and {company} has been told. Try again later today. If time runs short, write to them.
        </p>
        <div className="hj-row hj-wrap">
          <Button look="primary" busy={busy} onClick={() => void open()}>
            Try again
          </Button>
          {mine}
        </div>
      </Card>,
    );
  if (shut?.kind === "early" || (!brief.started && client.now() < Date.parse(brief.opensAt)))
    return one(<Early opensAt={shut?.kind === "early" ? shut.opensAt : brief.opensAt} client={client} onOpen={() => (setShut(null), again())} />);
  if (shut?.kind === "closed" || client.now() >= Date.parse(brief.closesAt))
    return one(
      <Card icon="calendar-x-2" tone={3} title="The time for this test is over">
        <p className="hj-sub">
          It closed on {moment(shut?.kind === "closed" ? shut.closesAt : brief.closesAt)}. If something kept you from it, write to {company}: they can give you more time.
        </p>
        {mine}
      </Card>,
    );

  // A phone cannot share its screen; without that, whoever has nothing else may go on.
  if (phone && !onPhone) return one(<OnComputer brief={brief} {...(needsScreen(brief.proctoring) ? {} : { onPhone: () => setOnPhone(true) })}>{mine}</OnComputer>);

  if (brief.started)
    return one(
      <Card icon="timer" title="Your test is open">
        <p className="hj-sub">What you have saved is there, and the clock is still running.{needsScreen(brief.proctoring) ? " You are asked to share your screen again." : ""}</p>
        <Button look="go" size="l" icon="play" busy={busy} onClick={() => void open()}>
          {busy ? "Opening…" : "Go on with the test"}
        </Button>
      </Card>,
    );
  return (
    <Frame back={back} title="Get ready" sub={sub} right={<span className="hj-mut hr-wide">Nothing starts until the last step</span>} layout="steps">
      <Steps key={brief.notice?.version ?? 0} brief={brief} application={application} busy={busy} onStart={(asked) => void open(asked)} />
    </Frame>
  );
}

// --- the steps ----------------------------------------------------------------------------------------------------------

function Steps({ brief, application, busy, onStart }: { readonly brief: Briefing; readonly application: MyApplication; readonly busy: boolean; readonly onStart: (asked: TestOpening) => void }) {
  const keys = stepsOf(brief);
  const policy = brief.proctoring;
  const [at, setAt] = useState(0);
  const [agreed, setAgreed] = useState(false);
  const [camera, setCamera] = useState<Camera | null>(null);
  const [mic, setMic] = useState(false);
  const [shared, setShared] = useState(() => currentShare() !== null);
  const [known, setKnown] = useState(false);
  const step = keys[at]!;

  // The camera is seen here only: the test opens it for itself. The share goes on into the test, and stops if they leave.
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

  const ready: Readonly<Record<StepKey, boolean>> = {
    notice: agreed,
    camera: (!needsCamera(policy) || camera !== null) && (!needsMic(policy) || mic),
    screen: shared,
    rules: known,
  };
  const all = keys.every((k) => ready[k]);
  const start = () => {
    started.current = true;
    camera?.stop();
    onStart({ ...(brief.notice === null ? {} : { consent: { noticeVersion: brief.notice.version } }), ...(needsCamera(policy) ? { camera: true } : {}) });
  };
  const steps = keys.map((key) => ({
    key,
    ...STEP[key],
    ...(key !== "camera" ? {} : { title: !needsMic(policy) ? "Camera" : !needsCamera(policy) ? "Mic" : STEP.camera.title }),
    ready: ready[key],
  }));

  return (
    <Stepper
      steps={steps}
      at={at}
      onAt={setAt}
      foot={
        <>
          {at === 0 ? null : <Button onClick={() => setAt(at - 1)}>Back</Button>}
          <span className="hj-grow" />
          {step === "rules" ? (
            <Button look="go" size="l" icon="play" busy={busy} disabled={!all} onClick={start}>
              {busy ? "Opening…" : "Start the test"}
            </Button>
          ) : (
            <Button look="primary" disabled={!ready[step]} onClick={() => setAt(at + 1)}>
              Next
            </Button>
          )}
        </>
      }
    >
      {step === "notice" ? (
        <NoticeStep notice={brief.notice!} agreed={agreed} onAgree={setAgreed} />
      ) : step === "camera" ? (
        <CameraStep wantsCamera={needsCamera(policy)} wantsMic={needsMic(policy)} camera={camera} onCamera={setCamera} mic={mic} onMic={setMic} />
      ) : step === "screen" ? (
        <ScreenStep shared={shared} onShared={setShared} about={policy?.screenSnapshotEverySeconds == null ? "Keep it on until you finish. No picture of it is kept: only when sharing stops and starts." : "Keep it on until you finish. Pictures of your screen are taken during the test."} />
      ) : (
        <RulesStep brief={brief} application={application} known={known} onKnown={setKnown} />
      )}
    </Stepper>
  );
}

function NoticeStep({ notice, agreed, onAgree }: { readonly notice: Notice; readonly agreed: boolean; readonly onAgree: (agreed: boolean) => void }) {
  const hi = notice.translations?.hi;
  const [hindi, setHindi] = useState(false);
  const own = hindi && hi !== undefined ? hi : notice;
  const lang = hindi && hi !== undefined ? "hi" : undefined;
  const list = (title: string, items: readonly string[]) => (
    <div lang={lang} className="hj-prose">
      <h3>{title}</h3>
      <ul>
        {items.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="hr-notice">
      <div className="hj-row hj-wrap">
        <h2>What is kept about you</h2>
        {hi === undefined ? null : (
          <Button size="s" lang={hindi ? "en" : "hi"} onClick={() => setHindi(!hindi)}>
            {hindi ? "Read in English" : "हिन्दी में पढ़ें"}
          </Button>
        )}
      </div>
      <dl className="hr-facts">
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
          <dd>{plural(notice.retentionDays, "day")}</dd>
        </div>
        <div>
          <dt>Questions</dt>
          <dd>
            {notice.grievance.name},{" "}
            <a className="hj-link" href={`mailto:${notice.grievance.email}`}>
              {notice.grievance.email}
            </a>
          </dd>
        </div>
      </dl>
      {list(lang === "hi" ? "क्या रखा जाता है" : "What is collected", own.collected)}
      {list(lang === "hi" ? "आपके अधिकार" : "Your rights", own.rights)}
      <Tick checked={agreed} onChecked={onAgree}>
        I have read this, and I agree.
      </Tick>
    </div>
  );
}

const minutesOf = (ms: number) => Math.round(ms / 60_000);

function RulesStep({ brief, application, known, onKnown }: { readonly brief: Briefing; readonly application: MyApplication; readonly known: boolean; readonly onKnown: (known: boolean) => void }) {
  const policy = brief.proctoring;
  const extra = brief.arrangements?.extraMinutes ?? 0;
  const recorded = recordedIn(policy);
  const ends = Math.min(...[policy?.tabSwitchAutoSubmitAfter, policy?.fullscreen?.autoSubmitAfter].filter((n): n is number => typeof n === "number"));
  const full = policy?.fullscreen?.enforce === true;
  const items: (readonly [RoomIcon, string])[] = [
    ["timer", `${plural(minutesOf(brief.durationMs), "minute")}${extra > 0 ? `, and ${extra} more for you` : ""}, ${plural(brief.questionCount, "question")}. The clock does not stop`],
    ["file-check-2", `${brief.negativeMarks === 0 ? "No marks are taken away for a wrong answer" : `A wrong answer can cost up to ${plural(brief.negativeMarks, "mark")}`}. ${brief.allowRevision ? "You can change an answer until you finish" : "An answer you save cannot be changed"}`],
  ];
  if (policy?.identity === true) items.push(["id-card", "Keep your photo ID in your hand: the first thing inside is a photo of you and one of the ID"]);
  if (policy?.browserEvents === true || full)
    items.push(["maximize-2", `Stay on the test's page${full ? ", in full screen" : ""}. If you leave by mistake, come back. ${Number.isFinite(ends) ? `At ${ends} times, the test is handed in` : "It is noted with the time, and nothing ends on its own"}`]);
  items.push(["user-round-check", "A person looks at everything noted before any decision"]);
  return (
    <div className="hr-say">
      <h2>Before you start</h2>
      <Points items={items} />
      <Rule step={stepOf(application, "assessment")} says />
      <Tick checked={known} onChecked={onKnown}>
        {recorded.length === 0 ? "I have read the rules." : `I have read the rules, and I know that this is recorded: ${recorded.join("; ")}.`}
      </Tick>
    </div>
  );
}

/** What the test keeps besides the answers, said as it is. */
const recordedIn = (policy: ProctoringPolicy | null): readonly string[] =>
  policy === null
    ? []
    : [
        ...(policy.identity ? ["a photo of you and your ID"] : []),
        ...(policy.snapshotEverySeconds === null ? [] : ["photos from your camera"]),
        ...(policy.screenSnapshotEverySeconds == null ? [] : ["pictures of your screen"]),
        ...(policy.browserEvents ? ["when you leave the page, copy or paste"] : []),
        ...(policy.audio === true ? ["when it is loud around you"] : []),
      ];

// --- before the steps -----------------------------------------------------------------------------------------------------

function Early({ opensAt, client, onOpen }: { readonly opensAt: string; readonly client: RoomsClient; readonly onOpen: () => void }) {
  const now = useNow(client);
  const left = Date.parse(opensAt) - now;
  const openIt = useRef(onOpen);
  openIt.current = onOpen;
  const due = left <= 0;
  useEffect(() => {
    if (due) openIt.current();
  }, [due]);
  return (
    <Card icon="calendar-clock" title={`Opens on ${moment(opensAt)}`}>
      <p className="hj-sub">{left < 86_400_000 ? <>In {clockWords(left)}. </> : null}Leave this page open and it lets you in.</p>
      <Points
        items={[
          ["laptop", "A laptop with a camera and a mic, plugged in"],
          ["id-card", "One photo ID"],
        ]}
      />
    </Card>
  );
}

/** On a phone: the test wants a computer (P12). `onPhone`: it could still be taken here. */
function OnComputer({ brief, onPhone, children }: { readonly brief: Briefing; readonly onPhone?: () => void; readonly children: ReactNode }) {
  const me = useMe();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${hrefs.applications}`);
      setCopied(true);
    } catch {
      // The address is on the page to read.
    }
  };
  return (
    <Card icon="laptop" title="Open this on a computer">
      <p className="hj-sub">
        This test takes {plural(minutesOf(brief.durationMs), "minute")} and needs a laptop or desktop with Chrome or Edge{needsCamera(brief.proctoring) ? ", and a camera" : ""}. Nothing has started yet.
      </p>
      <ol className="hr-numbers">
        <li>
          On the computer, open <b>{`${window.location.host}${hrefs.applications}`}</b>
        </li>
        <li>Sign in {me.data === undefined ? "with the email you applied from" : <>as <b>{me.data.email}</b></>}</li>
        <li>Open this test before {moment(brief.closesAt)}</li>
      </ol>
      <div className="hj-row hj-wrap">
        <Button look="primary" onClick={() => void copy()}>
          <Mark name={copied ? "check" : "copy"} />
          <span aria-live="polite">{copied ? "Copied" : "Copy the address"}</span>
        </Button>
        {children}
        {onPhone === undefined ? null : <Button onClick={onPhone}>Take it on this phone</Button>}
      </div>
    </Card>
  );
}

// --- the test ---------------------------------------------------------------------------------------------------------------

/**
 * The exam page as it stands, with this attempt's token, and the way back to the application once it is over. It has a
 * place of its own on the page, with Hire's put away: it brings its own landmarks, and Hire's styles are not for it.
 */
function Exam({ token, back, onExpired, onLeft }: { readonly token: string; readonly back: string; readonly onExpired: () => void; readonly onLeft: () => Promise<void> }) {
  const [client] = useState(() => new ParikshaaClient(token));
  // Handed in or not, the application is no longer as it was read before.
  useEffect(() => () => void onLeft(), [onLeft]);
  const App = use(ExamPage);
  const [place] = useState(() => document.createElement("div"));
  useLayoutEffect(() => {
    const portal = document.getElementById("main");
    document.body.append(place);
    if (portal !== null) portal.hidden = true;
    return () => {
      place.remove();
      if (portal !== null) portal.hidden = false;
    };
  }, [place]);
  if (App === null) return null;
  return createPortal(
    <App
      client={client}
      onExpired={onExpired}
      onward={
        <div className="hire">
          <ButtonLink to={back} look="primary">
            Track your application
          </ButtonLink>
        </div>
      }
    />,
    place,
  );
}
