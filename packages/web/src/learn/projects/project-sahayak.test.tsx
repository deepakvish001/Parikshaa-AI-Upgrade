import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ProjectTalk } from "@parikshaa/core/browser";
import { fakeApi, renderLearn, SESSION, type FakeApi } from "../fake-api.tsx";
import { projects, RUN, START_FILE, submission, type ProjectServer } from "../fixtures-projects.ts";

/**
 * Sahayak in a project's workspace, against a fake of the API: asking, the change that waits for a yes or no, what the
 * learner types meanwhile, and where it is shut. The server's half, with a scripted model: api project-agent.test.ts.
 */
vi.mock("../../components/CodeEditor.tsx", () => ({
  CodeEditor: ({ value, label, disabled, onChange }: { value: string; label: string; disabled: boolean; onChange: (v: string) => void }) => <textarea data-testid="editor" aria-label={label} value={value} readOnly={disabled} onChange={(e) => onChange(e.target.value)} />,
}));

const TALK: ProjectTalk = { mode: "changes", shut: null, turns: [], left: 40 };
const CHANGE = { path: "seats.js", edits: [{ find: "() => null", replace: "(seat) => seat" }], why: "It gives the seat back. Run the first check.", said: null, reason: null };
let api: FakeApi;
let server: ProjectServer;
const sent = (method: string, end: string) => api.calls.filter((c) => c.method === method && c.path.endsWith(end));
const button = (name: string | RegExp) => screen.findByRole("button", { name });
const work = async (talk: ProjectTalk | null = TALK) => {
  server.talk = talk;
  localStorage.setItem("parikshaa.learn.projects.toured", "1");
  api.routes["POST /practice/demo/projects/seat-hold/runs"]!(new URL("http://x"));
  window.history.replaceState(null, "", `/practice/demo/build/work/${RUN}`);
  const drawn = renderLearn("demo", { features: ["projects"] });
  await screen.findByRole("region", { name: "README.md" });
  return drawn;
};
const box = () => screen.findByRole("textbox", { name: "Ask Sahayak" });
const ask = async (text: string) => {
  await userEvent.type(await box(), text);
  await userEvent.click(await button("Send"));
};
const change = () => screen.findByRole("region", { name: "Change to seats.js" }, { timeout: 6_000 });
const why = (text: string) => userEvent.type(screen.getByRole("textbox", { name: "Yes or no, and why?" }), text);
const edit = async (text: string) => {
  await userEvent.click(await button(/^seats\.js/));
  const editor = await screen.findByTestId("editor");
  await userEvent.clear(editor);
  await userEvent.type(editor, text);
};

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  api = fakeApi();
  server = projects(api);
});

