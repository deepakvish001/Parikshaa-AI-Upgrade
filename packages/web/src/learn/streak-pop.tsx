import type { RefObject } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { EngageGlyph, Popover, WeekStrip } from "@parikshaa/brand/engage";
import { Meter } from "@parikshaa/brand/kit";
import "@parikshaa/brand/engage.css";
import { BadgesApi, daysWord, gives, shortDay, useStreak, whyNot, type StreakPanel } from "./api-badges.ts";
import { ScreenLink } from "./context.tsx";
import { useLearnData, useSettings } from "./data.tsx";
import { screenOn } from "./screen-on.ts";
import "./learn-badges.css";

/** What keeps a day here, in words, from the site's rules. */
export function waysText(ways: StreakPanel["ways"]): string {
  const list = [
    "solve a new problem",
    ...(ways.lesson ? ["finish a lesson"] : []),
    ...(ways.revision ? ["solve one again after a week"] : []),
    ...(ways.quizRight > 0 ? [ways.quizRight === 1 ? "get a quiz question right" : `get ${ways.quizRight} quiz questions right`] : []),
    ...((ways.labRight ?? 0) > 0 ? [ways.labRight === 1 ? "get a lab activity right" : `get ${ways.labRight} lab activities right`] : []),
  ];
  const last = list.pop()!;
  return `To keep a day, ${list.length === 0 ? last : `${list.join(", ")} or ${last}`}.`;
}

/** The streak's panel, under the flame (top-streak.tsx). */
export function StreakPop({ anchor, onClose }: { readonly anchor: RefObject<HTMLElement | null>; readonly onClose: () => void }) {
  const { data } = useStreak();
  if (data === undefined) return null;
  return (
    <Popover label="Your streak" anchor={anchor} onClose={onClose} className="la-pop">
      <Panel streak={data} onClose={onClose} />
    </Popover>
  );
}

function Panel({ streak: s, onClose }: { readonly streak: StreakPanel; readonly onClose: () => void }) {
  const { client, site } = useLearnData();
  const settings = useSettings();
  const queryClient = useQueryClient();
  const off = useMutation({
    mutationFn: (day: "today" | "yesterday") => new BadgesApi(client).dayOff(day),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["practice", site] }),
  });
  const kept = s.todayState === "practised";
  const { dayOff, next } = s;
  return (
    <>
      <div className="la-pop-head">
        <span className={`la-pop-flame${kept ? " la-on" : ""}`}>
          <EngageGlyph art="flame" />
        </span>
        <div>
          <h2>{s.current === 0 ? "No streak yet" : `${daysWord(s.current)} in a row`}</h2>
          <p>{s.longest === 0 ? "Solve one problem to start one" : `Your best: ${daysWord(s.longest)}`}</p>
        </div>
      </div>

      {dayOff.yesterday === null ? null : (
        <div className="la-pop-save">
          <p>
            Yesterday is not kept. Use a day off for it and keep your {daysWord(dayOff.yesterday.saves)}.
          </p>
          <button type="button" className="ln-btn ln-btn-pri ln-btn-sm" disabled={off.isPending} onClick={() => off.mutate("yesterday")}>
            Save yesterday
          </button>
        </div>
      )}

      <WeekStrip days={s.week} today={s.today} />
      {s.fixed === null ? null : (
        <p className="la-pop-note">
          Our team changed {shortDay(s.fixed.day)}: <span data-content="">{s.fixed.note}</span>
        </p>
      )}
      <p className="la-pop-ways">{s.todayState === "day_off" ? "Today is a day off. Your streak waits for you." : kept ? "Today is kept. Come back tomorrow." : waysText(s.ways)}</p>

      <div className="la-pop-row">
        <span className="la-pop-ic" aria-hidden="true">
          <EngageGlyph art="snow" />
        </span>
        <div>
          <b>{dayOff.left === 0 ? "No days off left" : `${daysWord(dayOff.left)} off left`}</b>
          <p>{dayOff.extra > 0 ? `${dayOff.perMonth} a month, and ${dayOff.extra} from milestones` : dayOff.perMonth === 0 ? "This site gives none each month" : `${dayOff.perMonth} each month`}</p>
        </div>
        {dayOff.today ? (
          <button type="button" className="ln-btn ln-btn-sm" disabled={off.isPending} onClick={() => off.mutate("today")}>
            Take today off
          </button>
        ) : null}
      </div>
      {off.isError ? (
        <p className="la-wrong" role="alert">
          {whyNot(off.error)}
        </p>
      ) : null}
      {screenOn(settings, "plan") && s.todayState === "open" ? (
        <p className="la-pop-note">
          Short on time?{" "}
          <ScreenLink to="plan" onFollow={onClose}>
            Make today lighter
          </ScreenLink>
        </p>
      ) : null}

      {next === null ? null : (
        <div className="la-pop-next">
          <div>
            <b>Next: {daysWord(next.days)}</b>
            <span>{gives(next)}</span>
          </div>
          <Meter value={s.current} max={next.days} tone="coin" label={`Next milestone: ${daysWord(next.days)}`} valueText={`${s.current} of ${daysWord(next.days)}`} />
          <p>{daysWord(next.toGo)} to go</p>
        </div>
      )}
      {screenOn(settings, "achievements") ? (
        <ScreenLink to="achievements" className="ln-btn la-wide" onFollow={onClose}>
          {s.newBadges.length > 0 ? `See ${s.newBadges.length === 1 ? "your new badge" : `${s.newBadges.length} new badges`}` : "See achievements"}
        </ScreenLink>
      ) : null}
    </>
  );
}
