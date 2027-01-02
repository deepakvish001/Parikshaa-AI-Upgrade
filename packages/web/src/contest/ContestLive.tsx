import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Dialog } from "@parikshaa/brand/ui";
import { OfflineBanner } from "@parikshaa/brand/kit";
import { ApiError } from "../api.ts";
import type { ProctorTransport } from "../proctor/transport.ts";
import { ContestClient, type ContestBrief, type ContestNotice } from "./client.ts";
import { attemptSessionKey, contestKey, forgetCode, useContest } from "./context.tsx";
import { ContestWorkspace, preloadEditor } from "./ContestWorkspace.tsx";
import { ConsentStep, DevicesStep, EyeStep, GuardianStep, IdentityStep, LobbyFrame, RulesStep, type Step } from "./Lobby.tsx";
import { AutoSubmitOverlay, SupersededScreen } from "./overlays.tsx";
import { codeOf, Failed, Frame, Loading } from "./parts.tsx";
import { contestTransport, needsCamera, noMedia, useContestProctor } from "./proctor-seam.ts";
import { serverNow, syncClock, useServerNow, whenOf } from "./time.ts";

/**
 * The contest itself (`contest/<slug>/live`; docs/learn/CONTEST.md §2.1 steps 4–6): the lobby's steps, then the
 * workspace from the start. This page holds what lasts across both: the tab's device id (§5.9), the attempt's token
 * (this tab's, so another tab is another device), the streams the lobby turned on, and the proctoring, which is called
 * here and only here (proctor-seam.ts: where lane C2's `useStrictProctoring` is wired in).
 *
 * This page, the lobby, the workspace and the proctoring are one chunk (§6.8), loaded when the lobby opens
 * (ContestApp.tsx); the code editor is fetched from the lobby too. Nothing new is downloaded at the start, when every
 * learner opens the workspace at once.
 */

/** This tab's device id for a contest (§5.9): made once, kept for the tab's life; the server keeps only its hash. */
export function deviceIdOf(slug: string): string {
  const key = `parikshaa.contest.${slug}.device`;
  try {
    const kept = sessionStorage.getItem(key);
    if (kept !== null && /^[A-Za-z0-9-]{8,64}$/.test(kept)) return kept;
    const made = crypto.randomUUID();
    sessionStorage.setItem(key, made);
    return made;
  } catch {
    return crypto.randomUUID();
  }
}

interface Session {
  readonly token: string;
  readonly attemptId: string;
  /** Whose it is: the registration the brief gave when it was entered. Another learner on this tab never gets it. */
  readonly registrationId: string;
}

/**
 * The attempt this tab entered, if it is this learner's: a learner who signed in on a shared computer after another
 * (who did not sign out, or whose tab was reused) starts from their own registration, never the other's attempt.
 */
function loadSession(slug: string, registrationId: string | null): Session | null {
  try {
    const kept = JSON.parse(sessionStorage.getItem(attemptSessionKey(slug)) ?? "null") as Session | null;
    if (kept === null || typeof kept.token !== "string" || typeof kept.attemptId !== "string") return null;
    if (registrationId === null || kept.registrationId !== registrationId) {
      sessionStorage.removeItem(attemptSessionKey(slug));
      return null;
    }
    return kept;
  } catch {
    return null;
  }
}

function keepSession(slug: string, session: Session | null): void {
  try {
    if (session === null) sessionStorage.removeItem(attemptSessionKey(slug));
    else sessionStorage.setItem(attemptSessionKey(slug), JSON.stringify(session));
  } catch {
    // This page only.
  }
}

