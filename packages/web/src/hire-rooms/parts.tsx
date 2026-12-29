import { useCallback, useEffect, useRef, useState, type ComponentType, type MouseEvent, type ReactNode, type SVGProps } from "react";
import { ArrowLeft, CircleAlert, LoaderCircle, LogIn, Moon, Sun, Timer, WifiOff } from "lucide-react";
import { useTheme } from "../look.ts";
import { roomError, type AiRule, type RoomApplication, type RoomError, type RoomsClient } from "./client.ts";
import "./rooms.css";

/**
 * What the rooms share, in the look of docs/hire/mock-v1 (rooms.js, hire.css): the frame that fills the screen with its
 * bar, the small boxes and tags, the clock, and one way to say that something is loading, refused, or out of reach.
 */

/** What the portal gives a room. */
export interface RoomProps {
  readonly client: RoomsClient;
  readonly applicationId: string;
  readonly me: { readonly name: string | null; readonly email: string };
  readonly nav: RoomNav;
}
export interface RoomNav {
  /** Go to one of the portal's own addresses without loading the page again. */
  go(href: string): void;
  /** The session is over: sign in, and come back here. */
  signIn(): void;
}

export type RoomName = "test" | "ai-interview" | "interview" | "interview/room" | "offer";
export const applicationHref = (id: string, room?: RoomName): string => `/my/${encodeURIComponent(id)}${room === undefined ? "" : `/${room}`}`;

export const cx = (...names: readonly (string | false | null | undefined)[]): string => names.filter(Boolean).join(" ");

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

/** A link inside the portal: a plain click stays on the page, anything else is the browser's. */
export function To({ nav, href, className, children, label }: { readonly nav: RoomNav; readonly href: string; readonly className?: string; readonly children: ReactNode; readonly label?: string }) {
  const follow = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    nav.go(href);
  };
  return (
    <a href={href} className={className} aria-label={label} onClick={follow}>
      {children}
    </a>
  );
}

export function Tag({ tone, icon: Mark, children }: { readonly tone?: "g" | "o" | "r" | "b"; readonly icon?: Icon; readonly children: ReactNode }) {
  return (
    <span className={cx("tag", tone)}>
      {Mark === undefined ? null : <Mark className="i" aria-hidden="true" />}
      {children}
    </span>
  );
}

/** A square with an icon in one of the look's nine colours. */
export function Tile({ icon: Mark, tone = 0, big = false }: { readonly icon: Icon; readonly tone?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8; readonly big?: boolean }) {
  return (
    <span className={cx("tl", `t${tone}`, big && "xl")} aria-hidden="true">
      <Mark className="i" />
    </span>
  );
}

export const RULE: Readonly<Record<AiRule, { readonly tag: string; readonly tone: "r" | "o" | "b"; readonly say: string }>> = {
  off: { tag: "AI help off", tone: "r", say: "Do not use another AI tool. The company has turned AI help off for this step." },
  limited: { tag: "AI help limited", tone: "o", say: "AI may help you look things up, but the answers must be your own." },
  allowed: { tag: "AI help allowed", tone: "b", say: "You may use AI help here. Be ready to explain what you send." },
};

/** `21:40`, or `1:21:40` from an hour on. */
export const clockWords = (ms: number): string => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const two = (n: number) => String(n).padStart(2, "0");
  return s >= 3600 ? `${Math.floor(s / 3600)}:${two(Math.floor((s % 3600) / 60))}:${two(s % 60)}` : `${two(Math.floor(s / 60))}:${two(s % 60)}`;
};

/** The time by the server's clock, told again every second while `on`. */
export function useNow(client: RoomsClient, on = true): number {
  const [now, setNow] = useState(() => client.now());
  useEffect(() => {
    if (!on) return;
    setNow(client.now());
    const timer = setInterval(() => setNow(client.now()), 1000);
    return () => clearInterval(timer);
  }, [client, on]);
  return now;
}

const SPOKEN = [15, 5, 1];
/**
 * The time left. Seen by everyone each second; said aloud only at a quarter of an hour, five minutes and one, or a
 * screen reader would read nothing else.
 */
