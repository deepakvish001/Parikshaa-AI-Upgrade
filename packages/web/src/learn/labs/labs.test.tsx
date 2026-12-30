import { act, configure, fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { LabPage, LabStep, LabVerdict } from "@parikshaa/core/browser";
import { fakeApi, renderLearn, SESSION, type FakeApi } from "../fake-api.tsx";
import { leaveDevice } from "../ide-desk.ts";
import { typedNumber } from "./Activities.tsx";
import { SAVE_MS } from "./lab-cells.ts";

// The first page of a file loads its chunk, slowly on a busy machine.
configure({ asyncUtilTimeout: 5_000 });

/**
 * A lab against a fake of the practice site's API: its activities, checks, hints and our answer, the cells kept with the
 * account, another page's save, signed out. The whole way on the real judge is packages/e2e/tests/learn-labs.spec.ts.
 */
vi.mock("../../components/CodeEditor.tsx", () => ({
  CodeEditor: ({ value, label, onChange }: { value: string; label: string; onChange: (v: string) => void }) => <textarea data-testid="editor" aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} />,
}));

const PAGE: LabPage = {
  slug: "city-sales", title: "City sales", summary: "Six rows of sales.", textLanguage: "en", subject: "pandas", level: "L1", minutes: 20, activities: 3, done: null, version: 2,
  learn: ["Keep rows"],
  data: [{ file: "sales.csv", rows: 1200, bytes: 30_000, columns: [{ name: "city", what: "Name of the city" }], note: "Made for this lab." }],
  parts: [
    { id: "p1", title: "Find", line: "Look first.", cells: [{ id: "read", source: "df = 1", first: true }, { activity: "big" }] },
    { id: "p2", title: "Say", line: "Then tell.", cells: [{ activity: "top" }] },
  ],
  list: [
    { id: "big", part: "p1", kind: "variable", title: "The big ones", ask: "Keep them. Name it `big`.", name: "big", starter: "", options: [], hints: 3 },
    { id: "top", part: "p2", kind: "number", title: "The top", ask: "How much?", name: null, starter: "", options: [], hints: 3 },
    { id: "best", part: "p2", kind: "choice", title: "The best", ask: "Which?", name: null, starter: "", options: ["Pune", "Agra", "Kochi"], hints: 3 },
  ],
  work: null,
};
const step = (id: string, more: Partial<LabStep> = {}): LabStep => ({ id, tries: 1, right: false, helped: false, hints: [], explain: null, answer: null, ...more });
const right = (id: string, more: Partial<LabStep> = {}): LabVerdict => ({ right: true, say: null, error: null, tables: null, finished: false, step: step(id, { right: true, explain: "Because `it` is.", answer: { source: "big = 1", number: null, choice: null }, ...more }) });
const wrong = (id: string, more: Partial<LabVerdict> = {}): LabVerdict => ({ right: false, say: { en: "`big` has 0 rows.", hg: "`big` me 0 rows hain." }, error: null, tables: { shown: false, other: null }, finished: false, step: step(id), ...more });

let api: FakeApi;
let page: LabPage;
const L = "/practice/demo/labs/city-sales";
const sent = (method: string, end: string) => api.calls.filter((c) => c.method === method && c.path.endsWith(end));
const checks = (id: string, answer: () => { status?: number; body: unknown }) => (api.routes[`POST ${L}/activities/${id}/check`] = answer as never);
const open = async () => {
  window.history.replaceState(null, "", "/practice/demo/labs/city-sales");
  const drawn = renderLearn();
  await screen.findByRole("heading", { level: 1, name: page.title });
  return drawn;
};
const item = (title: string) => screen.getByRole("button", { name: new RegExp(title) }).closest("li")!;
const editorOf = async (n: number) => within(screen.getByRole("region", { name: `Cell ${n}` })).findByTestId("editor");
const write = async (n: number, text: string) => fireEvent.change(await editorOf(n), { target: { value: text } });
const press = (within_: HTMLElement, name: string | RegExp) => userEvent.click(within(within_).getByRole("button", { name }));

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  Element.prototype.scrollIntoView = vi.fn();
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  api = fakeApi();
  page = PAGE;
  api.routes["GET /practice/demo/labs"] = () => ({ body: { labs: [{ ...PAGE, done: 1 }] } });
  api.routes[`GET ${L}`] = () => ({ body: page });
  api.routes[`PUT ${L}/cells`] = () => ({ body: { saves: 1 } });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("the list", () => {
  it("shows each lab with how far I am, before the free notebooks", async () => {
    window.history.replaceState(null, "", "/practice/demo/labs");
    renderLearn();
    const link = await screen.findByRole("link", { name: "Go on City sales" });
    expect(link).toHaveAttribute("href", expect.stringContaining("/labs/city-sales"));
    expect(screen.getByText("1 of 3 activities done")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /the free notebook/ })).toBeInTheDocument();
  });
});

