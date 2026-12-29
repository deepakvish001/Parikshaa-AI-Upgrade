import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Camera, CircleCheck, Maximize, Monitor, MonitorUp, Send, Smartphone, TriangleAlert } from "lucide-react";
import { ApiError, ParikshaaClient } from "../api.ts";
import { ContestClient, type BeatStatus } from "../contest/client.ts";
import { qrPath } from "../contest/eye.ts";
import { useEyePairing } from "../contest/eye-pairing.ts";
import { contestTransport, useContestProctor, type ContestMedia } from "../contest/proctor-seam.ts";
import type { TabDevice } from "../proctor/device.ts";
import { currentShare, shareScreen } from "../screen.ts";
import { testDevice } from "./device.ts";
import { useWords } from "./words.ts";
import "./strict.css";

/**
 * A job's test at one of the stricter levels, around the ordinary test page (docs/HIRE-V2.md §10 M4; docs/hire/lanes/L5.md).
 * The watching is the contest's own (proctor/, through contest/proctor-seam.ts); this is what stands around it: sharing the
 * screen, linking the phone and going to full screen before the questions, and what covers them when one of those stops.
 *
 * The photos of the candidate and their ID stay the test page's own step, before these. The questions are out of sight while
 * anything covers them, so a picture of the screen taken then shows none; what was typed stays, as the page is not unmounted.
 */

/** What the test's page needs of the watching: to let what waits go before the test is handed in. */
export interface TestWatch {
  flush(): Promise<boolean>;
}

interface Props {
  readonly token: string;
  readonly children: (client: ParikshaaClient, watch: TestWatch) => ReactNode;
}

export default function StrictTest({ token, children }: Props) {
  const { w } = useWords();
  const [device, setDevice] = useState<TabDevice | null>(null);
  useEffect(() => {
    let gone = false;
    void testDevice().then((d) => !gone && setDevice(d));
    return () => {
      gone = true;
    };
  }, []);
  if (device === null) return <p className="st-loading">{w("loading")}</p>;
  return (
    <Watched token={token} device={device}>
      {children}
    </Watched>
  );
}

/** How often a hand-in at the limit is tried again while it cannot go. */
const RETRY_MS = 5_000;

