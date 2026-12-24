import type { AptitudeHub, SetCard, SetIntro, TopicPage } from "@parikshaa/core/browser";
import type { Attempt, AttemptQuestion } from "./api-tools.ts";
import type { Handler } from "./fake-api.tsx";

/**
 * Lane G's answers in the tests' fake API (docs/learn/launch/tp-all/SEAM.md): `"GET /practice/demo/…"`. fake-api.tsx spreads them in. By default a site with
 * no aptitude topic written yet (its questions one at a time, as before) and an IDE with two languages; a test puts
 * `HUB_TOOLS` and the rest in where it needs them.
 */

const set = (id: string, change: Partial<SetCard> = {}): SetCard => ({ id, kind: "set", number: 1, title: "Set 1", questions: 2, minutes: 10, standing: { open: false, taken: 0, best: null }, ...change });

export const SET_1 = set("s-1", { standing: { open: false, taken: 1, best: 80 } });
export const SET_2 = set("s-2", { number: 2, title: "Set 2" });
export const MOCK_1 = set("m-1", { kind: "mock", title: "Mock test 1" });

const topic = { slug: "percentages", section: "quantitative", title: "Percentages", summary: "Rises, falls and what is left.", textLanguage: "en", theory: true, cheat: true, sets: [SET_1, SET_2, MOCK_1], done: false } as const;
export const HUB_TOOLS: AptitudeHub = {
  title: "Aptitude, topic by topic",
  subtitle: "Read, then practise against the clock.",
  sections: [{ id: "quantitative", title: "Quantitative" }, { id: "logical", title: "Logical" }],
  topics: [topic, { slug: "series", section: "logical", title: "Number series", summary: "", textLanguage: "en", theory: false, cheat: false, sets: [], done: false }],
};
export const TOPIC_TOOLS: TopicPage = {
  ...topic,
  videoUrl: null,
  textLanguages: ["en", "hi-Latn"],
  text: {
    theory: "## Two changes\n\nA rise of $r$% multiplies by $1 + \\frac{r}{100}$. A pen costs \\$5.\n\n$$a + b + \\frac{ab}{100}$$",
    cheat: [
      { type: "table", title: "Formulas", columns: ["Situation", "Formula"], rows: [["A rise", "$1 + \\frac{r}{100}$"]] },
      { type: "list", title: "Safe shortcuts", items: ["Multiply the two multipliers."] },
      { type: "faq", title: "Common doubts", items: [{ q: "Why not zero?", a: "The fall is on more." }] },
    ],
  },
};
export const INTRO_TOOLS: SetIntro = {
  ...SET_1, summary: "", instructions: ["Read each question to its end.", "No notes, no AI help."], maxScore: 4, negative: true, passPercent: 50, textLanguage: "en", topic: { slug: "percentages", title: "Percentages" },
  attempts: [{ id: "a-0", score: 3.2, maxScore: 4, submittedAt: "2026-12-20T10:00:00Z" }],
};

const base = { stem: "", maxScore: 1, passage: null, images: [], translations: {}, id: "q", negativeMarks: 0 };
const question = (title: string, q: object): AttemptQuestion => ({ title, question: { ...base, ...q } as unknown as AttemptQuestion["question"], media: [], marks: 2, negative: 0.5, textLanguage: "en", textLanguages: ["en"] });
export const attemptOf = (change: Partial<Attempt> = {}, seconds = 600): Attempt => ({
  id: "a-1",
  set: { ...SET_1, standing: null, passPercent: 50 },
  state: "open",
  startedAt: new Date().toISOString(),
  now: new Date().toISOString(),
  endsAt: new Date(Date.now() + seconds * 1000).toISOString(),
  submittedAt: null,
  answers: {},
  flags: [],
  questions: [
    question("A price that rises, then falls", { kind: "mcq", stem: "Up 20%, then down 20%. By how much has it changed?", options: ["4% decrease", "No change"], multiple: false }),
    question("Two tailors", { kind: "numeric", stem: "How many days does it take?" }),
  ],
  result: null,
  ...change,
});
export const doneAttempt = (): Attempt =>
  attemptOf({
    state: "done", submittedAt: new Date().toISOString(), answers: { "0": "1" },
    result: {
      held: false, score: 0, maxScore: 4, percent: 0, passed: false, right: 0, wrong: 1, skipped: 1, seconds: 75,
      items: [{ outcome: "wrong", awarded: -0.5, key: "0", solution: "Work with **multipliers**.", closed: false }, { outcome: "skipped", awarded: 0, key: "13.5", solution: null, closed: false }],
    },
  });

export const TOOLS_ROUTES: Readonly<Record<string, Handler>> = {
  "GET /practice/demo/aptitude": () => ({ body: { title: "Aptitude", subtitle: "", sections: [], topics: [] } satisfies AptitudeHub }),
  "GET /practice/demo/core-cs": () => ({ body: { hub: "core-cs", practiceTitle: "Practise what you read", topics: [{ section: "cs-os", topic: "deadlock", questions: 3 }, { section: "cs-dbms", topic: "joins", questions: 1 }] } }),
  "GET /practice/demo/ide": () => ({ body: { languages: [{ id: "cpp", starter: "int main() {}\n" }, { id: "python", starter: "print('hello')\n" }], limits: { seconds: 2, mb: 256 } } }),
  "GET /practice/demo/saved-code": () => ({ body: { folders: [], files: [] } }),
};