/** Why entering was refused (§5.2 #60), in the learner's words. */
const ENTER_REFUSED: Readonly<Record<string, string>> = {
  not_registered: "You are not registered for this contest.",
  lobby_closed: "The lobby is not open now.",
  late_entry_closed: "Late entry has closed: the contest can no longer be entered.",
  disqualified: "You were disqualified from this contest.",
  camera_required: "This contest needs the camera on. Turn it on above.",
  privacy_notice_missing: "This contest cannot open yet: its organisers have not set up their privacy notice.",
  guardian_consent_required: "A parent's or guardian's consent is needed first.",
  start_pin_required: "That is not the start PIN. Type the six digits on the invigilator's screen.",
  outside_network: "This contest is taken from its room's network only.",
};

export function ContestLive({ slug }: { readonly slug: string }) {
  const { site, client, token, href, follow } = useContest();
  const brief = useQuery({ queryKey: contestKey(site, "brief", slug, token), queryFn: () => client.brief(slug), enabled: token !== null });
  if (token === null)
    return (
      <Frame>
        <div className="kit-state">
          <h1 className="kit-state-title">Sign in to enter the contest</h1>
          <div className="kit-state-actions">
            <a className="ct-btn ct-btn-pri" href={href(`contest/${slug}`)} onClick={follow(`contest/${slug}`)}>
              Go to the contest's page
            </a>
          </div>
        </div>
      </Frame>
    );
  if (brief.isPending)
    return (
      <Frame>
        <Loading label="Opening the lobby…" shape="workspace" />
      </Frame>
    );
  if (brief.isError)
    return (
      <Frame>
        <Failed error={brief.error} onRetry={() => void brief.refetch()} what="the contest" />
      </Frame>
    );
  return <LiveBody slug={slug} brief={brief.data} />;
}

function Blocked({ title, body, slug, action }: { readonly title: string; readonly body: string; readonly slug: string; readonly action?: { readonly path: string; readonly label: string } }) {
  const { href, follow } = useContest();
  return (
    <Frame>
      <div className="kit-state">
        <h1 className="kit-state-title">{title}</h1>
        <p className="kit-state-body">{body}</p>
        <div className="kit-state-actions">
          {action === undefined ? null : (
            <a className="ct-btn ct-btn-pri" href={href(action.path)} onClick={follow(action.path)}>
              {action.label}
            </a>
          )}
          <a className={action === undefined ? "ct-btn ct-btn-pri" : "ct-btn"} href={href(`contest/${slug}`)} onClick={follow(`contest/${slug}`)}>
            Back to the contest's page
          </a>
        </div>
      </div>
    </Frame>
  );
}

/** "a, b and c". */

