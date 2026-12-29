import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "../fake-api.tsx";
import { WEB_PROBLEM } from "./fixture.ts";
import { inFolders, nameProblem } from "./FileList.tsx";
import { seenOf } from "./judged-run.ts";
import { argsOf, askOf, docsText, firstAsk, headersOf } from "./Requests.tsx";

/** A problem with a server side in Code Studio, against a fake of the site's API (its shape: docs/content/SERVER-PROBLEM.md): Run on the judge, its requests, the learner's own, the queue. */
const check = (en: string) => ({ title: { en, hg: en }, steps: [{ do: "request", method: "GET", path: "/seats" }, { expect: "status", is: 200 }] });
const SETUP = { runs: "server", start: "node server.js", packages: ["express"], entry: "server.js", allowNew: true, files: [{ path: "server.js", content: "// your program\n" }] };
const problem = (setup: object) => ({
  ...WEB_PROBLEM,
  question: { ...WEB_PROBLEM.question, starters: { web: JSON.stringify(setup) }, samples: [check("Lists the seats"), check("Refuses a seat there is not")].map((c) => ({ input: JSON.stringify(c), output: "", explanation: null })) },
});
const PATH = "/practice/demo/problems/mess-plate-counter";
const exchange = (path: string, status: number, body: unknown) => ({ step: 0, request: { method: "GET", path, headers: [["host", "localhost"]] }, answer: { status, headers: [["content-type", "application/json"]], body: JSON.stringify(body) } });
const result = (status: string, stdout: object) => ({ input: "{}", expectedOutput: null, status, stdout: JSON.stringify(stdout), result: null, stderr: "", timeMs: 700, memoryKb: null, checkerMessage: null });

let api: FakeApi;
const sent: Record<string, unknown>[] = [];
let answer: () => { status?: number; body: unknown } | Promise<{ status?: number; body: unknown }>;
beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "pl_good");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  window.history.replaceState(null, "", `/practice/${SITE}/problems/mess-plate-counter`);
  sent.length = 0;
  answer = () => ({
    body: {
      compiled: true,
      results: [
        result("passed", { seen: [exchange("/seats", 200, [{ n: 1 }])], log: "up\n" }),
        result("wrong_answer", { message: { en: "GET /seats/9, the status: expected 404, got 200.", hg: "404 chahiye tha." }, step: 1, seen: [exchange("/seats/9", 200, null)], log: "" }),
      ],
    },
  });
  api = fakeApi();
  api.routes[`GET ${PATH}`] = () => ({ body: problem(SETUP) });
  api.routes[`GET ${PATH}/submissions`] = () => ({ body: { submissions: [] } });
  api.routes[`GET ${PATH}/draft`] = () => ({ body: { source: null, updatedAt: null } });
  api.routes[`PUT ${PATH}/draft`] = () => ({ body: { updatedAt: new Date().toISOString() } });
  api.routes["GET /practice/demo/problems/mess-plate-counter/queue"] = () => ({ body: { ahead: 4 } });
  api.routes[`POST ${PATH}/run`] = () => {
    sent.push(api.calls.at(-1)!.body as Record<string, unknown>);
    return answer();
  };
});
const open = async () => {
  const view = renderLearn();
  await screen.findByRole("button", { name: "Run" }, { timeout: 15_000 });
  await screen.findByRole("textbox", { name: "Path" }, { timeout: 15_000 });
  return view;
};
const press = async (name: string) => {
  await waitFor(() => expect((screen.getByRole("button", { name }) as HTMLButtonElement).disabled).toBe(false));
  await userEvent.click(screen.getByRole("button", { name }));
};

