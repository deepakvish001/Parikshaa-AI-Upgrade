import { EngageGlyph } from "@parikshaa/brand/engage";
import { Meter } from "@parikshaa/brand/kit";
import "@parikshaa/brand/engage.css";
import { daysWord, gives, useStreak } from "./api-badges.ts";
import { ScreenLink } from "./context.tsx";
import { useLearnData } from "./data.tsx";
import "./learn-badges.css";

/** Home: the next milestone, while the Achievements screen is on. Nothing while it is read, when that fails, or signed out. */
export function MilestoneCard() {
  const { signedIn } = useLearnData();
  const { data } = useStreak(signedIn);
  if (data === undefined || data.next === null) return null;
  const { next, current } = data;
  return (
    <section className="ln-card la-next" aria-label="Next milestone">
      <h2>
        <EngageGlyph art="flame" />
        Next milestone
      </h2>
      <p>
        <b>{daysWord(next.days)} in a row</b>
        <span>{gives(next)}</span>
      </p>
      <Meter value={current} max={next.days} tone="coin" label={`Days toward ${daysWord(next.days)}`} valueText={`${current} of ${daysWord(next.days)}`} />
      <p className="la-quiet">
        {daysWord(next.toGo)} to go · <ScreenLink to="achievements">See badges</ScreenLink>
      </p>
    </section>
  );
}