function Watched({ token, device, children }: Props & { readonly device: TabDevice }) {
  const { w } = useWords();
  const queryClient = useQueryClient();
  const client = useMemo(() => new ParikshaaClient(token, "/api", device.headers()), [token, device]);
  const contest = useMemo(() => new ContestClient("", { attempt: () => token, device: () => device.id }), [token, device]);
  const transport = useMemo(() => contestTransport(contest), [contest]);
  // The page's own query, under its own key: read once for both.
  const state = useQuery({ queryKey: ["state"], queryFn: () => client.state() });
  const [moved, setMoved] = useState(false);
  const [shared, setShared] = useState(() => currentShare() !== null);
  const [phone, setPhone] = useState<"asking" | "needed" | "done">("asking");
  const [begun, setBegun] = useState(false);

  const attempt = state.data;
  const policy = attempt?.exam.proctoring ?? null;
  const open = attempt?.state === "in_progress";
  const identityDue = open && policy?.identity === true && attempt.identityCaptured === false;
  const needsShare = policy?.screenShare === true && !shared;
  const thirdEye = (policy?.thirdEye ?? null) !== null;
  const live = open && !identityDue && begun;

  // A phone linked before (a reload) is still linked.
  useEffect(() => {
    if (!open || !thirdEye || phone !== "asking") return;
    let gone = false;
    void contest.eye().then(
      (eye) => !gone && setPhone(eye.state === "paired" || eye.state === "lost" ? "done" : "needed"),
      () => !gone && setPhone("needed"),
    );
    return () => {
      gone = true;
    };
  }, [open, thirdEye, phone, contest]);

  const media: ContestMedia = { camera: null, screen: currentShare(), mic: null };
  const eye = useRef<BeatStatus["eye"]>("none");
  const refused = useCallback(
    (error: unknown) => {
      if (error instanceof ApiError && error.code === "session_superseded") setMoved(true);
      // Closed here or elsewhere (its time, the limit): the page reads what it is now.
      else void queryClient.invalidateQueries({ queryKey: ["state"] });
    },
    [queryClient],
  );
  const view = useContestProctor({
    transport: open ? transport : null,
    policy: policy ?? NOTHING,
    media,
    phase: !open ? "done" : live ? "live" : "lobby",
    deviceId: device.id,
    letter: null,
    eye: eye.current,
    attemptId: attempt?.attemptId ?? null,
    onRefused: refused,
  });
  const phoneState = view.beat?.eye?.state;
  eye.current = phoneState === "claimed" || phoneState === "paired" || phoneState === "lost" ? phoneState : "none";

  const latest = useRef(view);
  latest.current = view;
  const watch = useMemo<TestWatch>(() => ({ flush: () => latest.current.flush() }), []);

  // At the limit the server hands the test in when it hears of the exit; the page makes sure it heard, and says so here.
  const limit = policy?.fullscreen?.autoSubmitAfter ?? null;
  const handing = live && limit !== null && view.exits >= limit;
  const [waiting, setWaiting] = useState(false);
  useEffect(() => {
    if (!handing) return;
    let gone = false;
    const hand = async () => {
      await latest.current.flush();
      try {
        await client.submit();
      } catch (error) {
        // Refused: it is in already. Anything else has not arrived, and is tried again.
        if (!(error instanceof ApiError) || error.status >= 500 || error.status === 429) {
          if (!gone) setWaiting(true);
          return;
        }
      }
      latest.current.closed();
      if (!gone) await queryClient.invalidateQueries({ queryKey: ["state"] });
    };
    void hand();
    const again = setInterval(() => void hand(), RETRY_MS);
    return () => {
      gone = true;
      clearInterval(again);
    };
  }, [handing, client, queryClient]);
  // Handed in by the candidate: an attempt opened again starts from the server's count, not from this device's.
  const closed = attempt !== undefined && !open;
  useEffect(() => {
    if (!closed) return;
    latest.current.closed();
    currentShare()?.stop();
  }, [closed]);

  const superseded = moved || (state.error instanceof ApiError && state.error.code === "session_superseded");
  const clock = thirdEye && !live ? <p className="st-note">{w("clock")}</p> : null;

  let cover: ReactNode = null;
  if (superseded) {
    cover = (
      <Cover icon={<TriangleAlert />} title={w("movedTitle")}>
        <p>{w("movedBody")}</p>
        <a className="st-link" href="/my">
          {w("movedLink")}
        </a>
      </Cover>
    );
  } else if (open && !identityDue) {
    const secondScreen = policy?.singleScreen === "require" && view.secondScreen;
    if (handing) {
      cover = (
        <Cover icon={<Send />} title={w("handedTitle")} grave>
          <p>{w("handedBody")}</p>
          {waiting ? <p className="st-grave">{w("handedWaiting")}</p> : null}
        </Cover>
      );
    } else if (live ? view.screenShare === "off" : needsShare) {
      cover = <ShareCover stopped={live} clock={clock} share={live ? view.reshare : () => shareScreen().then(() => (setShared(true), true), () => false)} />;
    } else if (secondScreen) {
      cover = (
        <Cover icon={<Monitor />} title={w("secondTitle")}>
          <p>{w("secondBody")}</p>
        </Cover>
      );
    } else if (!live && thirdEye && phone !== "done") {
      cover = phone === "asking" ? <p className="st-loading">{w("loading")}</p> : <PhoneCover client={contest} clock={clock} onDone={() => setPhone("done")} />;
    } else if (!live) {
      cover = <BeginCover clock={clock} enter={view.enterFullscreen} asks={policy?.fullscreen?.enforce === true} onBegin={() => setBegun(true)} />;
    } else if (view.camera === "off") {
      cover = <CameraCover again={view.restartCamera} />;
    } else if (!view.fullscreen) {
      cover = <LeftCover exits={view.exits} limit={limit} enter={view.enterFullscreen} />;
    }
  }

  return (
    <>
      {live && cover === null && phoneState === "lost" ? (
        <p className="st-band" role="status">
          <Smartphone aria-hidden="true" />
          {w("phoneLost")}
        </p>
      ) : null}
      {live && cover === null && !view.online ? (
        <p className="st-band" role="status">
          {w("offline")}
        </p>
      ) : null}
      {cover}
      {/* Before the questions there is nothing to keep: the page mounts once they may be seen. */}
      {cover !== null && !live && !superseded ? null : (
        <div hidden={cover !== null} inert={cover !== null}>
          {children(client, watch)}
        </div>
      )}
    </>
  );
}

const NOTHING = { identity: false, snapshotEverySeconds: null, browserEvents: false } as const;

// --- what covers the questions ----------------------------------------------------------------------------------------------

function Cover({ icon, title, grave = false, children }: { readonly icon: ReactNode; readonly title: string; readonly grave?: boolean; readonly children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    (box.current?.querySelector<HTMLElement>("button, a[href]") ?? box.current)?.focus();
  }, []);
  return (
    <main className="st-cover">
      <section ref={box} className={grave ? "st-box st-box-grave" : "st-box"} aria-labelledby="st-title" tabIndex={-1}>
        <span className="st-icon" aria-hidden="true">
          {icon}
        </span>
        <h1 id="st-title">{title}</h1>
        {children}
      </section>
    </main>
  );
}

/** A button that asks the browser for something, and says so when it was not given. */
function Ask({ label, refused, ask }: { readonly label: string; readonly refused: string; readonly ask: () => Promise<boolean> }) {
  const [no, setNo] = useState(false);
  const [busy, setBusy] = useState(false);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  const press = async () => {
    setBusy(true);
    setNo(false);
    const given = await ask();
    if (!alive.current) return;
    setBusy(false);
    setNo(!given);
  };
  return (
    <>
      <button type="button" className="large" disabled={busy} onClick={() => void press()}>
        {label}
      </button>
      {no ? (
        <p className="st-grave" role="alert">
          {refused}
        </p>
      ) : null}
    </>
  );
}

