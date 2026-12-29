import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { AiRule, MyApplication } from "../hire/client.ts";
import { Button, ButtonLink, Link, Tag, type Tone } from "../hire/kit.tsx";
import { hrefs } from "../hire/routes.ts";
import { aiTag } from "../hire/words.ts";
import { useTheme } from "../look.ts";
import { roomError, type RoomError, type RoomsClient } from "./client.ts";
import { Mark, type RoomIcon } from "./icons.tsx";
import "./rooms.css";

/**
 * What the rooms share beyond the portal's kit, in the look of docs/hire/mock-v1 (rooms.js, "kamre" in hire.css): the
 * frame that fills the window with its bar, the clock, the one box in the middle, and one way to say that something is
 * loading, refused, or out of reach.
 */

export const cx = (...names: readonly (string | false | null | undefined)[]): string => names.filter(Boolean).join(" ");

/** An icon on the kit's tile, larger where it stands for the whole page. */
export function Sign({ icon, tone = 0, large = false }: { readonly icon: RoomIcon; readonly tone?: Tone; readonly large?: boolean }) {
  return (
    <span className={cx("hj-tile", `hj-t${tone}`, large && "hr-tile-l")}>
      <Mark name={icon} />
    </span>
  );
}

/** Short lines, each with its icon: the kit's, with the rooms' own icons too. */
export function Points({ items }: { readonly items: readonly (readonly [RoomIcon, ReactNode])[] }) {
  return (
    <ul className="hj-lines">
      {items.map(([icon, words], i) => (
        <li key={i}>
          <Mark name={icon} />
          <span>{words}</span>
        </li>
      ))}
    </ul>
  );
}

const RULE_SAYS: Readonly<Record<NonNullable<AiRule>, string>> = {
  off: "Do not use another AI tool. The company has turned AI help off for this step.",
  limited: "AI may help you look things up, but the answers must be your own.",
  allowed: "You may use AI help here. Be ready to explain what you send.",
};
type Step = MyApplication["steps"][number];
/** Whether AI may be used in the step (M3), as a tag, and at will in a sentence. */
export function Rule({ step, says = false }: { readonly step: Step | null; readonly says?: boolean }) {
  const tag = step === null ? null : aiTag(step.kind, step.aiRule);
  if (step === null || tag === null || step.aiRule === null) return null;
  const shown = (
    <Tag tone={tag.tone} icon="sparkles">
      {tag.words}
    </Tag>
  );
  if (!says) return shown;
  return (
    <div className="hj-row hj-wrap">
      {shown}
      <span className="hj-sub hj-grow">{RULE_SAYS[step.aiRule]}</span>
    </div>
  );
}

/** `21:40`, or `1:21:40` from an hour on. */
export const clockWords = (ms: number): string => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const two = (n: number) => String(n).padStart(2, "0");
  return s >= 3600 ? `${Math.floor(s / 3600)}:${two(Math.floor((s % 3600) / 60))}:${two(s % 60)}` : `${two(Math.floor(s / 60))}:${two(s % 60)}`;
};

/** The time by the server's clock, told again every second. */
export function useNow(rooms: RoomsClient): number {
  const [now, setNow] = useState(() => rooms.now());
  useEffect(() => {
    setNow(rooms.now());
    const timer = setInterval(() => setNow(rooms.now()), 1000);
    return () => clearInterval(timer);
  }, [rooms]);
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
    <span className={cx("hr-clock", left <= 60_000 && "hr-bad")}>
      <Mark name="timer" />
      <span className="hj-vh">Time left</span>
      <b role="timer" aria-live="off">
        {clockWords(left)}
      </b>
      <span className="hj-vh" role="status">
        {say}
      </span>
    </span>
  );
}

function ThemeButton() {
  const { dark, choose } = useTheme();
  return (
    <button type="button" className="hj-ib" aria-label={dark ? "Use the light theme" : "Use the dark theme"} onClick={() => choose(dark ? "light" : "dark")}>
      <Mark name={dark ? "sun" : "moon"} />
    </button>
  );
}