async function violations(container: Element): Promise<string[]> {
  const found = await axe.run(container, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }, rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"], iframes: false });
  return found.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

describe("a problem with a server side in Code Studio", () => {
  it("runs on the judge, says how many are before it, and shows each check's requests with the answers", async () => {
    let go: () => void = () => undefined;
    const now = answer;
    answer = () => new Promise((resolve) => (go = () => resolve(now() as { body: unknown })));
    const { container } = await open();
    // No page, so no preview, no console and no compiler's panel.
    expect(screen.queryByTitle("Preview of your page")).toBeNull();
    expect(screen.queryByRole("tab", { name: /Console|Problems/ })).toBeNull();
    await press("Run");
    expect(await screen.findByText(/4 before yours in the queue/)).toBeTruthy();
    await waitFor(() => expect(sent).toHaveLength(1));
    go();
    expect(await screen.findByText("1 of 2 checks pass here")).toBeTruthy();
    expect(sent[0]).toMatchObject({ language: "web" });
    expect(sent[0]).not.toHaveProperty("input");
    expect(screen.getAllByText("GET /seats/9, the status: expected 404, got 200.")).toHaveLength(2);
    await userEvent.click(screen.getByRole("tab", { name: "Requests" }));
    const seen = (await screen.findByRole("heading", { name: "Lists the seats" })).closest("section")!;
    expect(within(seen).getByText("/seats")).toBeTruthy();
    expect(within(seen).getByText("200")).toBeTruthy();
    expect(seen.textContent).toContain('"n": 1');
    expect(seen.textContent).toContain("up");
    // The one that failed says why and has its request open; the one that passed is folded.
    const bad = screen.getByRole("heading", { name: "Refuses a seat there is not" }).closest("section")!;
    expect(bad.textContent).toContain("expected 404, got 200");
    expect([...bad.querySelectorAll("details")].map((d) => d.open)).toEqual([true, false]);
    expect([...seen.querySelectorAll("details")].map((d) => d.open)).toEqual([false, false]);
    expect(await violations(container)).toEqual([]);
  });

  it("sends the learner's own requests, one after another in one start of the server", async () => {
    const { container } = await open();
    answer = () => ({ body: { compiled: true, results: [result("ran", { seen: [exchange("/seats", 201, { ok: true })], log: "" })] } });
    const path = screen.getByRole("textbox", { name: "Path" });
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Method" }), "POST");
    await userEvent.clear(path);
    await userEvent.type(path, "seats");
    await userEvent.click(screen.getByText("Headers and body"));
    await userEvent.click(screen.getByRole("textbox", { name: "Headers, one a line" }));
    await userEvent.paste("X-Who: Asha\nnonsense");
    await userEvent.click(screen.getByRole("textbox", { name: "Body" }));
    await userEvent.paste('{"n":1}');
    await userEvent.click(screen.getByRole("button", { name: "Send another before it" }));
    await userEvent.click(screen.getByRole("button", { name: "Send another before it" }));
    await userEvent.click(screen.getAllByRole("button", { name: "Leave out POST /seats" })[0]!);
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Method" }), "GET");
    expect(await violations(container)).toEqual([]);
    await press("Send");
    expect(await screen.findByRole("heading", { name: "Your requests" })).toBeTruthy();
    expect(JSON.parse(String(sent[0]!["input"]))).toEqual({
      cookies: true,
      steps: [
        { do: "request", method: "POST", path: "/seats", headers: { "Content-Type": "application/json", "X-Who": "Asha" }, body: '{"n":1}' },
        { do: "request", method: "GET", path: "/seats", headers: { "X-Who": "Asha" } },
      ],
    });
  });

  it("runs a program with the learner's own arguments and input", async () => {
    api.routes[`GET ${PATH}`] = () => ({ body: problem({ ...SETUP, runs: "program", start: "node server.js" }) });
    renderLearn();
    const args = await screen.findByRole("textbox", { name: "Arguments" }, { timeout: 15_000 });
    answer = () => ({ body: { compiled: true, results: [result("ran", { seen: [{ step: 0, run: { args: ["add", "chai latte"], stdin: "in" }, ran: { stdout: "3 cups\n", stderr: "careful\n", exit: 2 } }], log: "" })] } });
    await userEvent.type(args, 'add "chai latte"');
    await userEvent.click(screen.getAllByText("Input")[0]!);
    await userEvent.type(screen.getByRole("textbox", { name: "Input" }), "in");
    await press("Start");
    const own = (await screen.findByRole("heading", { name: "Your run" })).closest("section")!;
    expect(JSON.parse(String(sent[0]!["input"]))).toEqual({ steps: [{ do: "run", args: ["add", "chai latte"], stdin: "in" }] });
    expect(own.textContent).toContain('add "chai latte"');
    expect(own.querySelector("summary code")!.textContent).toBe('node server.js add "chai latte"');
    expect(own.querySelector("details")!.open).toBe(true);
    for (const text of ["exit 2", "3 cups", "careful"]) expect(own.textContent).toContain(text);
  });

  it("shows the database as it stood when a check ended", async () => {
    const { container } = await open();
    const db = { orders: { count: 301, docs: [{ _id: { $oid: "66f0a1b2c3d4e5f600000101" }, at: { $date: "2026-12-28T10:00:00Z" }, note: '{"$oid":"x"}' }] }, slips: { count: 0, docs: [] } };
    answer = () => ({ body: { compiled: true, results: [result("passed", { seen: [], log: "", db }), result("passed", { seen: [], log: "" })] } });
    await press("Run");
    await userEvent.click(screen.getByRole("tab", { name: "Requests" }));
    const first = (await screen.findByRole("heading", { name: "Lists the seats" })).closest("section")!;
    const view = within(first).getByText("The database afterwards").closest("details")!;
    expect(view.textContent).toContain("orders 301 in all, the first 1 here");
    expect(view.textContent).toContain('ObjectId("66f0a1b2c3d4e5f600000101")');
    expect(view.textContent).toContain('ISODate("2026-12-28T10:00:00Z")');
    expect(view.textContent).toContain("slips 0 in all");
    expect(view.textContent).toContain("No documents.");
    // A check that says nothing of a database has none to show.
    expect(within(screen.getByRole("heading", { name: "Refuses a seat there is not" }).closest("section")!).queryByText("The database afterwards")).toBeNull();
    expect(await violations(container)).toEqual([]);
    // A learner's own text that looks like an id stays text.
    expect(docsText([{ a: '{"$oid":"66f0a1b2c3d4e5f600000101"}' }])).not.toContain("ObjectId");
  });

  it("puts a folder over its files, and says it in each one's name", async () => {
    const files = ["server.js", "data/orders.js", "data/orders.json", "routes/orders.js"].map((path) => ({ path, content: "" }));
    api.routes[`GET ${PATH}`] = () => ({ body: problem({ ...SETUP, files }) });
    await open();
    await userEvent.click(screen.getByRole("tab", { name: "Files" }));
    const list = screen.getByRole("navigation", { name: "Files" });
    expect([...list.querySelectorAll("li")].map((li) => li.className.split(" ")[0] === "sto-folder" ? li.textContent : "-")).toEqual(["-", "data/", "-", "-", "routes/", "-"]);
    for (const name of [/^data\/orders\.js$/, /^data\/orders\.json$/, /^routes\/orders\.js$/]) expect(within(list).getByRole("button", { name })).toBeTruthy();
  });

  it("adds, renames and deletes a file in a new folder, by keyboard alone, and says why a name will not do", async () => {
    window.confirm = () => true;
    const files = ["app/layout.tsx", "app/page.tsx", "lib/notes.ts"].map((path) => ({ path, content: "" }));
    api.routes[`GET ${PATH}`] = () => ({ body: problem({ runs: "next", entry: "app/page.tsx", allowNew: true, files }) });
    const { container } = renderLearn();
    const tab = await screen.findByRole("tab", { name: "Files" }, { timeout: 15_000 });
    await userEvent.click(tab);
    const add = screen.getByRole("button", { name: "New file" });
    // Drawn anew each time its tab comes to the front.
    let list = within(screen.getByRole("navigation", { name: "Files" }));
    const names = () => list.getAllByRole("button").map((b) => b.dataset["path"]).filter((p) => p !== undefined);
    add.focus();
    await userEvent.keyboard("{Enter}");
    const field = () => list.getByRole("textbox") as HTMLInputElement;
    expect(document.activeElement).toBe(field());
    expect(list.getByText("With a folder before it, the folder is made too.")).toBeTruthy();
    for (const [name, why] of [["Route.ts{Enter}", /It goes in app\/, components\//], ["app/page.tsx{Enter}", /already a file/]] as const) {
      await userEvent.clear(field());
      await userEvent.keyboard(name);
      expect(list.getByRole("alert").textContent).toMatch(why);
      expect(document.activeElement).toBe(field());
    }
    expect(await violations(container)).toEqual([]);
    await userEvent.clear(field());
    await userEvent.keyboard("/app/api/notes/[[id]/route.ts{Enter}");
    // Open, with the focus on its tab; in the list, beside app/, not after lib/.
    const own = screen.getByRole("tab", { name: "app/api/notes/[id]/route.ts" });
    expect(own.getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(own);
    await userEvent.click(tab);
    list = within(screen.getByRole("navigation", { name: "Files" }));
    expect(names()).toEqual(["app/layout.tsx", "app/page.tsx", "app/api/notes/[id]/route.ts", "lib/notes.ts"]);
    list.getByRole("button", { name: "app/api/notes/[id]/route.ts" }).focus();
    await userEvent.tab();
    expect(document.activeElement!.getAttribute("aria-label")).toBe("Rename app/api/notes/[id]/route.ts");
    await userEvent.keyboard("{Enter}");
    await userEvent.clear(field());
    await userEvent.keyboard("app/api/route.ts{Enter}");
    expect(names()).toContain("app/api/route.ts");
    // The page the problem opens on has neither.
    expect(list.queryByRole("button", { name: /(Rename|Delete) app\/page\.tsx/ })).toBeNull();
    list.getByRole("button", { name: "Delete app/api/route.ts" }).focus();
    await userEvent.keyboard("{Enter}");
    expect(names()).toEqual(["app/layout.tsx", "app/page.tsx", "lib/notes.ts"]);
  });

  it("puts files by their folders, and knows each kind of project's names", () => {
    expect(inFolders(["server.js", "lib/a.js", "public/x.css", "lib/b.js", "lib/deep/c.js", "new.js"])).toEqual(["server.js", "new.js", "lib/a.js", "lib/b.js", "lib/deep/c.js", "public/x.css"]);
    expect(nameProblem("routes/v1/orders.js", {}, undefined, "server")).toBeNull();
    expect(nameProblem("app/(shop)/[id]/page.tsx", {}, undefined, "next")).toBeNull();
    for (const [name, runs] of [["app/page.tsx", "server"], ["pages/index.js", "next"], ["package.json", "next"], ["Dockerfile", undefined]] as const) expect(nameProblem(name, {}, undefined, runs), name).not.toBeNull();
  });

  it("has no Run for a Next.js site, and says so where Run's results would be", async () => {
    const files = [{ path: "app/page.tsx", content: "export default function Page() { return null; }\n" }, { path: "app/layout.tsx", content: "export default function Layout({ children }: { children: React.ReactNode }) { return children; }\n" }];
    api.routes[`GET ${PATH}`] = () => ({ body: problem({ runs: "next", entry: "app/page.tsx", allowNew: false, files }) });
    renderLearn();
    expect(await screen.findByText(/Submit builds your site on our server/, {}, { timeout: 15_000 })).toBeTruthy();
    await userEvent.click(screen.getByRole("tab", { name: "Checks" }));
    expect(screen.getByText(/There is no Run for a Next.js site/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Run" })).toBeNull();
    expect(screen.getByRole("button", { name: "Submit" })).toBeTruthy();
    expect(screen.queryByTitle("Preview of your page")).toBeNull();
  });

  it("opens the log where the server broke, and calls no refusal bad", async () => {
    await open();
    const steps = [{ ...exchange("/a", 400, {}), step: 0 }, { ...exchange("/b", 500, {}), step: 2 }, { ...exchange("/c", 200, {}), step: 4 }];
    answer = () => ({ body: { compiled: true, results: [result("passed", { seen: steps.slice(0, 1), log: "x" }), result("wrong_answer", { message: { en: "No.", hg: "Nahi." }, step: 3, seen: steps, log: "TypeError: at server.js:9" })] } });
    await press("Run");
    await userEvent.click(screen.getByRole("tab", { name: "Requests" }));
    const bad = (await screen.findByRole("heading", { name: "Refuses a seat there is not" })).closest("section")!;
    // The request before the step that failed, and the log.
    expect([...bad.querySelectorAll("details")].map((d) => d.open)).toEqual([false, true, false, true]);
    const passed = screen.getByRole("heading", { name: "Lists the seats" }).closest("section")!;
    expect(within(passed).getByText("400").className).toBe("");
    expect(within(bad).getByText("500").className).toBe("sto-code-no");
  });

  it("says so when runs come too fast, and when the judge is away", async () => {
    await open();
    answer = () => ({ status: 429, body: { error: "rate_limited" } });
    await press("Run");
    expect(await screen.findByText(/Too many runs in a short while/)).toBeTruthy();
    answer = () => ({ status: 503, body: { error: "runner_unavailable" } });
    await press("Run");
    expect(await screen.findByText(/run it again in a while/)).toBeTruthy();
  });

  it("takes no unreadable word of the judge for a pass, and reads what a learner writes", () => {
    for (const status of ["ran", "wrong_answer", "runtime_error"]) expect(seenOf(status, "not json").result.state, status).toBe("failed");
    expect(seenOf("ran", '{"seen":[],"log":""}').result.state).toBe("passed");
    expect(headersOf("A: b:c\n: x\nnone")).toEqual({ A: "b:c" });
    const post = { do: "request", method: "POST", path: "/a", json: { n: 1 } };
    expect(firstAsk([{ steps: [{ do: "request", path: "/a/{{id}}" }, { expect: "status" }, post] }])).toEqual({ method: "POST", path: "/a", body: '{\n  "n": 1\n}' });
    expect(firstAsk([{ steps: [{ ...post, form: {} }] }])).toEqual({ method: "GET", path: "/", body: "" });
    expect(argsOf(`a "b c" '' --x=1`)).toEqual(["a", "b c", "", "--x=1"]);
    expect(askOf("GET", " x ", "", "{}")).toEqual({ do: "request", method: "GET", path: "/x" });
    expect(askOf("PUT", "/x", "content-type: text/plain", "{}")).toEqual({ do: "request", method: "PUT", path: "/x", headers: { "content-type": "text/plain" }, body: "{}" });
  });
});
