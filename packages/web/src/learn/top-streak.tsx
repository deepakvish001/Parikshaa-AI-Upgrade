import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Broken } from "../Broken.tsx";
import { lazy } from "../lazy-chunk.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { useLearnData, useLearnQuery, useSettings } from "./data.tsx";
import { Flame } from "./icons.tsx";
import { screenOn, useShownConfig } from "./screen-on.ts";
import { D } from "./text.ts";
import "./top-streak.css";

const StreakPop = lazy(() => import("./streak-pop.tsx").then((m) => ({ default: m.StreakPop })));

/**
 * The top bar's streak (TUF-PARITY-PLAN §2 items 3 and 69): the flame and the learner's streak in days, beside search, on
 * every page. Signed in only (a visitor has no streak, and nothing is read for one).
 *
 * With the `streakPanel` feature on it is a button that opens the week, days off and the next milestone (streak-pop.tsx).
 * Off, it is a link as before: to the problem of the day, else the plan, and with neither on it is not shown.
 * Nothing shows while the streak is being read or could not be: the top bar never waits on it. LearnApp's TopBar draws it
 * before the ⋯ menu, so the lane never edits the shell.
 */
export function TopStreak(): ReactNode {
  const { signedIn } = useLearnData();
  const { features } = useSettings();
  if (!signedIn) return null;
  return features.streakPanel ? <StreakButton /> : <StreakLink />;
}

/** What the button needs of `GET /streak`; the panel and the pages read the rest (api-badges.ts). */
interface Shown {
  readonly current: number;
  readonly todayState: string;
  readonly newBadges: readonly { readonly id: string; readonly title: string }[];
  readonly dayOff: { readonly yesterday: unknown };
  readonly reached: { readonly days: number } | null;
}

/** The badges that were new when Learn last looked, per site: one earned since is said once, above the page. Never on opening. */
const known = new Map<string, readonly string[]>();
/** Forgotten, for the tests. */
export const forgetNews = (): void => known.clear();

function StreakButton() {
  const { site } = useLearnData();
  const { notify } = useLearn();
  const streak = useLearnQuery(["streak"], (client) => client.request<Shown>("/streak"));
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const shown = streak.data;
  useEffect(() => {
    if (shown === undefined) return;
    const had = known.get(site);
    known.set(site, shown.newBadges.map((b) => b.id));
    const fresh = had === undefined ? [] : shown.newBadges.filter((b) => !had.includes(b.id));
    if (fresh.length > 0) notify({ tone: "ok", text: `New ${fresh.length === 1 ? "badge" : "badges"}: ${fresh.map((b) => b.title).join(", ")}${shown.reached === null ? "" : ` · ${shown.reached.days} days in a row`}` });
  }, [shown, notify, site]);
  if (shown === undefined) return null;
  const { current, todayState, newBadges, dayOff } = shown;
  const kept = todayState === "practised" || todayState === "day_off";
  const news = newBadges.length > 0 ? ` ${newBadges.length === 1 ? "A new badge" : `${newBadges.length} new badges`}.` : "";
  const label = `Streak: ${current} ${current === 1 ? "day" : "days"}${kept ? "" : ", not kept yet today"}.${dayOff.yesterday === null ? "" : " Yesterday can still be saved."}${news} ${open ? "Close" : "Open"} details`;
  return (
    <span className="ln-streak-hold">
      <button
        ref={button}
        type="button"
        className={`ln-top-streak${kept ? " ln-kept" : ""}`}
        aria-label={label}
        title="Your streak"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen(!open)}
      >
        <Flame aria-hidden="true" />
        <span aria-hidden="true">{current}</span>
        {newBadges.length > 0 || dayOff.yesterday !== null ? <i className="ln-streak-dot" aria-hidden="true" /> : null}
      </button>
      {open ? (
        <Broken
          quiet
          onLost={() => {
            setOpen(false);
            notify({ tone: "error", text: D.lostPart[0] });
          }}
        >
          <Suspense fallback={null}>
            <StreakPop anchor={button} onClose={() => setOpen(false)} />
          </Suspense>
        </Broken>
      ) : null}
    </span>
  );
}

function StreakLink() {
  const config = useShownConfig();
  const to = screenOn(config, "potd") ? "potd" : screenOn(config, "plan") ? "plan" : null;
  // The learner's day (GET /home, shared with Aaj's), read only where the streak is shown.
  const home = useLearnQuery(["home"], (client) => client.home(), { enabled: to !== null });
  if (to === null || home.data === undefined) return null;
  const days = home.data.streak;
  const label = `Streak: ${days} ${days === 1 ? "day" : "days"}. Open ${to === "potd" ? "the problem of the day" : "your plan"}`;
  return (
    <ScreenLink to={to} className="ln-top-streak" label={label} title={label}>
      <Flame aria-hidden="true" />
      <span aria-hidden="true">{days}</span>
    </ScreenLink>
  );
}
