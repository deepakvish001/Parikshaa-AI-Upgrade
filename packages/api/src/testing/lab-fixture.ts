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

// --- a lab whose guesses are scored ------------------------------------------------------------------------------------------

/** Rents that follow the area, a little off: `rate` rupees a square foot. The same each time. */
const shops = (rate: number, n: number, from: number) => Array.from({ length: n }, (_, i) => [((i * 37 + from) % 90) + 10, ((i * 53 + from) % 41) - 20] as const).map(([area, off]) => [area, area * rate + 500 + off] as const);
const known = (rate: number, n: number) => `area,rent\n${shops(rate, n, 3).map((r) => r.join(",")).join("\n")}\n`;
const asked = (rate: number, n: number) => `area\n${shops(rate, n, 11).map(([a]) => a).join("\n")}\n`;
const rents = (rate: number, n: number) => `${shops(rate, n, 11).map(([, r]) => r).join("\n")}\n`;
const FIT = "mx = sum(a for a, _ in rows) / len(rows)\nmy = sum(r for _, r in rows) / len(rows)\nslope = sum((a - mx) * (r - my) for a, r in rows) / sum((a - mx) ** 2 for a, _ in rows)\nguess = [my + slope * (a - mx) for a in new]";

/** In plain Python too: a line fitted to rents, held to its mean absolute error on shops whose rents are not told. */
export const modelFixture = (more: Partial<LabItem> = {}): LabItem =>
  labFixture({
    slug: "lab-shop-rents",
    title: "Shop rents",
    level: "L1",
    subject: "ml",
    track: "ml-first",
    skill: "Fit a line",
    summary: "Rents of eighty shops. Guess the rents of sixty more.",
    data: [
      { file: "shops.csv", rows: 80, columns: [{ name: "area", what: "Square feet" }, { name: "rent", what: "Rupees a month" }], note: "Made for this lab, by us.", content: known(40, 80), other: known(55, 70) },
      { file: "new.csv", rows: 60, columns: [{ name: "area", what: "Square feet" }], note: "Made for this lab, by us.", content: asked(40, 60), other: asked(55, 64) },
    ],
    parts: [
      {
        id: "find",
        title: "Guess the rents",
        line: "Read both files, then guess.",
        cells: [{ id: "read", source: 'rows = [tuple(map(float, l.split(","))) for l in open("shops.csv").read().split()[1:]]\nnew = [float(l) for l in open("new.csv").read().split()[1:]]', first: true }, { activity: "mean" }, { activity: "guess" }],
      },
    ],
    activities: [
      { id: "mean", kind: "variable", part: "find", title: "The mean rent", ask: "Put the mean rent of the shops in `mean_rent`.", name: "mean_rent", starter: "mean_rent = 0", solution: "mean_rent = sum(r for _, r in rows) / len(rows)", wrong: [{ id: "of-the-area", why: "The area's mean", source: "mean_rent = sum(a for a, _ in rows) / len(rows)", caught: "shown" }, { id: "for-eighty", why: "Divides by eighty, whatever the table", source: "mean_rent = sum(r for _, r in rows) / 80", caught: "other" }], ...said },
      {
        id: "guess",
        kind: "variable",
        part: "find",
        title: "Guess sixty rents",
        ask: "Guess the rent of each shop in `new`, in their order. Name the list `guess`.",
        name: "guess",
        starter: "guess = [mean_rent for a in new]",
        solution: FIT,
        wrong: [
          { id: "the-mean", why: "One guess for all", source: "guess = [mean_rent for a in new]", caught: "shown" },
          { id: "rate-by-hand", why: "The rate is written by hand", source: "guess = [40 * a + 500 for a in new]", caught: "other" },
        ],
        score: { metric: "mae", bar: 25, content: rents(40, 60), other: rents(55, 64) },
        ...said,
      },
      { id: "size", kind: "number", part: "find", title: "How many shops", ask: "How many shops have a rent?", answer: 80, solution: "len(rows)", nudge: "Count the rows of the first file.", ...said },
      { id: "why", kind: "choice", part: "find", title: "Why new shops", ask: "Why is the model scored on shops it has not seen?", options: ["It could have learnt the old ones by heart", "They are cheaper"], correct: 0, nudge: "Think of a model that keeps every row.", ...said },
    ] as LabItem["activities"],
    translations: {
      "hi-Latn": {
        title: "Dukaan ka kiraya",
        skill: "Line fit karna",
        summary: "Assi dukaanon ka kiraya. Saath aur ka anumaan lagayein.",
        learn: ["File ko list me padhna", "Zaroori rows rakhna"],
        data: ["shops.csv", "new.csv"].map((file) => ({ file, note: "Humne isi lab ke liye banaya.", columns: [{ name: "area", what: "Square feet" }, ...(file === "new.csv" ? [] : [{ name: "rent", what: "Mahine ke rupaye" }])] })),
        parts: [{ id: "find", title: "Kiraye ka anumaan", line: "Dono file padhein, phir anumaan lagayein." }],
        activities: [
          { id: "mean", title: "Average kiraya", ask: "Dukaanon ka average kiraya `mean_rent` me rakhein.", ...hinglish },
          { id: "guess", title: "Saath anumaan", ask: "`new` ki har dukaan ka kiraya, usi kram me. List ka naam `guess` dein.", ...hinglish },
          { id: "size", title: "Kitni dukaan", ask: "Kitni dukaanon ka kiraya pata hai?", nudge: "Pehli file ki rows ginein.", ...hinglish },
          { id: "why", title: "Nayi dukaan kyun", ask: "Model ko un dukaanon par kyun naapte hain jo usne nahi dekhi?", options: ["Purani usne rat li hongi", "Wo sasti hain"], nudge: "Sochiye ek model jo har row yaad rakhta hai.", ...hinglish },
        ],
      },
    } as NonNullable<LabItem["translations"]>,
    ...more,
  });
