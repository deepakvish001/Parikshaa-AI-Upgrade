import type { ReactNode } from "react";
import { ScreenLink } from "./context.tsx";
import { useLearnData, useLearnQuery } from "./data.tsx";
import { Flame } from "./icons.tsx";
import { screenOn, useShownConfig } from "./screen-on.ts";
import "./top-streak.css";

/**
 * The top bar's streak (TUF-PARITY-PLAN §2 item 3; TP1 L5b): the flame and the learner's streak in days, beside search,
 * on every page. Signed in only (a visitor has no streak). It opens where a streak is kept: the problem of the day,
 * else the plan; with neither screen on in Learn's settings there is nowhere to send the learner, so it is not shown.
 * Nothing shows while the learner's day is being read or could not be (the top bar never waits on it). The screens
 * are the site's settings, or every one under staff's full-app flag (learnFullOn), as the shell reads them.
 * LearnApp's TopBar draws it before the ⋯ menu, so the lane never edits the shell.
 */
export function TopStreak(): ReactNode {
  const { signedIn } = useLearnData();
  // A visitor has no streak: nothing of the site's is read for it.
  const config = useShownConfig(signedIn);
  const to = screenOn(config, "potd") ? "potd" : screenOn(config, "plan") ? "plan" : null;
  // The learner's day (GET /home, shared with Aaj's), read only where the streak is shown.
  const home = useLearnQuery(["home"], (client) => client.home(), { enabled: signedIn && to !== null });
  if (!signedIn || to === null || home.data === undefined) return null;
  const days = home.data.streak;
  const label = `Streak: ${days} ${days === 1 ? "day" : "days"}. Open ${to === "potd" ? "the problem of the day" : "your plan"}`;
  return (
    <ScreenLink to={to} className="ln-top-streak" label={label} title={label}>
      <Flame aria-hidden="true" />
      <span aria-hidden="true">{days}</span>
    </ScreenLink>
  );
}
