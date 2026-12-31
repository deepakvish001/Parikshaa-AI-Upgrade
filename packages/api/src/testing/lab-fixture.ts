import type { LabItem } from "../content/types.js";

/** A small lab in plain Python, so its checks run for real wherever python3 is: no pandas. Its second table has a city more. */
const rows = (list: readonly (readonly [string, number])[]) => `city,sales\n${list.map(([c, n]) => `${c},${n}`).join("\n")}\n`;
const said = { hints: ["Look at every row.", "Keep what fits the question.", "A list comprehension with an if does it."], explain: "A list comprehension reads each row once and keeps what the condition allows." };
const hinglish = { hints: ["Har row dekhein.", "Jo sawaal par baithe wo rakhein.", "if wali list comprehension se ho jaata hai."], explain: "List comprehension har row ek baar padhti hai aur wahi rakhti hai jo shart maanti hai." };

export const labFixture = (more: Partial<LabItem> = {}): LabItem =>
  ({
    schema: "parikshaa.content/lab@1",
    slug: "lab-city-sales",
    version: 1,
    title: "City sales",
    tier: "public",
    text_language: "en",
    difficulty: "easy",
    level: "L1",
    tags: { topics: ["python", "lists"] },
    authoring: { author: "Parikshaa content team", generated_with: "ai+human", originality: "Written for Parikshaa's own tests: our own table and our own words.", review: { state: "self-checked" } },
    subject: "statistics",
    track: "stats-describe",
    skill: "Read a list",
    minutes: 10,
    summary: "Six rows of sales. Find the big ones and add them up.",
    learn: ["Read a file into a list", "Keep the rows you need"],
    data: [
      {
        file: "sales.csv",
        rows: 6,
        columns: [
          { name: "city", what: "Name of the city" },
          { name: "sales", what: "Rupees sold in a day" },
        ],
        note: "Made for this lab, by us.",
        content: rows([["Pune", 50], ["Agra", 120], ["Pune", 90], ["Kochi", 300], ["Agra", 10], ["Kochi", 80]]),
        other: rows([["Pune", 500], ["Surat", 20], ["Agra", 101], ["Surat", 700]]),
      },
    ],
    parts: [
      {
        id: "find",
        title: "Find the rows",
        line: "Read the file, then keep what you need.",
        cells: [{ id: "read", source: 'import csv\n\nrows = [(r["city"], int(r["sales"])) for r in csv.DictReader(open("sales.csv"))]', first: true }, { activity: "big" }, { activity: "total" }],
      },
    ],
    activities: [
      {
        id: "big",
        kind: "variable",
        part: "find",
        title: "The big ones",
        ask: "Keep the sales above 85, in their order. Name the list `big`.",
        name: "big",
        starter: "big = []",
        solution: "big = [n for _, n in rows if n > 85]",
        wrong: [
          { id: "with-the-small", why: "Every sale is kept", source: "big = [n for _, n in rows]", caught: "shown" },
          { id: "by-hand", why: "The numbers are written by hand", source: "big = [120, 90, 300]", caught: "other" },
        ],
        ...said,
      },
      {
        id: "total",
        kind: "number",
        part: "find",
        title: "All of them",
        ask: "How much was sold in all?",
        answer: 650,
        solution: "sum(n for _, n in rows)",
        nudge: "Add the sales of every row, not of the big ones alone.",
        ...said,
      },
      { id: "best", kind: "choice", part: "find", title: "The best city", ask: "Which city sold the most in one day?", options: ["Pune", "Agra", "Kochi"], correct: 2, nudge: "Look for the row with the largest number.", ...said },
      { id: "why", kind: "choice", part: "find", title: "Why a list", ask: "Why did we keep the numbers in a list?", options: ["To use all of them again", "A file cannot be read"], correct: 0, nudge: "Think of the next question you ask of them.", ...said },
    ],
    translations: {
      "hi-Latn": {
        title: "Shehar ki bikri",
        skill: "List padhna",
        summary: "Bikri ki 6 rows. Badi wali dhoondhein aur jodein.",
        learn: ["File ko list me padhna", "Zaroori rows rakhna"],
        data: [{ file: "sales.csv", note: "Humne isi lab ke liye banaya.", columns: [{ name: "city", what: "Shehar ka naam" }, { name: "sales", what: "Ek din ki bikri, rupaye me" }] }],
        parts: [{ id: "find", title: "Rows dhoondhein", line: "File padhein, phir jo chahiye wo rakhein." }],
        activities: [
          { id: "big", title: "Badi wali", ask: "85 se upar ki bikri rakhein, usi kram me. List ka naam `big` dein.", ...hinglish },
          { id: "total", title: "Sab milakar", ask: "Kul kitni bikri hui?", nudge: "Har row ki bikri jodein, sirf badi wali nahi.", ...hinglish },
          { id: "best", title: "Sabse achha shehar", ask: "Ek din me sabse zyada bikri kis shehar me hui?", options: ["Pune", "Agra", "Kochi"], nudge: "Sabse bada number wali row dhoondhein.", ...hinglish },
          { id: "why", title: "List kyun", ask: "Humne numbers ko list me kyun rakha?", options: ["Unhe phir se istemal karne ke liye", "File padhi nahi ja sakti"], nudge: "Sochiye ki aap unse agla sawaal kya poochhenge.", ...hinglish },
        ],
      },
    },
    ...more,
  }) as unknown as LabItem;
