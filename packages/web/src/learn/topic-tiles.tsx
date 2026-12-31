import { memo, useState } from "react";
import { toneClass, toneFor } from "./box.tsx";
import { ChevronDown, ChevronUp, count } from "./page-kit.tsx";
import { fill } from "./text.ts";
import { topicIcon } from "./topic-tag.tsx";

/**
 * The topics as the mock's pills (docs/learn/mock-v7 `.pills`): each a filter that is on or off, with its sign in its
 * colour and how many problems it keeps.
 */

export const TT = { topics: "Topics", all: "All topics", more: "{n} more", fewer: "Fewer" } as const;

const FIRST = 9;

/**
 * The one an address asked for is there whatever its place. One that was on stays while the page is open: switched off, it
 * is still there for the keyboard's focus, and to switch on again.
 */
export const TopicTiles = memo(function TopicTiles({ topics, all = topics.length, on, choose }: { readonly topics: readonly (readonly [name: string, problems: number])[]; /** How many there are, when `topics` is the first of them. */ readonly all?: number | undefined; readonly on: string | null; readonly choose: (topic: string | null) => void }) {
  const [whole, setWhole] = useState(false);
  const [been, setBeen] = useState<readonly string[]>([]);
  if (on !== null && !been.includes(on)) setBeen([...been, on]);
  if (topics.length === 0) return null;
  const first = topics.filter(([name], i) => i < FIRST || been.includes(name));
  const hidden = all - first.length;
  const pill = (name: string, n?: number) => {
    const Icon = topicIcon(name);
    return (
      <button key={name} type="button" className={`pk-pill ${toneClass(toneFor(name))}`} aria-pressed={name === on} onClick={() => choose(name === on ? null : name)}>
        <Icon aria-hidden="true" />
        {name}
        {n === undefined ? null : <small>{count(n)}</small>}
      </button>
    );
  };
  return (
    <div className="pk-pills" role="group" aria-label={TT.topics}>
      <button type="button" className="pk-pill" aria-pressed={on === null} onClick={() => choose(null)}>
        {TT.all}
      </button>
      {been.filter((name) => !topics.some(([topic]) => topic === name)).map((name) => pill(name))}
      {(whole ? topics : first).map(([name, n]) => pill(name, n))}
      {hidden > 0 ? (
        <button type="button" className="pk-pill" aria-expanded={whole} onClick={() => setWhole((w) => !w)}>
          {whole ? TT.fewer : fill(TT.more, { n: hidden })}
          {whole ? <ChevronUp aria-hidden="true" /> : <ChevronDown aria-hidden="true" />}
        </button>
      ) : null}
    </div>
  );
});
