import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_LEARN_CONFIG } from "@parikshaa/core/browser";
import { fakeApi, renderLearn, SESSION, type FakeApi } from "../fake-api.tsx";
import { CARD, projects, RUN, START_FILE, submission, type ProjectServer } from "../fixtures-projects.ts";
import { leaveDevice } from "../ide-desk.ts";
import { navScreens } from "../screens.ts";

/**
 * Projects against a fake of the practice site's API: the list, a project's page and its start, the workspace (saving,
 * running, submitting, the clock running out, another page's save, offline), the result, and the switch. The whole way
 * on the real judge is packages/e2e/tests/learn-projects.spec.ts.
 */
vi.mock("../../components/CodeEditor.tsx", () => ({
  CodeEditor: ({ value, label, disabled, onChange }: { value: string; label: string; disabled: boolean; onChange: (v: string) => void }) => <textarea data-testid="editor" aria-label={label} value={value} readOnly={disabled} onChange={(e) => onChange(e.target.value)} />,
}));

let api: FakeApi;
let server: ProjectServer;
const at = (path: string) => window.history.replaceState(null, "", `/practice/demo${path}`);
const path = () => window.location.pathname.replace("/practice/demo", "");
const draw = () => renderLearn("demo", { features: ["projects"] });
const sent = (method: string, end: string) => api.calls.filter((c) => c.method === method && c.path.endsWith(end));
const button = (name: string | RegExp) => screen.findByRole("button", { name });
async function serious(container: Element): Promise<string[]> {
  const result = await axe.run(container, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }, rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } } });
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(" ")}`);
}
/** A run under way, opened in the workspace, past the tour. */
const work = async () => {
  localStorage.setItem("parikshaa.learn.projects.toured", "1");
  api.routes["POST /practice/demo/projects/seat-hold/runs"]!(new URL("http://x"));
  at(`/build/work/${RUN}`);
  const drawn = draw();
  await screen.findByRole("region", { name: "README.md" });
  return drawn;
};
const type = async (text: string) => {
  await userEvent.click(await button(/^seats\.js/));
  // Not the plain field that stands there until the editor itself has come.
  const box = await screen.findByTestId("editor");
  await userEvent.clear(box);
  await userEvent.type(box, text);
};

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  api = fakeApi();
  server = projects(api);
});
afterEach(() => {
  act(() => void window.dispatchEvent(new Event("online")));
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("the list", () => {
  it("has the projects with their points, the older six under them, and nothing to sift a handful with", async () => {
    server.run = null;
    at("/build");
    const { container } = draw();
    const card = await screen.findByRole("link", { name: /Seat Hold/ }, { timeout: 4_000 });
    expect(card).toHaveAttribute("href", "/practice/demo/build/seat-hold");
    expect(card).toHaveTextContent("API design");
    expect(screen.getByRole("heading", { level: 2, name: "On your own laptop" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Path finder/ })).toBeInTheDocument();
    expect(screen.queryByRole("searchbox", { name: "Search projects" })).not.toBeInTheDocument();
    expect(await serious(container)).toEqual([]);
  });

  it("sifts many by kind, level, words and what is not solved", async () => {
    projects(api, { others: [{ ...CARD, slug: "a", title: "Late Bus", kind: "fix", difficulty: "easy" }, { ...CARD, slug: "b", title: "Mess Booking", kind: "design", best: 100 }, { ...CARD, slug: "c", title: "Webhooks", topics: ["money"] }, { ...CARD, slug: "d", title: "Agent", kind: "ai", difficulty: "hard" }] });
    at("/build");
    draw();
    const titles = () => screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent).slice(0, -8);
    await screen.findByRole("link", { name: /Late Bus/ }, { timeout: 4_000 });
    expect(titles()).toEqual(["Seat Hold", "Late Bus", "Mess Booking", "Webhooks", "Agent"]);
    await userEvent.click(screen.getByRole("radio", { name: "Fix" }));
    expect(titles()).toEqual(["Late Bus"]);
    await userEvent.click(screen.getByRole("radio", { name: "All" }));
    await userEvent.click(screen.getByRole("button", { name: "Not solved yet" }));
    expect(titles()).not.toContain("Mess Booking");
    await userEvent.type(screen.getByRole("searchbox", { name: "Search projects" }), "money");
    expect(titles()).toEqual(["Webhooks"]);
    await userEvent.type(screen.getByRole("searchbox", { name: "Search projects" }), "zzz");
    await userEvent.click(screen.getByRole("button", { name: "Show all 5" }));
    expect(titles()).toHaveLength(5);
  });

  it("is what a learner comes for while the switch is on, and off it is the older page alone", async () => {
    const config = { ...DEFAULT_LEARN_CONFIG, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => ({ ...s, state: "on" as const })) };
    const ids = (projects: boolean) => navScreens({ ...config, features: { ...config.features, projects } }).filter((s) => s.group === "main").map((s) => s.id);
    expect(ids(false)).not.toContain("build");
    expect(ids(true)[ids(true).indexOf("fde") + 1]).toBe("build");
    at("/build");
    renderLearn();
    expect(await screen.findByRole("link", { name: /Path finder/ })).toBeInTheDocument();
    expect(api.calls.some((c) => c.path.includes("/projects"))).toBe(false);
  });
});

describe("a project's page", () => {
  it("says what it is, asks for the language, and starts the run", async () => {
    at("/build/seat-hold");
    const { container } = draw();
    expect(await screen.findByRole("heading", { level: 1, name: "Seat Hold" })).toBeInTheDocument();
    expect(screen.getByText("2 you can see, 1 hidden")).toBeInTheDocument();
    expect(await serious(container)).toEqual([]);
    await userEvent.click(await button("Start"));
    const dialog = screen.getByRole("dialog", { name: "Start Seat Hold?" });
    await userEvent.click(within(dialog).getByRole("radio", { name: "Python" }));
    await userEvent.click(within(dialog).getByRole("button", { name: "Start" }));
    // The tour, once on this device.
    await userEvent.click(await button("Skip"));
    expect(path()).toBe(`/build/work/${RUN}`);
    expect(sent("POST", "/runs")[0]!.body).toEqual({ language: "python" });
    expect(localStorage.getItem("parikshaa.learn.projects.toured")).toBe("1");
  });

  it("says why a run does not start, and sends a visitor to sign in", async () => {
    at("/build/seat-hold");
    const first = draw();
    await userEvent.click(await button("Start"));
    server.refuse = { status: 409, error: "limit_reached" };
    await userEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Start" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("The next one opens tomorrow");
    first.unmount();
    localStorage.removeItem(SESSION);
    draw();
    expect(await screen.findByRole("link", { name: "Sign in to start" })).toHaveAttribute("href", expect.stringContaining("next=build%2Fseat-hold"));
  });

  it("is not there for an address of none", async () => {
    at("/build/no-such-thing");
    draw();
    expect(await screen.findByRole("heading", { name: "There is no such project" })).toBeInTheDocument();
  });
});

describe("the workspace", () => {
  it("saves what is typed, never the project's own files, and shows what changed", async () => {
    const { container } = await work();
    await type("mine");
    await waitFor(() => expect(sent("PUT", "/files").at(-1)?.body).toEqual({ files: { "seats.js": "mine" }, saves: expect.any(Number) }), { timeout: 4_000 });
    expect(await screen.findByText("Saved")).toBeInTheDocument();
    await userEvent.click(await button("Changes in 1"));
    const changes = screen.getByRole("region", { name: "What you changed" });
    expect(changes).toHaveTextContent(`- ${START_FILE.trim()}`);
    expect(changes).toHaveTextContent("+ mine");
    expect(await serious(container)).toEqual([]);
    vi.spyOn(window, "confirm").mockReturnValue(true);
    await userEvent.click(await button(/^seats\.js/));
    await userEvent.click(await button("First version"));
    expect(screen.getByRole("textbox", { name: "seats.js, your code" })).toHaveValue(START_FILE);
  });

  it("runs the shown checks, with the log, and submits for points a hidden check takes away", async () => {
    await work();
    server.passes = false;
    await userEvent.click(await button("Run"));
    expect((await screen.findAllByText(/expected/))[0]).toHaveTextContent("GET /seats: expected 8");
    await userEvent.click(screen.getByRole("tab", { name: "Log" }));
    expect(screen.getByRole("tabpanel", { name: "Log" })).toHaveTextContent("hello from the server");
    await userEvent.click(await button("Submit"));
    const points = screen.getByRole("tabpanel", { name: /^Points/ });
    expect(points).toHaveTextContent("Your code is with the judge, all 3 checks.");
    await waitFor(() => expect(points).toHaveTextContent("60of 100 points"), { timeout: 8_000 });
    expect(points).toHaveTextContent("Sold stays sold after a restart Hidden");
    expect(points).toHaveTextContent("40"); // What the second part was worth.
  }, 15_000);

  it("asks which files to keep when another page saved meanwhile, and writes over nothing before", async () => {
    await work();
    server.refuse = { status: 409, error: "changed_elsewhere" };
    server.run = { ...server.run!, files: { "seats.js": "theirs" }, saves: 5 };
    await type("mine");
    expect(await screen.findByRole("alert", undefined, { timeout: 4_000 })).toHaveTextContent("changed on another page");
    const before = sent("PUT", "/files").length;
    expect(screen.getByRole("button", { name: "Submit" })).toBeDisabled();
    act(() => void document.dispatchEvent(new Event("visibilitychange"))); // Reads the run again.
    await waitFor(() => expect(sent("GET", RUN).length).toBeGreaterThan(1));
    await userEvent.click(await button("The other ones"));
    expect(await screen.findByRole("textbox", { name: "seats.js, your code" })).toHaveValue("theirs");
    expect(sent("PUT", "/files")).toHaveLength(before);
  });

  it("keeps the files on this device while they cannot be saved, for the next visit, and takes them away on signing out", async () => {
    const first = await work();
    api.routes[`PUT /practice/demo/project-runs/${RUN}/files`] = () => ({ status: 500, body: { error: "server" } });
    await type("offline work");
    expect(await screen.findByText("Saved on this device", undefined, { timeout: 4_000 })).toBeInTheDocument();
    first.unmount();
    draw();
    await screen.findByRole("region", { name: "README.md" });
    await userEvent.click(await button(/^seats\.js/));
    expect(await screen.findByRole("textbox", { name: "seats.js, your code" })).toHaveValue("offline work");
    leaveDevice("demo", "l1");
    expect(Object.keys(localStorage).filter((k) => k.includes("project-run"))).toEqual([]);
  });

  it("adds time, says when it is over, and goes on without a clock", async () => {
    await work();
    await userEvent.click(await button("Add 15 minutes, 3 left"));
    expect(await button("Add 15 minutes, 2 left")).toBeInTheDocument();
    server.run = { ...server.run!, state: "late", endedBy: "clock", best: 60, submissions: [submission(60)], endsAt: new Date(Date.now() - 1000).toISOString(), extrasLeft: 0 };
    act(() => void document.dispatchEvent(new Event("visibilitychange")));
    const dialog = await screen.findByRole("dialog", { name: "Time is over" });
    expect(dialog).toHaveTextContent("Your best is 60 points.");
    await userEvent.click(within(dialog).getByRole("button", { name: "Go on" }));
    expect(screen.getByText("No clock")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Submit" })).toBeEnabled();
  });

  it("holds Run and Submit back while offline, and says the clock still runs", async () => {
    await work();
    act(() => void window.dispatchEvent(new Event("offline")));
    expect(await screen.findByText(/The clock still runs/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Run" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Submit" })).toBeDisabled();
  });
});

describe("what others did and say", () => {
  it("is on a project's page: the board with my own row marked, and counts once enough have said", async () => {
    server.votes = { helpful: { yes: 18, of: 24 }, interview: null, mine: { helpful: null, interview: null } };
    server.board = { open: true, people: 2, rows: [{ rank: 1, name: "Red Kite", points: 100, seconds: 1210, language: "python", you: false }, { rank: 2, name: "Night Owl", points: 85, seconds: 900, language: "node", you: true }], me: { joined: true, shown: true, rank: 2, best: { points: 85, seconds: 900 } } };
    at("/build/seat-hold");
    const { container } = draw();
    const mine = await screen.findByRole("row", { name: /Night Owl/ });
    expect(mine).toHaveTextContent("You, Node.js");
    expect(mine).toHaveTextContent("15:00");
    expect(screen.getByRole("region", { name: "Learners say" })).toHaveTextContent("75% found it helpful, of 24 learners");
    expect(screen.queryByText(/in an interview/)).not.toBeInTheDocument();
    expect(await serious(container)).toEqual([]);
  });

  it("names nobody while few are on it, and says how to be on it", async () => {
    server.board = { open: false, people: 0, rows: [], me: { joined: false, shown: false, rank: null, best: { points: 60, seconds: 600 } } };
    at("/build/seat-hold");
    draw();
    const board = await screen.findByRole("region", { name: "Who did it best" });
    await waitFor(() => expect(board).toHaveTextContent("It opens when a few more learners are on it."));
    expect(board).toHaveTextContent("Your best is 60 points in 10:00.");
    expect(within(board).getByRole("link", { name: "Join it" })).toHaveAttribute("href", "/practice/demo/leaderboard");
  });
});

describe("a result", () => {
  it("follows the end of a run: its parts, the learner's own words, and our answer", async () => {
    await work();
    server.run = { ...server.run!, best: 100, submissions: [submission(100)] };
    await userEvent.click(await button("End"));
    await userEvent.click(await button("End it"));
    expect(await screen.findByRole("heading", { level: 1, name: "All 100 points" })).toBeInTheDocument();
    expect(path()).toBe(`/build/run/${RUN}`);
    const compare = await button("Compare with a good answer");
    expect(compare).toBeDisabled();
    expect(screen.queryByText("A timer can be late.")).not.toBeInTheDocument();
    await userEvent.type(screen.getByRole("textbox", { name: "Why is there no timer?" }), "Because it may be late");
    await userEvent.click(compare);
    expect(await screen.findByText("A timer can be late.")).toBeInTheDocument();
    const marks = screen.getByRole("group", { name: "Was this in your answer?" });
    await userEvent.click(within(marks).getByRole("button", { name: "Yes" }));
    await waitFor(() => expect(within(marks).getByRole("button", { name: "Yes" })).toHaveAttribute("aria-pressed", "true"));
    // Their word on the project: said, then taken back.
    const helped = within(await screen.findByRole("group", { name: "Did it help you?" })).getByRole("button", { name: "Yes" });
    await userEvent.click(helped);
    await waitFor(() => expect(helped).toHaveAttribute("aria-pressed", "true"));
    await userEvent.click(helped);
    await waitFor(() => expect(helped).toHaveAttribute("aria-pressed", "false"));
    expect(sent("PUT", "/votes").map((c) => c.body)).toEqual([{ helpful: true, interview: null }, { helpful: null, interview: null }]);
    await userEvent.click(await button("Show our answer"));
    expect(await screen.findByRole("group", { name: "Our seats.js" })).toHaveTextContent("right = 1");
    expect(await serious(document.body)).toEqual([]);
  });

  it("of a run with nothing sent says so, and keeps our answer shut", async () => {
    await work();
    await userEvent.click(await button("End"));
    await userEvent.click(await button("End it"));
    expect(await screen.findByText(/Nothing was submitted in this run/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Show our answer" })).not.toBeInTheDocument();
  });
});
