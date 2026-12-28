export type Lang = "en" | "hi";
export type Look = "day" | "night";

/** What the lang attribute says for each language. */
export const tags: Record<Lang, string> = { en: "en", hi: "hi-Latn" };

/** One text, or two: `one` for exactly 1, `other` for every other number. */
export type Word = string | { one: string; other: string };

const en = {
  office: "Village office",
  language: "Language",
  night: "Night look",
  welcome: "What do you need today?",
  birth: "Birth record",
  land: "Land map",
  water: "Water connection",
  pension: "Pension form",
  file: "Your file",
  papers: { one: "{n} paper in the file", other: "{n} papers in the file" },
  bring: { one: "Bring {n} photo and {n} copy", other: "Bring {n} photos and {n} copies" },
  add: "Add a paper",
  take: "Take one out",
  visitor: "The visitor's screen",
  dayNow: "Screen: day look",
  nightNow: "Screen: night look",
} satisfies Record<string, Word>;

export type WordKey = keyof typeof en;

// Nobody has written all of them yet.
const hi: Partial<Record<WordKey, Word>> = {
  office: "Gaon ka daftar",
  language: "Bhasha",
  night: "Raat ka look",
  welcome: "Aaj aapko kya chahiye?",
  birth: "Janm ka record",
  land: "Zameen ka naksha",
  water: "Paani ka connection",
  file: "Aapki file",
  papers: "File me {n} kaagaz",
  add: "Ek kaagaz jodo",
  take: "Ek nikalo",
  visitor: "Visitor ki screen",
  dayNow: "Screen: din ka look",
  nightNow: "Screen: raat ka look",
};

export const words: { en: Record<WordKey, Word>; hi: Partial<Record<WordKey, Word>> } = { en, hi };