function ShareCover({ stopped, clock, share }: { readonly stopped: boolean; readonly clock: ReactNode; readonly share: () => Promise<boolean> }) {
  const { w } = useWords();
  return (
    <Cover icon={<MonitorUp />} title={w(stopped ? "shareStopped" : "shareTitle")}>
      <p>{w("shareBody")}</p>
      {clock}
      <Ask label={w("shareAgain")} refused={w("shareRefused")} ask={share} />
    </Cover>
  );
}

function CameraCover({ again }: { readonly again: () => Promise<boolean> }) {
  const { w } = useWords();
  return (
    <Cover icon={<Camera />} title={w("cameraTitle")}>
      <p>{w("cameraBody")}</p>
      <Ask label={w("cameraAgain")} refused={w("cameraRefused")} ask={again} />
    </Cover>
  );
}

function BeginCover({ clock, enter, asks, onBegin }: { readonly clock: ReactNode; readonly enter: () => Promise<boolean>; readonly asks: boolean; readonly onBegin: () => void }) {
  const { w } = useWords();
  const begin = async () => {
    if (asks && !(await enter())) return false;
    onBegin();
    return true;
  };
  return (
    <Cover icon={<Maximize />} title={w("beginTitle")}>
      <p>{w("beginBody")}</p>
      {clock}
      <Ask label={w("begin")} refused={w("fullRefused")} ask={begin} />
    </Cover>
  );
}

function LeftCover({ exits, limit, enter }: { readonly exits: number; readonly limit: number | null; readonly enter: () => Promise<boolean> }) {
  const { w } = useWords();
  const last = limit !== null && exits === limit - 1;
  return (
    <Cover icon={<Maximize />} title={w("leftTitle")} grave={last}>
      <p>{w("leftBody")}</p>
      <p className="st-count">{limit === null ? w("leftCount", { n: exits }) : w("leftOf", { n: exits, limit })}</p>
      {last ? <p className="st-grave">{w("leftLast")}</p> : null}
      <Ask label={w("back")} refused={w("fullRefused")} ask={enter} />
    </Cover>
  );
}

function PhoneCover({ client, clock, onDone }: { readonly client: ContestClient; readonly clock: ReactNode; readonly onDone: () => void }) {
  const { w } = useWords();
  const { link, state, shown, setShown, problem, busy, newLink, confirm, change } = useEyePairing(client);
  const s = state?.state ?? "none";
  const size = link === null ? 0 : link.qr.modules.length + 8;
  return (
    <Cover icon={<Smartphone />} title={w("phoneTitle")}>
      <p>{w("phoneBody")}</p>
      {clock}
      <div className="st-phone" aria-live="polite">
        {s === "paired" || s === "lost" ? (
          <>
            <p className="st-ok">
              <CircleCheck aria-hidden="true" />
              {w(s === "paired" ? "phonePaired" : "phoneLost")}
            </p>
            <div className="st-actions">
              <button type="button" className="large" onClick={onDone}>
                {w("phoneOn")}
              </button>
              <button type="button" className="secondary" disabled={busy} onClick={() => void change()}>
                {w("phoneChange")}
              </button>
            </div>
          </>
        ) : s === "claimed" ? (
          <>
            <p>
              <b>{w("phoneYours", { phone: state?.phoneLabel ?? "" })}</b>
            </p>
            <div className="st-actions">
              <button type="button" className="large" disabled={busy} onClick={() => void confirm(true)}>
                {w("phoneYes")}
              </button>
              <button type="button" className="secondary" disabled={busy} onClick={() => void confirm(false)}>
                {w("phoneNo")}
              </button>
            </div>
          </>
        ) : link === null || s === "expired" || s === "revoked" ? (
          <>
            <p>{w(busy ? "phoneMaking" : "phoneExpired")}</p>
            <button type="button" className="large" disabled={busy} onClick={() => void newLink()}>
              {w("phoneNew")}
            </button>
          </>
        ) : (
          <>
            <svg className={shown ? "st-qr" : "st-qr st-hidden"} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={w(shown ? "phoneQr" : "phoneQrHidden")} shapeRendering="crispEdges">
              <rect width={size} height={size} fill="#fff" />
              <path d={qrPath(link.qr.modules)} fill="#000" />
            </svg>
            <button type="button" className="secondary" aria-pressed={shown} onClick={() => setShown((was) => !was)}>
              {w(shown ? "phoneHide" : "phoneShow")}
            </button>
            {shown ? <p className="st-url">{w("phoneType", { url: link.url })}</p> : null}
            <p className="st-note">{w("phoneWaiting")}</p>
          </>
        )}
        {problem === null ? null : (
          <p className="st-grave" role="alert">
            {w(`problem_${problem}`)}
          </p>
        )}
      </div>
    </Cover>
  );
}
