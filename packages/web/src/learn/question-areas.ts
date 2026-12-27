import type { TopicCard } from "@parikshaa/core/browser";
import type { AptSection } from "./questions.ts";
import type { Folder, FolderGroup, FolderRow } from "./folders.ts";
import type { Tone } from "./screens.ts";

/**
 * Aptitude's sections and core CS's subjects as the approved mock lays them out (docs/learn/mock-v7: `D.apt`, `D.cs`): each a
 * card, and its topics in a few folders. A question is in one by its tags: the first is its section, the second its topic
 * (questions.ts); a topic no folder names is in the last one, so nothing published is ever out of sight.
 */
export interface Area {
  /** Its address: `aptitude/quant`, `core-cs/dbms`. */
  readonly id: string;
  /** The tag its questions have. */
  readonly section: string;
  readonly name: string;
  readonly line: string;
  /** Its drawing in `/art/`. */
  readonly picture: string;
  readonly tone: Tone;
  /** The section staff write its theory, sets and mocks under (core learn-practice-tools.ts), for aptitude. */
  readonly written?: string;
  readonly parts: readonly (readonly [name: string, topics: readonly string[]])[];
}

export const APTITUDE_AREAS: readonly Area[] = [
  {
    id: "quant",
    section: "aptitude-quant",
    name: "Quantitative",
    line: "Numbers, percentages, speed, work, shapes and chance.",
    picture: "math",
    tone: "violet",
    written: "quantitative",
    parts: [
      ["Numbers", ["number-system", "divisibility-and-remainders", "hcf-and-lcm", "logarithms-and-indices", "progressions", "algebra-and-equations"]],
      ["Percent and money", ["percentages", "profit-and-loss", "simple-and-compound-interest", "interest", "partnership"]],
      ["Ratios and averages", ["ratio-and-proportion", "averages", "ages", "mixtures-and-alligation"]],
      ["Speed and work", ["time-speed-distance", "speed-distance", "trains", "boats-and-streams", "time-and-work", "pipes-and-cisterns"]],
      ["Shapes and data", ["geometry", "mensuration", "data-interpretation"]],
      ["Counting and chance", ["permutations-and-combinations", "probability", "sets-and-venn-diagrams"]],
    ],
  },
  {
    id: "reasoning",
    section: "aptitude-logical",
    name: "Reasoning",
    line: "Series, codes, seating, puzzles and arguments.",
    picture: "patterns",
    tone: "green",
    written: "logical",
    parts: [
      ["Series and codes", ["number-series", "letter-series", "coding-decoding", "odd-one-out-and-analogy", "input-output-machines"]],
      ["People and places", ["blood-relations", "direction-sense", "ranking-and-order", "seating-in-a-row", "seating-in-a-circle", "seating-arrangement", "puzzles-and-schedules"]],
      ["Logic", ["syllogisms", "syllogism", "data-sufficiency", "cubes-and-dice"]],
      ["Arguments", ["statement-and-assumption", "statement-and-conclusion", "critical-reasoning", "courses-of-action"]],
    ],
  },
  {
    id: "verbal",
    section: "aptitude-verbal",
    name: "Verbal",
    line: "Reading, grammar, words and order.",
    picture: "book",
    tone: "teal",
    written: "verbal",
    parts: [
      ["Reading", ["reading-comprehension", "cloze-passages", "para-jumbles"]],
      ["Grammar", ["sentence-correction", "error-spotting", "prepositions-and-articles"]],
      ["Words", ["fill-in-the-blanks", "synonyms-and-antonyms", "idioms-and-phrases"]],
    ],
  },
];

/** The three subjects Core CS shows (owner, 27 Dec 2026). */
export const CS_AREAS: readonly Area[] = [
  {
    id: "dbms",
    section: "cs-dbms",
    name: "DBMS",
    line: "Tables, keys, SQL, normal forms, transactions, indexes and recovery.",
    picture: "dbms",
    tone: "blue",
    parts: [
      ["Tables and keys", ["er-and-relational-model", "keys", "sql-and-joins", "joins"]],
      ["Design", ["normalization", "indexing"]],
      ["Transactions", ["transactions-and-acid", "concurrency-control", "recovery-and-logs"]],
      ["Scale", ["nosql-and-scaling"]],
    ],
  },
  {
    id: "cn",
    section: "cs-cn",
    name: "Computer Networks",
    line: "Layers, addresses, routing, TCP, DNS, HTTP and security.",
    picture: "cn",
    tone: "sky",
    parts: [
      ["The layers", ["osi-and-tcp-ip-layers", "data-link-layer"]],
      ["Getting there", ["ip-addressing-and-subnets", "routing"]],
      ["Transport", ["tcp-and-udp", "flow-and-congestion-control"]],
      ["The web", ["dns-and-http", "network-security"]],
    ],
  },
  {
    id: "os",
    section: "cs-os",
    name: "Operating Systems",
    line: "Processes, scheduling, locks, memory, files and Linux.",
    picture: "os",
    tone: "green",
    parts: [
      ["Processes", ["processes-and-threads", "cpu-scheduling"]],
      ["Working together", ["synchronization", "deadlocks", "deadlock"]],
      ["Memory", ["memory-management", "paging-and-virtual-memory"]],
      ["Files and Linux", ["file-systems-and-disks", "devices-and-performance", "system-calls-and-linux"]],
    ],
  },
];

