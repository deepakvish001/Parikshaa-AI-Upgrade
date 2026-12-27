import { Meter } from "@parikshaa/brand/kit";
import "@parikshaa/brand/engage.css";
import { daysWord, gives, progressText, useNearestBadge, useStreak } from "./api-badges.ts";
import { BadgeHex } from "./badge-hex.tsx";
import { Box } from "./box.tsx";
import { ScreenLink } from "./context.tsx";
import { useLearnData } from "./data.tsx";
import "./learn-badges.css";

/**
 * Home: the next milestone and the badge the learner is nearest to, while the Achievements screen is on. A part that is
 * still read, failed, or has nothing to say is left out; with neither, or signed out, there is no card.
 */
export function MilestoneCard() {
  const { signedIn } = useLearnData();
  const streak = useStreak(signedIn).data;
  const badge = useNearestBadge(signedIn).data ?? null;
  const next = streak?.next ?? null;
  if (next === null && badge === null) return null;
  return (
    <Box
      id="la-next-h"
      title="Next goals"
      className="la-next"
      side={
        <ScreenLink to="achievements" className="ln-btn ln-btn-sm">
          See badges
        </ScreenLink>
      }
    >
      {next === null || streak === undefined ? null : (
        <div className="la-goal">
          <p>
            <b>{daysWord(next.days)} in a row</b>
            <span>{gives(next)}</span>
          </p>
          <Meter value={streak.current} max={next.days} tone="coin" label={`Days toward ${daysWord(next.days)}`} valueText={`${streak.current} of ${daysWord(next.days)}`} />
          <p className="la-quiet">{daysWord(next.toGo)} to go</p>
        </div>
      )}
      {badge === null ? null : (
        <div className="la-goal la-goal-badge">
          <BadgeHex id={badge.id} art={badge.art} tone={badge.tone} number={badge.need > 1 ? badge.need : undefined} unit={badge.unit} earned={false} size={48} />
          <div className="la-goal">
            <p>
              <b>{badge.title}</b>
              <span>{progressText(badge)}</span>
            </p>
            <Meter value={badge.have} max={badge.need} label={`Toward the badge ${badge.title}`} valueText={progressText(badge) ?? ""} />
          </div>
        </div>
      )}
    </Box>
  );
}