/** A room that fills the window: its bar, the page, and what stands under it. `onLeave`: ask first. */
export function Frame({
  back,
  onLeave,
  title,
  sub,
  middle,
  right,
  layout = "one",
  chat = false,
  foot,
  children,
}: {
  readonly back: string;
  readonly onLeave?: () => void;
  readonly title: string;
  readonly sub: string;
  readonly middle?: ReactNode;
  readonly right?: ReactNode;
  /** `one`: a single box in the middle. */
  readonly layout?: "one" | "talk" | "live" | "steps";
  /** With the chat open beside it. */
  readonly chat?: boolean;
  readonly foot?: ReactNode;
  readonly children: ReactNode;
}) {
  return (
    <div className="hr-room">
      <div className="hr-bar">
        {onLeave === undefined ? (
          <Link to={back} className="hj-ib" aria-label="Back to your application">
            <Mark name="arrow-left" />
          </Link>
        ) : (
          <button type="button" className="hj-ib" aria-label="Leave this room" onClick={onLeave}>
            <Mark name="arrow-left" />
          </button>
        )}
        <div className="hr-name">
          <h1>{title}</h1>
          <p>{sub}</p>
        </div>
        <div className="hr-mid">{middle}</div>
        <div className="hr-right">
          {right}
          <ThemeButton />
        </div>
      </div>
      <div className={cx("hr-in", `hr-in-${layout}`, chat && "hr-with-chat")}>{children}</div>
      {foot}
    </div>
  );
}

/** The one box a room shows when there is nothing else on it: before it begins, once it is over, or why it is not open. */
export function Card({ icon, tone = 0, title, children }: { readonly icon: RoomIcon; readonly tone?: Tone; readonly title: string; readonly children?: ReactNode }) {
  return (
    <section className="hj-box hr-card" aria-label={title}>
      <Sign icon={icon} tone={tone} large />
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function Waiting({ label }: { readonly label: string }) {
  return (
    <p className="hr-wait" role="status">
      {label}
    </p>
  );
}

/** Its words end as a sentence does. */
export const sentence = (words: string): string => (/[.!?]$/.test(words) ? words : `${words}.`);

/** Why a room is not here, in words a candidate can act on, and what to do about it. */
export function Trouble({ error, retry, applicationId }: { readonly error: RoomError; readonly retry: () => void; readonly applicationId: string }) {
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
  const refused = error.kind === "refused";
  return (
    <Card icon={offline ? "wifi-off" : "circle-alert"} tone={3} title={offline ? "You are not connected" : refused ? "Not open right now" : "This did not load"}>
      <p className="hj-sub" role="alert">
        {offline ? "We could not reach Parikshaa. This page opens by itself once you are back." : sentence(error.message)}
      </p>
      <div className="hj-row hj-wrap">
        <Button look={refused ? "plain" : "primary"} onClick={retry}>
          {refused ? "Look again" : "Try again"}
        </Button>
        <ButtonLink to={hrefs.application(applicationId)}>Your application</ButtonLink>
      </div>
    </Card>
  );
}

/** Why the last thing pressed did not go through. */
export function Failed({ error }: { readonly error: RoomError }) {
  return (
    <p className="hj-error" role="alert">
      {error.kind === "offline" ? "Not sent: you are not connected. Try again once you are back." : sentence(error.message)}
    </p>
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

/** The step of the application a room belongs to: the current one, if it is of these kinds. */
export const stepOf = (application: MyApplication, ...kinds: readonly Step["kind"][]): Step | null =>
  application.steps.find((s) => s.current && kinds.includes(s.kind)) ?? application.steps.find((s) => kinds.includes(s.kind)) ?? null;

export const about = (application: MyApplication): string => `${application.company.name}, ${application.job.title}`;

/** The same moment on this device's clock, when it is not India's. */
export function whenHere(at: string): string | null {
  const shown = (zone?: string) => new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true, ...(zone === undefined ? {} : { timeZone: zone }) }).format(new Date(at));
  const here = shown();
  return here === shown("Asia/Kolkata") ? null : here;
}

export const minutesOf = (ms: number): number => Math.round(ms / 60_000);
