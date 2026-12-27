import { toneClass, toneFor } from "./box.tsx";
import { icon, Search, type LearnIcon } from "./icons.tsx";
import "./topic-tag.css";

/** What a topic looks like wherever it is named: a sign by its words, and its colour. */

export const LayersIcon = icon(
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
const LOOKS: readonly (readonly [RegExp, LearnIcon])[] = [
  [/two pointer/, ArrowLeftRight],
  [/window/, MoveHorizontal],
  [/search/, Search],
  [/prefix|range|math|number/, Sigma],
  [/hash|count/, Hash],
  [/stack|queue/, LayersIcon],
  [/heap/, Triangle],
  [/sort/, SortUp],
  [/greedy/, Coins],
  [/dynamic|dp/, Grid],
  [/graph/, Share2],
  [/tree/, Network],
  [/recurs|backtrack/, Repeat],
  [/linked/, Link2],
  [/bit/, Binary],
  [/string/, Type],
  [/array/, Rows],
  [/loop|condition/, RotateCcw],
  [/function|class|object/, Braces],
];
/** The sign of a topic; one these words do not name (staff's own, a tag) has a plain one. Its colour is `toneFor` its name (box.tsx). */
export function topicIcon(name: string): LearnIcon {
  const said = name.toLowerCase();
  return LOOKS.find(([word]) => word.test(said))?.[1] ?? Shapes;
}

/** A topic's tag: its sign and its name, on its colour. */
export function TopicTag({ name, className }: { readonly name: string; readonly className?: string }) {
  const Icon = topicIcon(name);
  // The words are cut, never the box: a long topic keeps to its cell.
  return (
    <span className={`vk-tag tt-tag ${toneClass(toneFor(name))}${className === undefined ? "" : ` ${className}`}`} title={name}>
      <Icon aria-hidden="true" />
      <span>{name.charAt(0).toUpperCase() + name.slice(1)}</span>
    </span>
  );
}
