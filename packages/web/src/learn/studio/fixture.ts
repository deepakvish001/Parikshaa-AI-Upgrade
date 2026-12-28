import type { WebCheck, WebSetup } from "@parikshaa/core/web";
import type { Problem } from "../../practice/client.ts";

/** A web problem for Studio's tests: a small page of three files, one read only, and three visible checks. */
export const SETUP: WebSetup = {
  entry: "index.html",
  allowNew: true,
  files: [
    {
      path: "index.html",
      content: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Mess menu</title>
    <link rel="stylesheet" href="base.css">
    <link rel="stylesheet" href="style.css">
    <script src="app.js" defer></script>
  </head>
  <body>
    <main>
      <h1>Hostel mess</h1>
      <p class="note">Tonight's plates: <output id="count">0</output></p>
      <!-- Add the button here -->
      <ul class="dishes">
        <li>Rajma chawal</li>
        <li>Aloo paratha</li>
        <li>Curd rice</li>
      </ul>
    </main>
  </body>
</html>
`,
    },
    { path: "base.css", readOnly: true, content: `body {\n  margin: 0;\n  font-family: system-ui, sans-serif;\n  color: #1c2333;\n  background: #fff8ec;\n}\nmain {\n  max-width: 720px;\n  margin: 0 auto;\n  padding: 24px;\n}\n` },
    { path: "style.css", content: `.dishes {\n  padding: 0;\n  list-style: none;\n  /* put the dishes side by side */\n}\n.dishes li {\n  padding: 16px;\n  background: #ffffff;\n  border: 1px solid #ead9bd;\n  border-radius: 10px;\n}\n` },
    { path: "app.js", content: `// Every press of "Add a plate" adds one to the count.\nconst count = document.querySelector("#count");\nconsole.log("plates so far:", Number(count.textContent));\n` },
  ],
};

export const SOLVED: Readonly<Record<string, string>> = {
  "index.html": SETUP.files[0]!.content.replace("<!-- Add the button here -->", `<button type="button" id="add">Add a plate</button>`),
  "base.css": SETUP.files[1]!.content,
  "style.css": SETUP.files[2]!.content.replace("/* put the dishes side by side */", "display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));\n  gap: 12px;"),
  "app.js": `${SETUP.files[3]!.content}document.querySelector("#add").addEventListener("click", () => {\n  count.textContent = Number(count.textContent) + 1;\n});\n`,
};

export const CHECKS: readonly WebCheck[] = [
  {
    title: { en: "The button adds one plate at a time", hg: "Button har baar ek plate badhata hai" },
    steps: [
      { do: "click", on: { role: "button", name: "Add a plate" } },
      { do: "click", on: { role: "button", name: "Add a plate" } },
      { expect: "text", on: { css: "#count" }, is: "2" },
    ],
  },
  { title: { en: "The dishes stand in one row on a laptop", hg: "Laptop par saari dishes ek row me hain" }, steps: [{ expect: "arranged", on: { css: ".dishes li" }, as: "row" }] },
  { title: { en: "The button shows that the pointer is on it", hg: "Pointer aane par button badalta hai" }, steps: [{ do: "hover", on: { css: "button" } }, { expect: "style", on: { css: "button" }, prop: "cursor", is: "pointer" }] },
];

export const WEB_PROBLEM: Problem = {
  slug: "mess-plate-counter",
  title: "Mess plate counter",
  difficulty: "easy",
  tags: ["dom events", "grid"],
  question: {
    id: "w1",
    kind: "code",
    stem: "The hostel mess counts plates by hand. Give its page a button that does it.\n\n**Your task:** add a button **Add a plate** that raises `#count` by one at each press, and put the dishes side by side.\n\n- The count starts at `0`.\n- On a phone the dishes may go one below the other.",
    maxScore: 1,
    translations: {},
    images: [],
    passage: null,
    language: "web",
    languages: ["web"],
    starter: null,
    starters: { web: JSON.stringify(SETUP) },
    function: null,
    inputFormat: null,
    outputFormat: null,
    constraints: "Only `base.css` is fixed: change the other files as you like.",
    aiAssist: false,
    samples: CHECKS.map((c) => ({ input: JSON.stringify(c), output: "", explanation: null })),
  } as unknown as Problem["question"],
  editorial: null,
  editorialLocked: true,
  acceptance: 0.61,
  solvedBy: 42,
  status: null,
  contest: null,
  textLanguage: "en",
  hints: ["Which event tells you that a button was pressed?", "`textContent` is text: make it a number before you add."],
  hintCount: 2,
};
