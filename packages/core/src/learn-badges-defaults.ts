import type { Badge, BadgeArt, BadgeCategory, BadgeRule, BadgeTone, Milestone } from "./learn-badges.js";

/**
 * The badges and milestones every site starts with (TP2-PLAN §6.2, §7.1). Our own ladder, words and drawings. The API adds
 * them for each organisation once; staff change, order and switch them off in the console, and a change here never
 * overwrites theirs.
 */
const badge = (id: string, category: BadgeCategory, rule: BadgeRule, art: BadgeArt, tone: BadgeTone, en: readonly [string, string], hg: readonly [string, string]) => ({
  id,
  category,
  rule,
  art,
  tone,
  title: en[0],
  line: en[1],
  translations: { "hi-Latn": { title: hg[0], line: hg[1] } },
});

const BADGES = [
  badge("warm-start", "consistency", { type: "streak", days: 3 }, "sprout", "coin", ["Warm start", "Three days in a row"], ["Achhi shuruaat", "Lagataar teen din"]),
  badge("ten-in-a-row", "consistency", { type: "streak", days: 10 }, "flame", "coin", ["Ten in a row", "Ten days, none missed"], ["Lagataar das", "Das din, ek bhi nahi chhoota"]),
  badge("three-weeks-in", "consistency", { type: "streak", days: 21 }, "calendar", "coin", ["Three weeks in", "21 days of practice"], ["Teen hafte poore", "21 din ki practice"]),
  badge("steady-hand", "consistency", { type: "streak", days: 45 }, "anchor", "coin", ["Steady hand", "45 days in one streak"], ["Tika hua haath", "Ek streak me 45 din"]),
  badge("whole-season", "consistency", { type: "streak", days: 120 }, "leaf", "coin", ["A whole season", "120 days in one streak"], ["Poora mausam", "Ek streak me 120 din"]),
  badge("most-of-a-year", "consistency", { type: "streak", days: 300 }, "sun", "coin", ["Most of a year", "300 days in one streak"], ["Lagbhag poora saal", "Ek streak me 300 din"]),
  badge("first-pass", "solving", { type: "solved", count: 1 }, "tick", "tick", ["First pass", "Your first problem accepted"], ["Pehla pass", "Pehla problem accept hua"]),
  badge("fifteen-down", "solving", { type: "solved", count: 15 }, "stack", "tick", ["Fifteen down", "15 problems solved"], ["Pandrah ho gaye", "15 problems solve kiye"]),
  badge("sixty-solved", "solving", { type: "solved", count: 60 }, "steps", "tick", ["Sixty solved", "60 problems solved"], ["Saath solve", "60 problems solve kiye"]),
  badge("one-fifty", "solving", { type: "solved", count: 150 }, "mountain", "tick", ["One-fifty", "150 problems solved"], ["Dedh sau", "150 problems solve kiye"]),
  badge("four-hundred", "solving", { type: "solved", count: 400 }, "summit", "tick", ["Four hundred", "400 problems solved"], ["Chaar sau", "400 problems solve kiye"]),
  badge("first-hard-one", "solving", { type: "solved", count: 1, difficulty: "hard" }, "star", "tick", ["First hard one", "Your first hard problem"], ["Pehla hard", "Pehla hard problem solve kiya"]),
  badge("many-tools", "solving", { type: "patterns", patterns: 8, each: 3 }, "tools", "tick", ["Many tools", "Three problems in each of eight patterns"], ["Bahut saare tareeke", "Aath patterns me teen-teen problems"]),
  badge("table-reader", "solving", { type: "solved", count: 20, subject: "sql" }, "table", "tick", ["Table reader", "20 SQL problems solved"], ["Table padhne wale", "20 SQL problems solve kiye"]),
  badge("ten-lessons", "courses", { type: "lessons", count: 10 }, "page", "pen", ["Ten lessons", "Ten lessons finished"], ["Das lessons", "Das lessons poore kiye"]),
  badge("forty-lessons", "courses", { type: "lessons", count: 40 }, "stack", "pen", ["Forty lessons", "40 lessons finished"], ["Chaalis lessons", "40 lessons poore kiye"]),
  badge("course-closed", "courses", { type: "courses", count: 1 }, "flag", "pen", ["Course closed", "A whole course finished"], ["Course poora", "Ek poora course khatam"]),
  badge("three-courses", "courses", { type: "courses", count: 3 }, "shelf", "pen", ["Three courses", "Three courses finished"], ["Teen courses", "Teen courses poore kiye"]),
  badge("on-the-day", "taking-part", { type: "potd", count: 1 }, "clock", "ink", ["On the day", "A problem of the day, on its day"], ["Usi din", "Problem of the day usi din solve kiya"]),
  badge("twelve-on-time", "taking-part", { type: "potd", count: 12 }, "calendar", "ink", ["Twelve on time", "12 problems of the day, each on its day"], ["Baarah samay par", "12 problems of the day, usi din"]),
  badge("first-contest", "taking-part", { type: "contests", count: 1 }, "flag", "ink", ["First contest", "Your first rated contest"], ["Pehla contest", "Pehla rated contest"]),
  badge("top-three", "taking-part", { type: "contest_rank", rank: 3, field: 10 }, "steps", "ink", ["Top three", "Third or better among ten or more"], ["Top teen", "Das ya zyada me teesre ya upar"]),
  badge("rated-1600", "taking-part", { type: "rating", rating: 1600 }, "graph", "ink", ["Rated 1600", "A contest rating of 1600"], ["1600 rating", "Contest rating 1600 tak"]),
  badge("told-the-story", "taking-part", { type: "experiences", count: 1 }, "pen", "ink", ["Told the story", "An interview experience others can read"], ["Apni kahani batayi", "Interview ka anubhav sabke liye likha"]),
];

export const DEFAULT_BADGES: readonly Badge[] = BADGES.map((b, i) => ({ ...b, position: BADGES.slice(0, i).filter((x) => x.category === b.category).length, builtin: true, enabled: true, version: 1 }));

const step = (days: number, coins: number, daysOff = 0): Milestone => ({
  id: `streak-${days}`,
  builtin: true,
  days,
  title: `${days} days`,
  line: "",
  translations: { "hi-Latn": { title: `${days} din`, line: "" } },
  coins,
  daysOff,
  badgeId: null,
  itemId: null,
  claimDays: null,
  enabled: true,
  version: 1,
});

/** Coins, and a day off to keep at three of them. No goods: staff add those (owner, 23 Dec 2026). */
export const DEFAULT_MILESTONES: readonly Milestone[] = [step(3, 10), step(10, 40), step(21, 100, 1), step(45, 250), step(75, 400, 1), step(120, 700), step(200, 1200, 1), step(300, 2000)];
