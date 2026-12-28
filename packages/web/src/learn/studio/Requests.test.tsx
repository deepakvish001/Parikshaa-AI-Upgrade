import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "../fake-api.tsx";
import { WEB_PROBLEM } from "./fixture.ts";
import { seenOf } from "./node-run.ts";
import { headersOf } from "./Requests.tsx";

/** A Node problem in Code Studio, against a fake of the site's API: Run on the judge, its requests, one of the learner's own, the queue. */
const check = (en: string) => ({ title: { en, hg: en }, steps: [{ do: "request", method: "GET", path: "/seats" }, { expect: "status", is: 200 }] });
const SETUP = { runtime: "node", entry: "server.js", allowNew: false, files: [{ path: "server.js", content: "// your program\n" }] };
const PROBLEM = {
  ...WEB_PROBLEM,
  question: { ...WEB_PROBLEM.question, language: "server", languages: ["server"], starters: { server: JSON.stringify(SETUP) }, samples: [check("Lists the seats"), check("Refuses a seat there is not")].map((c) => ({ input: JSON.stringify(c), output: "", explanation: null })) },
};
const PATH = "/practice/demo/problems/mess-plate-counter";
const exchange = (path: string, status: number, body: unknown) => ({ step: 0, request: { method: "GET", path, headers: [["Host", "localhost"]], body: null }, answer: { status, headers: [["Content-Type", "application/json"]], body: JSON.stringify(body), ms: 4 } });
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
        result("passed", { exchanges: [exchange("/seats", 200, [{ n: 1 }])], log: "up\n" }),
        result("wrong_answer", { message: { en: "GET /seats/9, the status: expected 404, got 200.", hg: "404 chahiye tha." }, step: 1, exchanges: [exchange("/seats/9", 200, null)], log: "" }),
      ],
    },
  });
  api = fakeApi();
  api.routes[`GET ${PATH}`] = () => ({ body: PROBLEM });
  api.routes[`GET ${PATH}/submissions`] = () => ({ body: { submissions: [] } });
  api.routes[`GET ${PATH}/draft`] = () => ({ body: { source: null, updatedAt: null } });
  api.routes[`PUT ${PATH}/draft`] = () => ({ body: { updatedAt: new Date().toISOString() } });
  api.routes["GET /practice/demo/judge-queue"] = () => ({ body: { ahead: 4 } });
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

describe("a Node problem in Code Studio", () => {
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
    expect(sent[0]).toMatchObject({ language: "server" });
    expect(sent[0]).not.toHaveProperty("input");
    expect(screen.getByText("GET /seats/9, the status: expected 404, got 200.")).toBeTruthy();
    const seen = (await screen.findByRole("heading", { name: "Lists the seats" })).closest("section")!;
    expect(within(seen).getByText("/seats")).toBeTruthy();
    expect(within(seen).getByText("200")).toBeTruthy();
    expect(seen.textContent).toContain('"n": 1');
    expect(seen.textContent).toContain("up");
    const found = await axe.run(container, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }, rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"], iframes: false });
    expect(found.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
  });

  it("sends a request of the learner's own", async () => {
    await open();
    answer = () => ({ body: { compiled: true, results: [result("ran", { exchanges: [exchange("/seats", 201, { ok: true })], log: "" })] } });
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Method" }), "POST");
    const path = screen.getByRole("textbox", { name: "Path" });
    await userEvent.clear(path);
    await userEvent.type(path, "seats");
    await userEvent.click(screen.getByText("Headers and body"));
    await userEvent.click(screen.getByRole("textbox", { name: "Headers, one a line" }));
    await userEvent.paste("X-Who: Asha\nnonsense");
    await userEvent.click(screen.getByRole("textbox", { name: "Body" }));
    await userEvent.paste('{"n":1}');
    await press("Send");
    expect(await screen.findByRole("heading", { name: "Your request" })).toBeTruthy();
    expect(JSON.parse(String(sent[0]!["input"]))).toEqual({ method: "POST", path: "/seats", headers: { "Content-Type": "application/json", "X-Who": "Asha" }, body: '{"n":1}' });
  });

  it("says so when runs come too fast, and when the judge is away", async () => {
    await open();
    answer = () => ({ status: 429, body: { error: "rate_limited" } });
    await press("Run");
    expect(await screen.findByText(/Too many runs in a short while/)).toBeTruthy();
    answer = () => ({ status: 503, body: { error: "runner_unavailable" } });
    await press("Run");
    expect(await screen.findByText(/The judge is not available just now/)).toBeTruthy();
  });

  it("takes no unreadable word of the judge for a pass", () => {
    expect(seenOf("passed", "").result.state).toBe("passed");
    for (const status of ["ran", "wrong_answer", "runtime_error"]) expect(seenOf(status, "not json").result.state, status).toBe("failed");
    expect(seenOf("ran", '{"exchanges":[],"log":""}').result.state).toBe("passed");
    expect(headersOf("A: b:c\n: x\nnone")).toEqual({ A: "b:c" });
  });
});