describe("a check", () => {
  it("sends the notebook, says what is not right, then counts it, says why, and goes on to the next", async () => {
    checks("big", () => ({ body: wrong("big") }));
    await open();
    await press(item("The big ones"), "Check");
    expect(within(item("The big ones")).getByText("Write your code in this activity's cell first.")).toBeInTheDocument();
    expect(sent("POST", "/check")).toHaveLength(0);
    await write(2, "big = df");
    await press(item("The big ones"), "Check");
    expect(await within(item("The big ones")).findByText(/has 0 rows\./)).toBeInTheDocument();
    expect(sent("POST", "/check")[0]!.body).toEqual({ cells: [{ id: "read", source: "df = 1" }, { id: "big", source: "big = df" }, { id: "top", source: "" }] });
    checks("big", () => ({ body: right("big", { tries: 2 }) }));
    await press(item("The big ones"), "Check");
    expect(await within(item("The big ones")).findByText("Right, in 2 tries.")).toBeInTheDocument();
    expect(within(item("The big ones")).getByText(/Because/)).toBeInTheDocument();
    // Our own answer is offered only to one who asked for it.
    expect(within(item("The big ones")).queryByText("Our answer")).toBeNull();
    expect(screen.getByText("1 of 3")).toBeInTheDocument();
    await press(item("The big ones"), "Next");
    expect(within(item("The top")).getByLabelText("Your answer")).toBeInTheDocument();
  });

  it("says where a cell stopped, and that a second table was not right", async () => {
    checks("big", () => ({ body: wrong("big", { error: { cell: "read", line: 3, name: "KeyError", text: "'<b>city</b>'" } }) }));
    await open();
    await write(2, "x");
    await press(item("The big ones"), "Check");
    expect(await within(item("The big ones")).findByText(/Cell 1, line 3/)).toHaveTextContent("Cell 1, line 3: KeyError: '<b>city</b>'");
    checks("big", () => ({ body: wrong("big", { say: { en: "Not on a second one.", hg: "" }, tables: { shown: true, other: false } }) }));
    await press(item("The big ones"), "Check");
    expect(await within(item("The big ones")).findByText("A second, hidden table")).toBeInTheDocument();
  });

  it("keeps the learner's answer when the judge has no room or they are too fast", async () => {
    checks("big", () => ({ status: 503, body: { error: "judge_busy", message: "x" } }));
    await open();
    await write(2, "big = 1");
    await press(item("The big ones"), "Check");
    expect(await within(item("The big ones")).findByText(/The judge has no room just now/)).toBeInTheDocument();
    checks("big", () => ({ status: 429, body: { error: "too_many_requests", message: "x" } }));
    await press(item("The big ones"), "Check");
    expect(await within(item("The big ones")).findByText(/Too many checks at once/)).toBeInTheDocument();
    expect(await editorOf(2)).toHaveValue("big = 1");
  });

  it("of a number takes it as people write it, and of a choice marks what was tried", async () => {
    expect([typedNumber("₹ 3,870"), typedNumber("-1.5"), typedNumber("12e"), typedNumber(" ")]).toEqual([3870, -1.5, null, null]);
    checks("top", () => ({ body: right("top") }));
    checks("best", () => ({ body: wrong("best", { say: { en: "Look again.", hg: "" }, tables: null }) }));
    await open();
    await press(item("The top"), /The top/);
    await userEvent.type(within(item("The top")).getByLabelText("Your answer"), "many{Enter}");
    expect(within(item("The top")).getByRole("alert")).toHaveTextContent("Write a number.");
    await userEvent.clear(within(item("The top")).getByLabelText("Your answer"));
    await userEvent.type(within(item("The top")).getByLabelText("Your answer"), "3,870{Enter}");
    expect(await within(item("The top")).findByText("Right, first try.")).toBeInTheDocument();
    expect(sent("POST", "/top/check").map((c) => c.body)).toEqual([{ number: 3870 }]);
    await press(item("The best"), /The best/);
    await press(item("The best"), /Agra/);
    expect(await within(item("The best")).findByText("Look again.")).toBeInTheDocument();
    await press(item("The best"), /Agra/);
    expect(sent("POST", "/best/check").map((c) => c.body)).toEqual([{ choice: 1 }]);
    expect(within(item("The best")).getByRole("button", { name: /Agra.*Not this one/ })).toHaveAttribute("aria-disabled", "true");
  });
});