export function Clock({ left }: { readonly left: number }) {
  const minutes = Math.ceil(left / 60_000);
  const mark = SPOKEN.filter((m) => minutes <= m).at(-1);
  const began = useRef(mark);
  const say = left <= 0 ? "The time is over" : mark !== undefined && mark !== began.current ? `${mark} ${mark === 1 ? "minute" : "minutes"} left` : "";
  return (
    <span className={cx("tmr num", left <= 60_000 && "no")}>
      <Timer className="i" aria-hidden="true" />
      <span className="vh">Time left</span>
      <b role="timer" aria-live="off">
        {clockWords(left)}
      </b>
      <span className="vh" role="status">
        {say}
      </span>
    </span>
  );
}

export function ThemeButton() {
  const { dark, choose } = useTheme();
  const Mark = dark ? Sun : Moon;
  return (
    <button type="button" className="ib" aria-label={dark ? "Use the light theme" : "Use the dark theme"} onClick={() => choose(dark ? "light" : "dark")}>
      <Mark className="i" aria-hidden="true" />
    </button>
  );
}

/** A room that fills the screen: its bar, the page, and what stands under it. `onLeave`: ask first. */
export function Frame({
  nav,
  back,
  onLeave,
  title,
  sub,
  middle,
  right,
  main,
  foot,
  children,
}: {
  readonly nav: RoomNav;
  readonly back: string;
  readonly onLeave?: () => void;
  readonly title: string;
  readonly sub: string;
  readonly middle?: ReactNode;
  readonly right?: ReactNode;
  readonly main?: string;
  readonly foot?: ReactNode;
  readonly children: ReactNode;
}) {
  useEffect(() => {
    const before = document.title;
    document.title = sub === "" ? `${title} · Parikshaa` : `${title}, ${sub} · Parikshaa`;
    return () => void (document.title = before);
  }, [title, sub]);
  return (
    <div className="hr room">
      <a className="skip" href="#hr-main">
        Skip to the page
      </a>
      <header className="rtp">
        {onLeave === undefined ? (
          <To nav={nav} href={back} className="ib" label="Back to your application">
            <ArrowLeft className="i" aria-hidden="true" />
          </To>
        ) : (
          <button type="button" className="ib" aria-label="Leave this room" onClick={onLeave}>
            <ArrowLeft className="i" aria-hidden="true" />
          </button>
        )}
        <div className="rtt">
          <h1 className="cut">{title}</h1>
          <span className="cut mut">{sub}</span>
        </div>
        <div className="rmd">{middle}</div>
        <div className="rr">
          {right}
          <ThemeButton />
        </div>
      </header>
      <main id="hr-main" tabIndex={-1} className={main}>
        {children}
      </main>
      {foot}
    </div>
  );
}

