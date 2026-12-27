import { EngageGlyph, type EngageArt, type EngageTone } from "@parikshaa/brand/engage";
import type { BadgeUnit } from "@parikshaa/core/browser";
import { art as drawing } from "./page-head.tsx";
import type { Tone } from "./screens.ts";

/** The badges the mock has a 3D drawing of (`/art/b-*.webp`), by what the site calls them; a count's by what it counts. */
const BY_ID: Readonly<Record<string, string>> = { "first-pass": "b-first", "first-hard-one": "b-hard", "course-closed": "b-course", "on-the-day": "b-potd", "first-contest": "b-contest", "rated-1600": "b-rate" };
const BY_COUNT: Readonly<Record<string, string>> = { "days-7": "b-7", "days-30": "b-30", "problems-50": "b-50", "problems-100": "b-100" };
const TONES: Readonly<Record<EngageTone, Tone>> = { pen: "violet", tick: "green", coin: "orange", ink: "teal" };
/** A badge's own colour, for the card it stands on. */
export const badgeTone = (tone: EngageTone): Tone => TONES[tone];

/**
 * A badge as the approved mock draws it: a hexagon in a metal rim, with its number or our drawing on it, grey until it is
 * earned. Decorative: the badge's name and state are in words beside it.
 */
export function BadgeHex({ id, art, tone, number, unit = null, earned, size = 96 }: { readonly id?: string; readonly art: EngageArt; readonly tone: EngageTone; readonly number?: number | undefined; readonly unit?: BadgeUnit | null; readonly earned: boolean; readonly size?: number }) {
  const picture = (id === undefined ? undefined : BY_ID[id]) ?? (number === undefined || unit === null ? undefined : BY_COUNT[`${unit}-${number}`]);
  const className = `la-hex${earned ? "" : " la-hex-off"}`;
  if (picture !== undefined) return <img className={className} src={drawing(picture)} alt="" width={size} height={size} loading="lazy" />;
  return (
    <span className={`${className} ln-tone ln-t-${TONES[tone]}`} style={{ inlineSize: size, blockSize: size }} aria-hidden="true">
      <svg viewBox="8 4 80 88" focusable="false">
        <path className="la-hex-rim" d="M48 6 84 26v44L48 90 12 70V26Z" />
        <path className="la-hex-face" d="M48 14 77 30v36L48 82 19 66V30Z" />
        {number === undefined ? null : (
          <text x="48" y="59" textAnchor="middle" className={number > 99 ? "la-hex-long" : undefined}>
            {number}
          </text>
        )}
      </svg>
      {number === undefined ? <EngageGlyph art={art} /> : null}
    </span>
  );
}