it("opens the hints in turn, then our answer, which goes into the cell", async () => {
  api.routes[`POST ${L}/activities/big/hint`] = () => ({ body: step("big", { tries: 0, hints: ["One.", "Two.", "Three."].slice(0, sent("POST", "/hint").length) }) });
  api.routes[`POST ${L}/activities/big/answer`] = () => ({ body: step("big", { tries: 0, helped: true, hints: ["One.", "Two.", "Three."], explain: "So it is.", answer: { source: "big = df[df > 1]", number: null, choice: null } }) });
  const { container } = await open();
  for (const [i, name] of ["Hint", "Hint 2 of 3", "Hint 3 of 3"].entries()) {
    await press(item("The big ones"), name);
    await waitFor(() => expect(within(within(item("The big ones")).getByRole("list", { name: "Hints" })).getAllByRole("listitem")).toHaveLength(i + 1));
  }
  expect(sent("POST", "/hint").map((c) => c.body)).toEqual([{ hint: 1 }, { hint: 2 }, { hint: 3 }]);
  await press(item("The big ones"), "Show the answer");
  await userEvent.click(await screen.findByRole("button", { name: "Put it in the cell" }));
  expect(await editorOf(2)).toHaveValue("big = df[df > 1]");
  const found = await axe.run(container, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }, rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } } });
  expect(found.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(" ")}`)).toEqual([]);
});

describe("the learner's cells", () => {
  const saved = () => sent("PUT", "/cells");
  it("go to the account a moment after the last change, and are there on coming back", async () => {
    const { unmount } = await open();
    await write(2, "big = 7");
    expect(screen.getByText("Kept on this device")).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText("Saved to your account")).toBeInTheDocument(), { timeout: SAVE_MS + 2000 });
    expect(saved()[0]!.body).toEqual({ cells: [{ id: "read", source: "df = 1" }, { id: "big", source: "big = 7" }, { id: "top", source: "" }], saves: 0 });
    expect(Object.keys(localStorage).filter((k) => k.includes("notebook"))).toEqual([]);
    // To the list and back, on the copy this page kept: the next save follows the last.
    await userEvent.click(screen.getByRole("link", { name: "Back to Labs" }));
    page = { ...PAGE, work: { cells: [{ id: "big", source: "big = 7" }], saves: 1, steps: [], finishedAt: null } };
    await userEvent.click(await screen.findByRole("link", { name: "Go on City sales" }));
    await waitFor(async () => expect(await editorOf(2)).toHaveValue("big = 7"));
    await write(2, "big = 8");
    await waitFor(() => expect(saved()).toHaveLength(2), { timeout: SAVE_MS + 2000 });
    expect(saved()[1]!.body).toMatchObject({ saves: 1 });
    unmount();
  });

  it("are the learner's to choose when another page has saved", async () => {
    page = { ...PAGE, work: { cells: [{ id: "big", source: "big = 1" }], saves: 3, steps: [step("top", { right: true })], finishedAt: null } };
    await open();
    expect(screen.getByText("1 of 3")).toBeInTheDocument();
    api.routes[`PUT ${L}/cells`] = () => {
      page = { ...page, work: { ...page.work!, cells: [{ id: "big", source: "theirs" }], saves: 5 } };
      return { status: 409, body: { error: "changed_elsewhere", message: "x" } };
    };
    await write(2, "mine");
    expect(await screen.findByText(/changed on another page/, {}, { timeout: SAVE_MS + 2000 })).toBeInTheDocument();
    await waitFor(() => expect(api.calls.filter((c) => c.method === "GET" && c.path.endsWith("/labs/city-sales")).length).toBeGreaterThan(1));
    api.routes[`PUT ${L}/cells`] = () => ({ body: { saves: 6 } });
    await act(async () => undefined);
    await userEvent.click(screen.getByRole("button", { name: "This one" }));
    await waitFor(() => expect(saved().at(-1)!.body).toMatchObject({ saves: 5, cells: [{}, { id: "big", source: "mine" }, {}] }));
  });

  it("stay on this device signed out, go with who signs in, and leave with who signs out", async () => {
    localStorage.removeItem(SESSION);
    const { unmount } = await open();
    expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", expect.stringContaining("signin?next=labs"));
    expect(screen.queryByRole("button", { name: "Check" })).toBeNull();
    await write(2, "big = 5");
    await new Promise((r) => setTimeout(r, SAVE_MS + 100));
    expect(saved()).toHaveLength(0);
    unmount();
    localStorage.setItem(SESSION, "learner-token");
    const again = await open();
    expect(await editorOf(2)).toHaveValue("big = 5");
    await waitFor(() => expect(saved()).toHaveLength(1));
    again.unmount();
    localStorage.setItem("parikshaa.learn.notebook.demo.l1.lab.city-sales", "{}");
    leaveDevice("demo", "l1");
    expect(Object.keys(localStorage).filter((k) => k.includes("notebook"))).toEqual([]);
  });
});

it("shows the result once every activity is right, and what to do again", async () => {
  page = { ...PAGE, work: { cells: [], saves: 1, steps: [step("big", { right: true, tries: 4 }), step("top", { right: true, helped: true })], finishedAt: null } };
  checks("best", () => ({ body: { ...right("best", { answer: { source: null, number: null, choice: 0 } }), finished: true } }));
  await open();
  await press(item("The best"), /Pune/);
  await userEvent.click(await screen.findByRole("button", { name: "See your result" }));
  expect(screen.getByText("Finished")).toBeInTheDocument();
  expect(screen.getByText("1 of 3")).toBeInTheDocument();
  const again = screen.getByRole("heading", { name: "Do these again in a week" }).nextElementSibling as HTMLElement;
  expect(within(again).getAllByRole("button").map((b) => b.textContent)).toEqual(["1. The big ones", "2. The top"]);
  await userEvent.click(screen.getByRole("button", { name: "Back to the notebook" }));
  expect(await editorOf(1)).toHaveValue("df = 1");
});

it("says so when there is no such lab, and shows Hinglish where it is read", async () => {
  api.routes[`GET ${L}`] = () => ({ status: 404, body: { error: "not_found", message: "x" } });
  window.history.replaceState(null, "", "/practice/demo/labs/city-sales");
  const { unmount } = renderLearn();
  expect(await screen.findByRole("heading", { name: "There is no such lab" })).toBeInTheDocument();
  unmount();
  page = { ...PAGE, title: "Shehar ki bikri", textLanguage: "hi-Latn" };
  api.routes[`GET ${L}`] = () => ({ body: page });
  checks("big", () => ({ body: wrong("big") }));
  await open();
  await write(2, "big = 0");
  await press(item("The big ones"), "Check");
  expect(await within(item("The big ones")).findByText(/me 0 rows hain/)).toBeInTheDocument();
});