/** The one box a room shows when there is nothing else on it: before it begins, once it is over, or why it is not open. */
export function Card({ icon, tone, title, children }: { readonly icon: Icon; readonly tone?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8; readonly title: string; readonly children?: ReactNode }) {
  return (
    <section className="box one" aria-label={title}>
      <Tile icon={icon} big {...(tone === undefined ? {} : { tone })} />
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function Loading({ label }: { readonly label: string }) {
  return (
    <p className="ldg" role="status">
      <LoaderCircle className="i spin" aria-hidden="true" />
      {label}
    </p>
  );
}

/** Why a page is not here, in words a candidate can act on, and what to do about it. */
export function Trouble({ error, retry, nav, applicationId }: { readonly error: RoomError; readonly retry: () => void; readonly nav: RoomNav; readonly applicationId: string }) {
  // Back on the network: try by itself.
  const again = useRef(retry);
  again.current = retry;
  const offline = error.kind === "offline";
  useEffect(() => {
    if (!offline) return;
    const online = () => again.current();
    window.addEventListener("online", online);
    return () => window.removeEventListener("online", online);
  }, [offline]);

  const mine = (
    <To nav={nav} href={applicationHref(applicationId)} className="btn">
      Your application
    </To>
  );
  if (error.kind === "signed_out")
    return (
      <Card icon={LogIn} title="Sign in again">
        <p className="sub">You have been signed out. Sign in with the email you applied from, and you come back to this page.</p>
        <button type="button" className="btn pri" onClick={() => nav.signIn()}>
          Sign in
        </button>
      </Card>
    );
  if (error.kind === "refused")
    return (
      <Card icon={CircleAlert} tone={3} title={error.code === "not_found" ? "We could not find this application" : "Not open right now"}>
        <p className="sub">{error.code === "not_found" ? "Check that you signed in with the email you applied from." : `${error.message}.`.replace(/([.!?])\.$/, "$1")}</p>
        <div className="row wrap">
          {mine}
          <button type="button" className="btn" onClick={retry}>
            Look again
          </button>
        </div>
      </Card>
    );
  return (
    <Card icon={offline ? WifiOff : CircleAlert} tone={3} title={offline ? "You are not connected" : "This did not load"}>
      <p className="sub" role="alert">
        {offline ? "We could not reach Parikshaa. This page opens by itself once you are back." : "Something went wrong on our side, not yours. Try again in a moment."}
      </p>
      <div className="row wrap">
        <button type="button" className="btn pri" onClick={retry}>
          Try again
        </button>
        {mine}
      </div>
    </Card>
  );
}

export type Loaded<T> = { readonly state: "loading" } | { readonly state: "error"; readonly error: RoomError } | { readonly state: "ready"; readonly data: T };

/** Reads something once, again when asked, and lets the page put a newer answer in its place. */
export function useLoaded<T>(read: () => Promise<T>, key: string): { readonly it: Loaded<T>; readonly again: () => void; readonly put: (data: T) => void } {
  const [it, setIt] = useState<Loaded<T>>({ state: "loading" });
  const reading = useRef(read);
  reading.current = read;
  // Only the latest reading counts.
  const turn = useRef(0);
  const again = useCallback(() => {
    const mine = ++turn.current;
    setIt({ state: "loading" });
    reading.current().then(
      (data) => mine === turn.current && setIt({ state: "ready", data }),
      (error: unknown) => mine === turn.current && setIt({ state: "error", error: roomError(error) }),
    );
  }, []);
  useEffect(() => {
    again();
    return () => void turn.current++;
  }, [again, key]);
  const put = useCallback((data: T) => {
    turn.current++;
    setIt({ state: "ready", data });
  }, []);
  return { it, again, put };
}

export function useOnline(): boolean {
  const [online, setOnline] = useState(() => navigator.onLine !== false);
  useEffect(() => {
    const read = () => setOnline(navigator.onLine !== false);
    window.addEventListener("online", read);
    window.addEventListener("offline", read);
    return () => {
      window.removeEventListener("online", read);
      window.removeEventListener("offline", read);
    };
  }, []);
  return online;
}

/** The step of the application the room belongs to. */
export const stepOf = (application: RoomApplication, ...kinds: readonly RoomApplication["steps"][number]["kind"][]) =>
  application.steps.find((s) => s.current && kinds.includes(s.kind)) ?? application.steps.find((s) => kinds.includes(s.kind)) ?? null;

export const about = (application: RoomApplication): string => `${application.company.name}, ${application.job.title}`;

// --- days and times ---------------------------------------------------------------------------------------------------

const INDIA = "Asia/Kolkata";
const parts = (at: number | string, zone?: string) => {
  const words = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true, ...(zone === undefined ? {} : { timeZone: zone }) }).formatToParts(new Date(at));
  const of = (type: string) => words.find((p) => p.type === type)?.value ?? "";
  return { day: `${of("weekday")}, ${of("day")} ${of("month")}`, time: `${of("hour")}:${of("minute")} ${of("dayPeriod").toLowerCase()}` };
};
export const dayInIndia = (at: number | string): string => parts(at, INDIA).day;
export const timeInIndia = (at: number | string): string => parts(at, INDIA).time;
/** `Thu, 8 Jan, 11:00 am`, in India. */
export const whenInIndia = (at: number | string): string => `${dayInIndia(at)}, ${timeInIndia(at)}`;
/** The same moment on this device's clock, when it is not India's. */
export function whenHere(at: number | string): string | null {
  const here = parts(at);
  const there = parts(at, INDIA);
  return here.day === there.day && here.time === there.time ? null : `${here.day}, ${here.time}`;
}
/** A calendar day (`2026-02-08`) as `8 Feb 2026`. */
export const dateWords = (day: string): string => new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", day: "numeric", month: "short", year: "numeric" }).format(new Date(`${day}T00:00:00Z`));
export const minutesWords = (minutes: number): string => `${minutes} ${minutes === 1 ? "minute" : "minutes"}`;