function LiveBody({ slug, brief }: { readonly slug: string; readonly brief: ContestBrief }) {
  const { site, client, token, baseUrl, navigate } = useContest();
  const queryClient = useQueryClient();
  const deviceId = useMemo(() => deviceIdOf(slug), [slug]);
  useEffect(preloadEditor, []);
  const registration = brief.registration;
  const [session, setSessionState] = useState<Session | null>(() => loadSession(slug, registration?.id ?? null));
  const sessionRef = useRef(session);
  sessionRef.current = session;
  const setSession = useCallback(
    (next: Session | null) => {
      keepSession(slug, next);
      setSessionState(next);
    },
    [slug],
  );
  const attemptClient = useMemo(() => new ContestClient(site, { learner: () => token, attempt: () => sessionRef.current?.token ?? null, device: () => deviceId }, baseUrl), [site, token, deviceId, baseUrl]);
  const media = useRef(noMedia()).current;
  const [, setMediaTick] = useState(0);
  const onMedia = useCallback(() => setMediaTick((n) => n + 1), []);
  useEffect(() => () => {
    media.camera?.stop();
    media.screen?.stop();
    media.mic?.getTracks().forEach((t) => t.stop());
  }, [media]);

  const [consent, setConsent] = useState<{ noticeVersion: number; noticeHash: string } | null>(null);
  const [notice, setNotice] = useState<ContestNotice | null>(brief.notice);
  const [guardianDone, setGuardianDone] = useState(false);
  const [devicesDone, setDevicesDone] = useState(false);
  const [eyeDone, setEyeDone] = useState(false);
  const [goLive, setGoLive] = useState(false);
  const [entering, setEntering] = useState(false);
  const [enterProblem, setEnterProblem] = useState<string | null>(null);
  const [pin, setPin] = useState("");
  const [inUse, setInUse] = useState<{ since?: string; lastSeenAt?: string; sameNetwork?: boolean } | null>(null);
  const [superseded, setSuperseded] = useState(false);
  const [takingBack, setTakingBack] = useState<"no" | "busy" | "failed">("no");
  const [shut, setShut] = useState<"disqualified" | "void" | null>(null);
  const [letter, setLetter] = useState<string | null>(null);
  // Once the workspace has opened, it stays: a camera or share that stops, a phone that goes quiet, is the workspace's
  // own overlay or band (and reported), never a way back to the lobby, where leaving full screen would not count.
  const [wasLive, setWasLive] = useState(false);
  const [autoSubmit, setAutoSubmit] = useState<"no" | "busy" | "waiting">("no");
  const flushCode = useRef<(() => Promise<void>) | null>(null);

  // The host asks to check the browser: nothing reaches the contest until the page is loaded again.
  const [hostCheck, setHostCheck] = useState(false);

  /** A refusal of any attempt request that changes the page: another device, disqualified, a token gone. */
  const onAttemptError = useCallback(
    (error: unknown) => {
      if (!(error instanceof ApiError)) return;
      if (error.code === "security_check") setHostCheck(true);
      else if (error.code === "session_superseded") setSuperseded(true);
      else if (error.code === "disqualified") setShut("disqualified");
      else if (error.status === 401) setSession(null);
    },
    [setSession],
  );

  const attempt = useQuery({
    queryKey: contestKey(site, "attempt", slug, session?.attemptId ?? null),
    queryFn: async () => {
      try {
        const view = await attemptClient.attempt();
        syncClock(view.now);
        return view;
      } catch (error) {
        onAttemptError(error);
        throw error;
      }
    },
    enabled: session !== null,
  });
  const view = attempt.data;

  const transport = useMemo<ProctorTransport | null>(() => {
    if (session === null) return null;
    const inner = contestTransport(attemptClient);
    const watch = <T,>(p: Promise<T>): Promise<T> =>
      p.catch((error: unknown) => {
        onAttemptError(error);
        throw error;
      });
    return { events: (e, o) => watch(inner.events(e, o)), snapshot: (i, o) => watch(inner.snapshot(i, o)), screenSnapshot: (s) => watch(inner.screenSnapshot(s)), beat: (s) => watch(inner.beat(s)) };
  }, [session, attemptClient, onAttemptError]);

  const policy = brief.proctoring;
  const mediaReady = (!needsCamera(policy) || media.camera !== null) && (policy.screenShare !== true || media.screen !== null) && (policy.audio !== true || media.mic !== null);
  const started = view?.started === true;
  const finished = view !== undefined && (view.state === "submitted" || view.state === "graded");
  /** Handed in: what this device kept of the attempt goes. */
  const handedIn = () => {
    proctor.closed();
    if (session !== null) forgetCode(session.attemptId);
  };
  const guardian = registration?.guardian ?? null;
  const steps: Step[] = [];
  if (guardian?.required === true) steps.push({ id: "guardian", label: "Guardian's consent", done: wasLive || guardian.state === "given" || guardianDone || session !== null });
  steps.push({ id: "consent", label: "Consent", done: wasLive || session !== null || consent !== null });
  steps.push({ id: "devices", label: "Devices", done: wasLive || (session !== null && mediaReady && devicesDone) });
  if (policy.identity === true) steps.push({ id: "identity", label: "Who you are", done: wasLive || view?.identityCaptured === true });
  if (policy.thirdEye != null) steps.push({ id: "phone", label: "Phone camera", done: wasLive || eyeDone || view?.eye?.state === "paired" });
  steps.push({ id: "rules", label: "Rules and start", done: false });
  const current = steps.find((s) => !s.done)?.id ?? "rules";
  const inWorkspace = current === "rules" && started && goLive && !finished;
  useEffect(() => {
    if (inWorkspace) setWasLive(true);
  }, [inWorkspace]);

  // Lane C2's detectors, as the policy asks (proctor-seam.ts useContestProctor).
  const proctor = useContestProctor({
    onRefused: onAttemptError,
    transport,
    policy,
    media,
    phase: finished || shut !== null ? "done" : inWorkspace ? "live" : "lobby",
    deviceId,
    letter,
    eye: view?.eye == null ? "none" : view.eye.state === "paired" || view.eye.state === "claimed" || view.eye.state === "lost" ? view.eye.state : "none",
    attemptId: session?.attemptId ?? null,
  });

  // At the limit of exits from full screen the contest is submitted (§6.3): reported, the code's edits and the events
  // that wait sent first (the server refuses them once it is submitted), then the submit, tried again until it goes or
  // the server says it is closed (it counts the same exits, and may have closed it first). Here, not in the workspace,
  // so a reload that finds the limit reached (in the lobby) submits too.
  // The same for a classroom's limit of tabs left: the server submits at the same count, the page does not wait for it.
  const limit = policy.fullscreen?.autoSubmitAfter ?? null;
  const tabLimit = policy.tabSwitchAutoSubmitAfter ?? null;
  const tabs = proctor.tabSwitches ?? 0;
  const exitsDue = limit !== null && proctor.exits >= limit;
  const tabsDue = tabLimit !== null && tabs >= tabLimit;
  const autoDue = (exitsDue || tabsDue) && session !== null && !finished && shut === null;
  useEffect(() => {
    if (!autoDue) return;
    let stopped = false;
    void (async () => {
      setAutoSubmit("busy");
      await proctor.report([{ kind: "auto_submit", clientAt: Date.now(), detail: exitsDue ? { reason: "fullscreen_exits", n: proctor.exits } : { reason: "tab_switches", n: tabs } }]);
      await flushCode.current?.().catch(() => undefined);
      await proctor.flush();
      for (let tries = 0; !stopped; tries += 1) {
        try {
          await attemptClient.finish();
          break;
        } catch (error) {
          if (codeOf(error) === "attempt_closed") break;
          onAttemptError(error);
          if (stopped) return;
          setAutoSubmit("waiting");
          await new Promise((resolve) => setTimeout(resolve, Math.min(30_000, 2_000 * 2 ** tries)));
          await proctor.flush();
        }
      }
      if (stopped) return;
      handedIn();
      void queryClient.invalidateQueries({ queryKey: contestKey(site) });
      if (document.fullscreenElement != null) void document.exitFullscreen?.().catch(() => undefined);
      navigate(`contest/${slug}/result`, { replace: true });
    })();
    return () => {
      stopped = true;
      setAutoSubmit("no");
    };
    // Once each time it falls due.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoDue]);

  // What the beat says changes the page: the start reached, a pause, a postponement, the attempt submitted.
  const beat = proctor.beat;
  useEffect(() => {
    if (beat !== null) setHostCheck(false);
    if (beat === null || view === undefined) return;
    if (beat.state !== view.state || beat.revealAt !== view.revealAt || beat.endsAt !== view.endsAt || beat.paused !== view.paused) void attempt.refetch();
    // Only when the beat brings news.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [beat]);
  // At the start, the problems: ask until they come.
  const now = useServerNow();
  const due = view !== undefined && !view.started && now >= Date.parse(view.revealAt) && !view.paused;
  useEffect(() => {
    if (!due) return;
    void attempt.refetch();
    const timer = setInterval(() => void attempt.refetch(), 2000);
    return () => clearInterval(timer);
    // While due.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [due]);

  useEffect(() => {
    if (finished) {
      handedIn();
      if (document.fullscreenElement != null) void document.exitFullscreen?.().catch(() => undefined);
      navigate(`contest/${slug}/result`, { replace: true });
    }
    if (view?.state === "void") setShut("void");
    // When the attempt's state changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished, view?.state, navigate, slug]);

  const enter = async (takeover = false) => {
    setEntering(true);
    setEnterProblem(null);
    try {
      const entered = await client.enter(slug, {
        deviceId,
        camera: media.camera !== null,
        ...(consent === null ? {} : { consent }),
        ...(takeover ? { takeover: true } : {}),
        ...(pin === "" ? {} : { pin }),
      });
      setSession({ token: entered.attemptToken, attemptId: entered.attemptId, registrationId: registration?.id ?? "" });
      setDevicesDone(true);
      setInUse(null);
      setSuperseded(false);
      await queryClient.invalidateQueries({ queryKey: contestKey(site, "attempt", slug) });
      // The brief now says the lobby made the attempt (`entered`): the way back from the contest's page.
      void queryClient.invalidateQueries({ queryKey: contestKey(site, "brief", slug) });
      return true;
    } catch (error) {
      const code = codeOf(error);
      if (code === "consent_required") {
        const fresh = (error as ApiError).detail["notice"] as ContestNotice | undefined;
        if (fresh !== undefined) setNotice(fresh);
        setConsent(null);
      } else if (code === "device_in_use") setInUse((error as ApiError).detail as typeof inUse);
      else setEnterProblem(code === null ? "Could not reach Parikshaa. Check the connection, then press Continue again." : (ENTER_REFUSED[code] ?? "Entering did not work. Try again in a moment."));
      return false;
    } finally {
      setEntering(false);
    }
  };

  const takeBack = async () => {
    setTakingBack("busy");
    setTakingBack((await enter(true)) ? "no" : "failed");
  };

  if (shut === "disqualified" || registration?.state === "disqualified") return <Blocked slug={slug} title="You were disqualified from this contest" body="The reason was sent to you by email. If you think it is wrong, reply to that email." />;
  if (shut === "void") return <Blocked slug={slug} title="This attempt was voided" body="An invigilator voided it, with a reason sent to you by email." />;
  if (session === null) {
    // Judged on the server's time (the brief's Date header set it); the server decides again when the lobby enters.
    const entered = registration?.entered === true;
    if (Date.parse(brief.lobbyOpensAt) > serverNow()) return <Blocked slug={slug} title="The lobby is not open yet" body={`It opens ${whenOf(brief.lobbyOpensAt)}, before the contest starts ${whenOf(brief.startsAt)}.`} />;
    // One who entered may always come back to their attempt (§5.7); a new one only until late entry closes.
    if (!entered && Date.parse(brief.lateEntryUntil) <= serverNow()) return <Blocked slug={slug} title="Late entry has closed" body="The contest can no longer be entered." />;
    if (registration?.state !== "registered") return <Blocked slug={slug} title="You are not registered" body="Register on the contest's page first, while registration is open." />;
    if (!entered && registration.checkedAt === null)
      return <Blocked slug={slug} title="Run the system check first" body="It is needed before the lobby: it checks this computer's browser, camera, screen and network for this contest. It takes a minute." action={{ path: `contest/${slug}/check`, label: "Run the system check" }} />;
  }

  const superseding = superseded ? <SupersededScreen onTakeover={() => void takeBack()} busy={takingBack === "busy"} failed={takingBack === "failed"} /> : null;

  const checking = hostCheck ? (
    <div className="ct-hostcheck">
      <OfflineBanner title="A quick security check is needed.">
        Nothing is sent until you reload; your code is saved on this device.{inWorkspace && policy.fullscreen != null ? " Reloading from full screen counts as one exit." : ""}{" "}
        <button type="button" className="ct-btn ct-btn-pri" onClick={() => window.location.reload()}>
          Reload the page
        </button>
      </OfflineBanner>
    </div>
  ) : null;

  if (inWorkspace && view !== undefined)
    return (
      <>
        {checking}
        <ContestWorkspace
          slug={slug}
          client={attemptClient}
          attempt={view}
          policy={policy}
          proctor={proctor}
          blocked={superseded}
          onRefresh={() => void attempt.refetch()}
          onAttemptError={onAttemptError}
          onLetter={setLetter}
          onLeave={async () => {
            // Counted and reported before the page goes; at the limit, the automatic submit takes over instead.
            const n = await proctor.leave();
            if (limit !== null && n >= limit) return;
            if (document.fullscreenElement != null) void document.exitFullscreen?.().catch(() => undefined);
            navigate(`contest/${slug}`);
          }}
          autoSubmit={autoSubmit}
          flushCode={flushCode}
          onFinished={() => {
            handedIn();
            void queryClient.invalidateQueries({ queryKey: contestKey(site) });
            navigate(`contest/${slug}/result`, { replace: true });
          }}
        />
        {superseding}
      </>
    );

  return (
    <>
      {checking}
      <div inert={superseded || autoDue || undefined}>
        <LobbyFrame title={brief.title} revealAt={view?.revealAt ?? brief.startsAt} steps={steps} current={current}>
          {session !== null && attempt.isError && !superseded ? (
            <Failed error={attempt.error} onRetry={() => void attempt.refetch()} what="your attempt" safe="Your place in the contest is kept." />
          ) : current === "guardian" ? (
            <GuardianStep slug={slug} onDone={() => setGuardianDone(true)} />
          ) : current === "consent" ? (
            <ConsentStep notice={notice} onAgree={setConsent} />
          ) : current === "devices" ? (
            <DevicesStep
              policy={policy}
              media={media}
              onMedia={onMedia}
              entering={entering}
              enterProblem={enterProblem}
              pin={pin}
              onPin={setPin}
              onReady={() => {
                if (session === null) void enter();
                else setDevicesDone(true);
              }}
            />
          ) : session !== null && view === undefined ? (
            <Loading label="Loading your attempt…" />
          ) : current === "identity" ? (
            <IdentityStep client={attemptClient} camera={media.camera} onDone={() => void attempt.refetch()} />
          ) : current === "phone" ? (
            <EyeStep client={attemptClient} onDone={() => setEyeDone(true)} />
          ) : (
            <RulesStep
              brief={brief}
              revealAt={view?.revealAt ?? brief.startsAt}
              started={started}
              paused={view?.paused === true}
              fullscreenNeeded={policy.fullscreen?.enforce === true}
              onStart={async () => {
                const ok = policy.fullscreen?.enforce === true ? await proctor.enterFullscreen() : true;
                if (ok) setGoLive(true);
                return ok;
              }}
            />
          )}
        </LobbyFrame>
      </div>
      {inUse === null ? null : (
        <Dialog label="The contest is open on another device" onClose={() => setInUse(null)} className="ct-dialog">
          <h2 className="ct-card-title">The contest is open on another device</h2>
          <p>
            It has been open there{inUse.since === undefined ? "" : ` since ${whenOf(inUse.since)}`}
            {inUse.lastSeenAt === undefined ? "" : `, last seen ${whenOf(inUse.lastSeenAt)}`}
            {inUse.sameNetwork === true ? ", on this same network" : ""}. It runs on one device at a time: bringing it here closes it there, and both are recorded.
          </p>
          <div className="ct-dialog-actions">
            <button type="button" className="ct-btn" onClick={() => setInUse(null)}>
              Keep it there
            </button>
            <button type="button" className="ct-btn ct-btn-pri" disabled={entering} onClick={() => void enter(true)}>
              Use this device
            </button>
          </div>
        </Dialog>
      )}
      {autoDue ? <AutoSubmitOverlay waiting={autoSubmit === "waiting"} reason={exitsDue ? "fullscreen" : "tabs"} /> : null}
      {superseding}
    </>
  );
}
