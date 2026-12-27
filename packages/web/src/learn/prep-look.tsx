import { ArrowLeftRight, Binary, BookOpen, Boxes, Calculator, CodeXml, Database, GitFork, Grid2x2, Hash, Layers, Link2, MessagesSquare, Network, Repeat, Rows3, Search, Share2, Sigma, Triangle, Trophy, Type, type LucideIcon } from "lucide-react";
import type { PlannerTask } from "@parikshaa/core/browser";
import { toneFor } from "./box.tsx";
import { askedAt, kindOf } from "./planner-parts.tsx";
import type { Tone } from "./screens.ts";

/** How a prep and its topics look: a drawing and a colour by the prep's name, an icon by what a topic is about, its colour by its name. */

const PREPS: readonly (readonly [RegExp, string, Tone])[] = [
  [/icpc|contest|codeforces|rating|competitive/i, "icpc", "gold"],
  [/campus|placement/i, "idcard", "violet"],
  [/zero|begin|first steps/i, "first", "green"],
  [/revis|month|refresh/i, "cal30", "sky"],
  [/gate|semester|exam/i, "book", "pink"],
  [/sql|data ?base/i, "dbms", "teal"],
  [/dynamic|\bdp\b/i, "dp", "pink"],
  [/graph/i, "graph", "violet"],
  [/tree/i, "tree", "green"],
  [/interview|company|job|switch|startup/i, "target", "red"],
];
export function prepLook(name: string): { readonly picture: string; readonly tone: Tone } {
  const found = PREPS.find(([about]) => about.test(name));
  return found === undefined ? { picture: "target", tone: toneFor(name) } : { picture: found[1], tone: found[2] };
}

const TOPICS: readonly (readonly [RegExp, LucideIcon])[] = [
  [/pointer|window/i, ArrowLeftRight],
  [/linked/i, Link2],
  [/binary search|search/i, Search],
  [/heap|priority/i, Triangle],
  [/tree|trie|bst/i, Network],
  [/graph|path|union|flow|matching/i, Share2],
  [/dynamic|\bdp\b|knapsack/i, Grid2x2],
  [/stack|queue/i, Layers],
  [/recurs|backtrack/i, GitFork],
  [/hash/i, Hash],
  [/string|text/i, Type],
  [/bit|xor/i, Binary],
  [/loop|repeat/i, Repeat],
  [/number|math|modul|combinat|geometry/i, Sigma],
  [/arithmetic|percent|ratio/i, Calculator],
  [/design|oop|class/i, Boxes],
  [/sql|quer|join|group|table/i, Database],
  [/contest|icpc|div/i, Trophy],
  [/array|prefix|sort|interval|matrix|greedy/i, Rows3],
];
/** What a task is of, as its card says it: its topic, else why it is there, else what kind it is. */
export const topicOf = (task: PlannerTask): string => (task.topic !== "" ? task.topic : task.askedBy.length > 0 ? "Company problems" : task.kind === "revise" ? "Revision" : task.kind === "custom" ? "Your own" : kindOf(task));
export const topicIcon = (topic: string): LucideIcon => TOPICS.find(([about]) => about.test(topic))?.[1] ?? (topic === "Revision" ? Repeat : topic === "Company problems" ? MessagesSquare : topic === "Your own" ? BookOpen : CodeXml);
export const topicTone = toneFor;
export const whyOf = (task: PlannerTask): string | null => (task.askedBy.length === 0 ? null : askedAt(task.askedBy));
