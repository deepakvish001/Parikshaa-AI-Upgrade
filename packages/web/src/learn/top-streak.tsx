import type { ReactNode } from "react";
import { ScreenLink } from "./context.tsx";
import { useHome, useLearnConfig, useLearnData } from "./data.tsx";
import { deviceStore } from "./flag.ts";
import { Flame } from "./icons.tsx";
import { FULL_CONFIG, learnFullOn } from "./launch.ts";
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
  const { config: read } = useLearnConfig();
  // As the shell: staff's full-app flag shows every screen, whatever the site's settings say.
  const config = learnFullOn(window.location.search, deviceStore()) ? FULL_CONFIG : read;
  const on = (id: "potd" | "plan") => config.screens.some((s) => s.id === id && s.state === "on");
  const to = on("potd") ? "potd" : on("plan") ? "plan" : null;
  const home = useHome();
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
