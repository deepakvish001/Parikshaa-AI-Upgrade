import { memo, useState } from "react";
import { icon, Search, type LearnIcon } from "./icons.tsx";
import { ChevronDown, ChevronUp, count } from "./page-kit.tsx";
import type { Tone } from "./screens.ts";
import { fill } from "./text.ts";

/**
 * The topics as the mock's tiles (docs/learn/mock-v6 `.tpg`): each a filter that is on or off, with its sign, its colour
 * and how many problems it keeps. A topic none of these words name (staff's own, a tag) takes a colour from its name.
 */

export const TT = { topics: "Topics", all: "All topics", more: "{n} more topics", fewer: "Fewer topics" } as const;

const Layers = icon(
  "layers",
  <>
    <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
    <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
    <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
  </>,
);
/** An icon of strokes alone, from its paths. */
const lines = (name: string, ...paths: readonly string[]): LearnIcon => icon(name, paths.map((d) => <path key={d} d={d} />));

const ArrowLeftRight = lines("arrow-left-right", "M8 3 4 7l4 4", "M4 7h16", "m16 21 4-4-4-4", "M20 17H4");
const MoveHorizontal = lines("move-horizontal", "m18 8 4 4-4 4", "M2 12h20", "m6 8-4 4 4 4");
const Sigma = lines("sigma", "M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2");
const Hash = lines("hash", "M4 9h16", "M4 15h16", "M10 3 8 21", "M16 3l-2 18");
const Triangle = lines("triangle", "M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z");
const SortUp = lines("arrow-up-narrow-wide", "m3 8 4-4 4 4", "M7 4v16", "M11 12h4", "M11 16h7", "M11 20h10");
const Repeat = lines("repeat", "m17 2 4 4-4 4", "M3 11v-1a4 4 0 0 1 4-4h14", "m7 22-4-4 4-4", "M21 13v1a4 4 0 0 1-4 4H3");
const Link2 = lines("link-2", "M9 17H7A5 5 0 0 1 7 7h2", "M15 7h2a5 5 0 1 1 0 10h-2", "M8 12h8");
const Type = lines("type", "M12 4v16", "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2", "M9 20h6");
const RotateCcw = lines("rotate-ccw", "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", "M3 3v5h5");
const Braces = lines("braces", "M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1", "M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1");
const Grid = lines("grid-3x3", "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z", "M3 9h18", "M3 15h18", "M9 3v18", "M15 3v18");
const Rows = lines("rows-3", "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z", "M21 9H3", "M21 15H3");
const Coins = icon(
  "coins",
  <>
    <path d="M13.744 17.736a6 6 0 1 1-7.48-7.48" />
    <path d="M15 6h1v4" />
    <path d="m6.134 14.768.866-.5 2 3.464" />
    <circle cx="16" cy="8" r="6" />
  </>,
);
const Share2 = icon(
  "share-2",
  <>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
  </>,
);
const Network = icon(
  "network",
  <>
    <rect x="16" y="16" width="6" height="6" rx="1" />
    <rect x="2" y="16" width="6" height="6" rx="1" />
    <rect x="9" y="2" width="6" height="6" rx="1" />
    <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
    <path d="M12 12V8" />
  </>,
);
const Binary = icon(
  "binary",
  <>
    <rect x="14" y="14" width="4" height="6" rx="2" />
    <rect x="6" y="4" width="4" height="6" rx="2" />
    <path d="M6 20h4M14 10h4M6 14h2v6M14 4h2v6" />
  </>,
);
const Shapes = icon(
  "shapes",
  <>
    <path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <circle cx="17.5" cy="17.5" r="3.5" />
  </>,
);

/** By a word of the topic's name, the more telling word first. */
const LOOKS: readonly (readonly [RegExp, LearnIcon, Tone])[] = [
  [/two pointer/, ArrowLeftRight, "orange"],
  [/window/, MoveHorizontal, "sky"],
  [/search/, Search, "teal"],
  [/prefix|range|math|number/, Sigma, "blue"],
  [/hash|count/, Hash, "sky"],
  [/stack|queue/, Layers, "blue"],
  [/heap/, Triangle, "red"],
  [/sort/, SortUp, "violet"],
  [/greedy/, Coins, "gold"],
  [/dynamic|dp/, Grid, "pink"],
  [/graph/, Share2, "violet"],
  [/tree/, Network, "green"],
  [/recurs|backtrack/, Repeat, "green"],
  [/linked/, Link2, "pink"],
  [/bit/, Binary, "teal"],
  [/string/, Type, "red"],
  [/array/, Rows, "blue"],
  [/loop|condition/, RotateCcw, "blue"],
  [/function|class|object/, Braces, "red"],
];
const TONES: readonly Tone[] = ["teal", "violet", "sky", "orange", "green", "pink"];

export function topicLook(name: string): { readonly Icon: LearnIcon; readonly tone: Tone } {
  const said = name.toLowerCase();
  const look = LOOKS.find(([word]) => word.test(said));
  if (look !== undefined) return { Icon: look[1], tone: look[2] };
  let sum = 0;
  for (const c of said) sum += c.codePointAt(0)!;
  return { Icon: Shapes, tone: TONES[sum % TONES.length]! };
}

const TILES = 10;

/**
 * The one an address asked for is there whatever its place. One that was on stays while the page is open: switched off, it
 * is still there for the keyboard's focus, and to switch on again.
 */
export const TopicTiles = memo(function TopicTiles({ topics, all, on, choose }: { readonly topics: readonly (readonly [name: string, problems: number])[]; readonly all: number; readonly on: string | null; readonly choose: (topic: string | null) => void }) {
  const [whole, setWhole] = useState(false);
  const [been, setBeen] = useState<readonly string[]>([]);
  if (on !== null && !been.includes(on)) setBeen([...been, on]);
  if (topics.length === 0) return null;
  const first = topics.filter(([name], i) => i < TILES || been.includes(name));
  const hidden = topics.length - first.length;
  // The words come first for a reader; the tile draws its sign and number above them.
  const tile = (name: string, n?: number) => {
    const { Icon, tone } = topicLook(name);
    return (
      <button key={name} type="button" className={`lp-tile ln-tone ln-t-${tone}`} aria-pressed={name === on} onClick={() => choose(name === on ? null : name)}>
        <span>{name}</span>
        <span className="lp-tile-top">
          <Icon aria-hidden="true" />
          {n === undefined ? null : count(n)}
        </span>
      </button>
    );
  };
  return (
    <div className="lp-tiles" role="group" aria-label={TT.topics}>
      <button type="button" className="lp-tile ln-tone" aria-pressed={on === null} onClick={() => choose(null)}>
        <span>{TT.all}</span>
        <span className="lp-tile-top">
          <Layers aria-hidden="true" />
          {count(all)}
        </span>
      </button>
      {been.filter((name) => !topics.some(([topic]) => topic === name)).map((name) => tile(name))}
      {(whole ? topics : first).map(([name, n]) => tile(name, n))}
      {hidden > 0 ? (
        <button type="button" className="lp-tile ln-tone ln-t-slate" aria-expanded={whole} onClick={() => setWhole((w) => !w)}>
          <span>{whole ? TT.fewer : fill(TT.more, { n: hidden })}</span>
          <span className="lp-tile-top">{whole ? <ChevronUp aria-hidden="true" /> : <ChevronDown aria-hidden="true" />}</span>
        </button>
      ) : null}
    </div>
  );
});