const more = (id: string, section: string, name: string, picture: string, tone: Tone): Area => ({ id, section, name, line: "", picture, tone, parts: [] });

/** What core CS has beside the three: by its own address and from a line at the page's foot, until it has a home of its own. */
export const CS_MORE: readonly Area[] = [
  more("oop", "cs-oop", "Object-oriented programming", "design", "gold"),
  more("dsa", "dsa-concept", "Data structures and complexity", "tree", "teal"),
  more("sql", "sql-concept", "SQL", "sql", "gold"),
  more("lld", "cs-lld", "Low-level design", "design", "pink"),
  more("hld", "sd-hld", "High-level design", "design", "navy"),
];

const LANG = { c: ["C", "c"], cpp: ["C++", "cpp"], java: ["Java", "java"], python: ["Python", "python"], javascript: ["JavaScript", "js"] } as const;
/** What aptitude has beside its three sections. */
const APTITUDE_MORE: readonly Area[] = [...Object.entries(LANG).map(([id, [name, picture]]) => more(`read-${id}`, `lang-${id}`, `Read the code: ${name}`, picture, "navy")), more("other", "", "Other questions", "book", "navy")];

const slugOf = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const isCs = (section: string) => [...CS_AREAS, ...CS_MORE].some((a) => a.section === section);

/** The area a section's questions are in: one Learn does not know has its own name (`words`). */
export const areaOfSection = (section: string, words: (tag: string) => string): Area => [...APTITUDE_AREAS, ...CS_AREAS, ...CS_MORE, ...APTITUDE_MORE].find((a) => a.section === section) ?? more(slugOf(section), section, words(section), "book", "navy");

/** The areas beside a page's cards that have something, in the site's order. A section Learn does not know is aptitude's, by its own name. */
export function besides(sections: readonly AptSection[], page: "aptitude" | "core-cs", csOn: boolean, words: (tag: string) => string): readonly Area[] {
  const own = page === "aptitude" ? APTITUDE_AREAS : CS_AREAS;
  return sections.filter((s) => !own.some((a) => a.section === s.id) && (page === "core-cs" ? isCs(s.id) : !(csOn && isCs(s.id)))).map((s) => areaOfSection(s.id, words));
}

/** An area's topics in its folders, and what staff wrote for each (`papers`, by the folder's key). */
export interface AreaFolders {
  readonly groups: readonly FolderGroup[];
  readonly papers: ReadonlyMap<string, TopicCard>;
}

/** The last folder of an area whose topics no other names. */
const REST = "More topics";

export function areaFolders(area: Area, section: AptSection | undefined, written: readonly TopicCard[], row: (problem: AptSection["topics"][number]["problems"][number], topic: AptSection["topics"][number]) => FolderRow): AreaFolders {
  const papers = new Map<string, TopicCard>();
  const folders = new Map<string, Folder>();
  for (const topic of section?.topics ?? []) folders.set(topic.key, { key: topic.key, name: topic.name === "" ? area.name : topic.name, rows: topic.problems.map((p) => row(p, topic)) });
  for (const card of written) {
    papers.set(card.slug, card);
    // The name staff gave the topic, over its questions' tag.
    folders.set(card.slug, { key: card.slug, name: card.title, rows: folders.get(card.slug)?.rows ?? [] });
  }
  if (area.parts.length === 0) return { groups: [...folders.values()].map((f) => ({ key: f.key, name: f.name ?? area.name, subs: [{ ...f, name: null, key: `${f.key}-0` }] })), papers };
  const placed = area.parts.map(([name, topics], i): FolderGroup => ({ key: `part-${i + 1}`, name, subs: topics.flatMap((t) => folders.get(t) ?? []) }));
  const named = new Set(area.parts.flatMap(([, topics]) => topics));
  const rest = [...folders.values()].filter((f) => !named.has(f.key));
  return { groups: [...placed, { key: "part-more", name: REST, subs: rest }].filter((g) => g.subs.length > 0), papers };
}
