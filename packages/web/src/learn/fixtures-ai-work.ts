import type { AiDrillView, AiLabView, AiReport, AiWorkHome } from "@parikshaa/core/ai-work";
import type { Handler } from "./fake-api.tsx";

/** Work with AI's answers in the tests' fake API (`"GET /practice/demo/ai-work…"`), as the API gives them to someone who has just begun. */

const CODE = "function firstIndex(a, target) {\n  let lo = 0;\n  while (lo < hi) {\n    lo++;\n  }\n}";
export const AI_DRILL: AiDrillView = {
  id: "first-index", ask: "Return the first position of target in a sorted list.", code: CODE, done: false, step: "find", testCount: 8, misses: 0, fine: null, hint: null, line: null, proof: null, learnt: null,
  args: [{ name: "a", value: "[1, 2]", note: "A sorted list" }, { name: "target", value: "2", note: "A number" }],
};
const card = (id: string, done = false) => ({ id, ask: `Ask of ${id}.`, code: CODE, done });
export const AI_HOME: AiWorkHome = {
  drills: { today: [card("first-index"), card("seat-map"), card("best-week")], done: 0, of: 6 },
  units: [
    { title: "Ask well", lessons: [{ id: "one-thing", title: "Ask for one change at a time", minutes: 3, done: true }, { id: "plan-first", title: "Ask for the plan before the code", minutes: 4, done: false }] },
    { title: "Prove it", lessons: [{ id: "red-then-green", title: "See the test fail first", minutes: 4, done: false }] },
  ],
  labs: [{ id: "canteen", title: "Canteen Queue", line: "Students order food on their phone.", stack: "JavaScript", tickets: [{ id: "T-101", title: "The bill is too high", fixed: false }], state: "new" }],
  read: { title: "Library fines", lines: 27, questions: 4, done: false },
  mine: { alone: { problems: 41, stageTests: 2, quiz: 128 }, withAi: { labs: 0, drills: 0, lessons: 1 } },
};
export const AI_LAB: AiLabView = {
  id: "canteen", title: "Canteen Queue", line: "Students order food on their phone.", stack: "JavaScript", state: "new", reach: "plan", stale: false, seconds: 0, startedAt: "2026-12-28T06:00:00.000Z", questions: [], messages: [], result: null,
  tickets: [{ id: "T-101", title: "The bill is too high", from: "Canteen manager", now: "It says ₹49.", want: "₹48.30.", cause: "Each line is rounded.", file: "bill.js", request: "In bill.js, T-101: round once. It must cost ₹48.30." }],
  plan: { checks: { "T-101": "The bill is right" }, not: "", risk: "" },
  files: [{ name: "bill.js", source: "const a = 1;\n", changed: false }, { name: "Button.jsx", source: "// a button\n", changed: false }],
  results: [{ ticket: "T-101", title: "costs ₹48.30", ok: null, said: null }],
};
export const AI_REPORT: AiReport = { days: 30, rows: (["named", "check", "caught", "ran", "drills"] as const).map((id) => ({ id, done: 0, of: 0, example: null })) };

export const AI_WORK_ROUTES: Record<string, Handler> = {
  "GET /practice/demo/ai-work": () => ({ body: AI_HOME }),
  "GET /practice/demo/ai-work/drills/first-index": () => ({ body: AI_DRILL }),
  "GET /practice/demo/ai-work/labs/canteen": () => ({ body: AI_LAB }),
  "GET /practice/demo/ai-work/report": () => ({ body: AI_REPORT }),
};