describe("Sahayak beside the files", () => {
  it("is not there where the site has none: the hints stand alone", async () => {
    await work(null);
    expect(screen.getByRole("heading", { name: "Hints" })).toBeInTheDocument();
    expect(screen.queryByText("Sahayak")).toBeNull();
    expect(sent("GET", "/talk")).toEqual([]);
  });

  it("answers from what is saved, says what it looked at, and how many messages are left", async () => {
    const { container } = await work();
    expect(await screen.findByText(/I cannot see the hidden checks/)).toBeInTheDocument();
    expect(screen.getByText("40 messages left")).toBeInTheDocument();
    server.answers = [{ answer: "Look at `hold`.", looked: [{ did: "list" }, { did: "read", what: "seats.js" }, { did: "run", passed: 1, of: 2 }] }];
    await edit("mine");
    await ask("Why does it fail?");
    expect(await screen.findByText("Looking at your files…")).toBeInTheDocument();
    const talk = screen.getByRole("log", { name: "Talk with Sahayak" });
    await waitFor(() => expect(talk).toHaveTextContent("Read seats.js. Ran the checks: 1 of 2 passedLook at hold."), { timeout: 6_000 });
    // What was typed a moment before was saved first, and the message says which copy it means.
    expect(sent("PUT", "/files").at(-1)!.body).toMatchObject({ files: { "seats.js": "mine" } });
    expect(sent("POST", "/ask").map((c) => c.body)).toEqual([{ text: "Why does it fail?", saves: server.run!.saves }]);
    expect(await box()).toHaveValue("");
    expect(screen.getByText("39 messages left")).toBeInTheDocument();
    const { violations } = await axe.run(container, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }, rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } } });
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(" ")}`)).toEqual([]);
    await userEvent.click(screen.getByRole("radio", { name: "Hints" }));
    expect(await button("Show a hint")).toBeInTheDocument();
  }, 15_000);

  it("holds a change until I say yes with a reason, then it is in the file and nothing is saved over it", async () => {
    await work();
    server.answers = [{ change: CHANGE }];
    await userEvent.click(await button("What should I do next?"));
    expect(await box()).toHaveValue("What should I do next?");
    await userEvent.click(await button("Send"));
    const card = await change();
    expect(card).toHaveTextContent("- export const hold = () => null;");
    expect(card).toHaveTextContent("+ export const hold = (seat) => seat;");
    expect(within(card).getByRole("button", { name: "Accept" })).toBeDisabled();
    expect(screen.getByPlaceholderText("Accept or reject the change first")).toBeInTheDocument();
    expect(server.run!.files["seats.js"]).toBe(START_FILE);
    await why("It reads the seat");
    await userEvent.click(within(card).getByRole("button", { name: "Accept" }));
    expect(await within(card).findByText(/It reads the seat/)).toHaveTextContent("You said yes: It reads the seat");
    expect(await screen.findByRole("textbox", { name: "seats.js, your code" })).toHaveValue(START_FILE.replace("() => null", "(seat) => seat"));
    expect(sent("POST", "/changes/1")[0]!.body).toEqual({ yes: true, reason: "It reads the seat", saves: 0 });
    expect(sent("PUT", "/files")).toEqual([]);
    // Typed on from there, it follows the server's new copy.
    await userEvent.type(screen.getByTestId("editor"), "//");
    await waitFor(() => expect(sent("PUT", "/files").at(-1)?.body).toMatchObject({ saves: 1 }), { timeout: 4_000 });
    await ask("And now?");
  }, 20_000);

  it("leaves the file alone on a no, and on a change that no longer fits", async () => {
    await work();
    server.answers = [{ change: CHANGE }];
    await ask("Fix it");
    const card = await change();
    await edit("all mine");
    expect(await within(card).findByText(/does not fit any more/)).toBeInTheDocument();
    await why("Not needed");
    expect(within(card).getByRole("button", { name: "Accept" })).toBeDisabled();
    await userEvent.click(within(card).getByRole("button", { name: "Reject" }));
    expect(await within(card).findByText(/You said no/)).toBeInTheDocument();
    expect(server.run!.files["seats.js"]).toBe("all mine");
    expect(screen.getByRole("textbox", { name: "seats.js, your code" })).toHaveValue("all mine");
  }, 20_000);

  it("says when no answer came, and sends the same again", async () => {
    await work();
    server.answers = [{ state: "failed" }, { answer: "Here I am." }];
    await ask("Hello there");
    await userEvent.click(await screen.findByRole("button", { name: "Ask again" }, { timeout: 6_000 }));
    expect(await screen.findByText("Here I am.", undefined, { timeout: 6_000 })).toBeInTheDocument();
    expect(sent("POST", "/ask").map((c) => (c.body as { text: string }).text)).toEqual(["Hello there", "Hello there"]);
  }, 15_000);

  it("keeps my words when a message is refused, and says why", async () => {
    await work();
    server.refuse = { status: 409, error: "changed_elsewhere" };
    await ask("Why?");
    expect(await screen.findByRole("alert")).toHaveTextContent("changed on another page");
    expect(await box()).toHaveValue("Why?");
  });

  it("is shut with a reason, or when the messages are used; the hints stay", async () => {
    await work({ ...TALK, shut: "contest" });
    expect(await screen.findByText("Sahayak is closed while a contest runs.")).toBeInTheDocument();
    expect(screen.queryByRole("textbox", { name: "Ask Sahayak" })).toBeNull();
    await userEvent.click(screen.getByRole("radio", { name: "Hints" }));
    expect(await button("Show a hint")).toBeInTheDocument();
  });

  it("closes once our answer is open", async () => {
    await work();
    await box();
    server.talk = { ...TALK, shut: "explain" };
    server.run = { ...server.run!, best: 100, submissions: [submission(100)], reference: "open" };
    act(() => void document.dispatchEvent(new Event("visibilitychange"))); // Reads the run again.
    expect(await screen.findByText(/explain it in your own words/)).toBeInTheDocument();
  });

  it("takes no message once they are used", async () => {
    await work({ ...TALK, left: 0 });
    expect(await screen.findByText(/Your messages for this run or for today are used/)).toBeInTheDocument();
    await userEvent.type(await box(), "One more");
    expect(await button("Send")).toBeDisabled();
  });
});

describe("a run with Sahayak", () => {
  it("says on its result what was done with it", async () => {
    (await work()).unmount();
    server.run = { ...server.run!, state: "over", endedBy: "learner", best: 100, submissions: [{ ...submission(100), withAi: true }], aiUse: { asked: 3, accepted: 2, rejected: 1 }, explain: [{ q: "Why?", answer: null, good: null, mark: null }], reference: "open" };
    window.history.replaceState(null, "", `/practice/demo/build/run/${RUN}`);
    renderLearn("demo", { features: ["projects"] });
    expect(await screen.findByText(/, with AI$/)).toBeInTheDocument();
    const how = screen.getByRole("region", { name: "How you worked" });
    expect(how).toHaveTextContent("Messages to Sahayak3");
    expect(how).toHaveTextContent("Its changes2 accepted, 1 rejected");
    expect(screen.getByText(/Sahayak is closed here/)).toBeInTheDocument();
  });

  it("tells a new learner that the changes wait for them", async () => {
    server.talk = TALK;
    api.routes["POST /practice/demo/projects/seat-hold/runs"]!(new URL("http://x"));
    window.history.replaceState(null, "", `/practice/demo/build/work/${RUN}`);
    renderLearn("demo", { features: ["projects"] });
    const dialog = await screen.findByRole("dialog", { name: "How a project works" });
    for (let i = 0; i < 3; i++) await userEvent.click(within(dialog).getByRole("button", { name: "Next" }));
    expect(dialog).toHaveTextContent("4 of 4 steps");
    expect(dialog).toHaveTextContent("Sahayak suggests, you decide");
  });
});
