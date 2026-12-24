import { focusManager, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { beforeEach, describe, expect, it } from "vitest";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import type { CheatSection, StaffSet, StaffTopicFull, ToolsOverview } from "../learn-tools-api.ts";
import { AptitudeAdmin } from "./AptitudeAdmin.tsx";
import { cheatFrom, cheatText } from "./cheat-text.ts";
import type { LaneTabProps } from "./lane-tabs.tsx";

/** The console's "Aptitude and quizzes" (lane G): topics with cheat sheets, sets, lesson quizzes, the screens' words, the file. */

const topic: StaffTopicFull = {
  id: "t-1", slug: "percentages", section: "quantitative", position: 0, textLanguage: "en", videoUrl: "", published: false, version: 3, updatedBy: "Asha", updatedAt: "2026-12-24T10:00:00Z",
  texts: [{ lang: "en", title: "Percentages", summary: "", theory: true, cheat: 1 }],
  words: { en: { title: "Percentages", summary: "", theory: "$x$", cheat: [{ type: "table", title: "Formulas", columns: ["When", "Use"], rows: [["A rise", "$1 + r$"]] }] } },
};
const set: StaffSet = {
  id: "s-1", kind: "set", topicId: "t-1", number: 1, afterLesson: null, textLanguage: "en", title: "Set 1", summary: "", translations: {}, minutes: 30, passPercent: null, shuffle: false, instructions: null, published: true,
  version: 2, updatedBy: "Asha", updatedAt: "2026-12-24T10:00:00Z", questions: 1, maxScore: 1, negative: false,
};
const overview: ToolsOverview = {
  settingsVersion: 0, topics: [topic], sets: [set],
  settings: {
    aptitude: { title: "Aptitude, topic by topic", subtitle: "", sections: [{ id: "quantitative", title: "Quantitative", on: true }, { id: "logical", title: "Logical", on: true }], instructions: ["Read first."] },
    ide: { languages: ["cpp", "python"], starters: {} },
    coreCs: { hub: "core-cs", practiceTitle: "Practise" },
  },
};
const question = { id: "p-9", slug: "ages", title: "Ages", difficulty: "easy", tags: ["aptitude-quant"], published: false, kind: "mcq" };

type Sent = { readonly method: string; readonly path: string; readonly body: any };
let sent: Sent[];
let answers: Record<string, (body: any) => unknown>;
const client = {
  request: async (path: string, init: RequestInit = {}) => {
    const call = { method: init.method ?? "GET", path, body: typeof init.body === "string" ? JSON.parse(init.body) : undefined };
    sent.push(call);
    const answer = answers[`${call.method} ${path}`];
    if (answer === undefined) throw new ConsoleError(404, "not_found");
    return answer(call.body);
  },
} as unknown as ConsoleClient;
const YES = { read: true, edit: "yes", publish: "yes" } as const;
function show(content: LaneTabProps["can"]["content"] = YES) {
  return render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <AptitudeAdmin client={client} can={{ manage: true, write: true, read: true, readLearners: true, bank: true, content }} />
    </QueryClientProvider>,
  );
}
const last = (method: string) => sent.filter((c) => c.method === method).at(-1);
async function serious(container: Element) {
  const result = await axe.run(container, { rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"] });
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes[0]!.html}`);
}

beforeEach(() => {
  sent = [];
  answers = {
    "GET /practice-admin/practice-tools": () => overview,
    "GET /practice-admin/aptitude-topics/t-1": () => topic,
    "GET /practice-admin/sets/s-1": () => ({ set, items: [{ problemId: "p-1", marks: 1, negative: 0, question: { ...question, id: "p-1", title: "Prices" } }] }),
  };
});

describe("a cheat sheet's parts as typed", () => {
  it("come back as they went, a bar in a cell included", () => {
    const parts: CheatSection[] = [
      { type: "table", title: "T", columns: ["A", "B"], rows: [["|x|", "2"], ["", "3"], ["y", ""]] },
      { type: "list", title: "L", items: ["one", "two"] },
      { type: "faq", title: "F", items: [{ q: "Why?", a: "Because.\nTwo lines." }, { q: "How?", a: "So." }] },
      { type: "text", title: "X", text: "**md**\n" },
    ];
    for (const p of parts) expect(cheatFrom(p.type, p.title, cheatText(p))).toEqual(p);
    expect(cheatFrom("table", "T", "| A | B |\n| 1 | 2 |")).toMatchObject({ columns: ["A", "B"], rows: [["1", "2"]] });
    expect(cheatFrom("table", "T", "A | B\n\\|x\\| | 2")).toEqual({ type: "table", title: "T", columns: ["A", "B"], rows: [["|x|", "2"]] });
  });
});

describe("Aptitude and quizzes", () => {
  it("lists topics with what each has, and saves a changed one at its version", async () => {
    answers["PUT /practice-admin/aptitude-topics/t-1"] = (body) => ({ ...topic, ...body, version: 4 });
    const { container } = show();
    const row = (await screen.findByRole("rowheader", { name: "Percentages" })).closest("tr")!;
    expect(row).toHaveTextContent("theory, cheat sheet, 1/4 sets, 0/2 mocks");
    expect(row).toHaveTextContent("Hidden");
    expect(screen.getByRole("region", { name: "Topics table" })).toHaveAttribute("tabindex", "0");
    expect(await serious(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Open Percentages" }));
    const form = await screen.findByRole("form", { name: "Change the topic" });
    expect(within(form).getByRole("textbox", { name: /^A row on each line/ })).toHaveValue("When | Use\nA rise | $1 + r$");
    expect(await serious(container)).toEqual([]);
    await userEvent.type(within(form).getByRole("textbox", { name: /^A row on each line/ }), "\nA fall | $1 - r$");
    await userEvent.click(within(form).getByRole("button", { name: "Hinglish (none)" }));
    await userEvent.click(within(form).getByRole("button", { name: "Write it in Hinglish" }));
    await userEvent.type(within(form).getByRole("textbox", { name: "Title" }), "Pratishat");
    await userEvent.click(within(form).getByRole("checkbox", { name: "Shown to learners" }));
    await userEvent.click(within(form).getByRole("button", { name: "Save" }));
    expect(await screen.findByText("Saved. Learners see it now.")).toBeInTheDocument();
    expect(last("PUT")!.body).toMatchObject({
      version: 3, published: true, slug: "percentages",
      words: { en: { cheat: [{ type: "table", columns: ["When", "Use"], rows: [["A rise", "$1 + r$"], ["A fall", "$1 - r$"]] }] }, "hi-Latn": { title: "Pratishat", cheat: [] } },
    });
  });

  it("builds a set from the site's questions, and keeps what is typed when it is refused", async () => {
    answers["GET /practice-admin/set-questions?q=age"] = () => ({ questions: [question] });
    answers["POST /practice-admin/sets"] = () => {
      throw new ConsoleError(409, "taken", [], "That topic already has a set of this kind with this number");
    };
    const { container } = show();
    await userEvent.click(await screen.findByRole("button", { name: "Sets and mocks" }));
    expect(await screen.findByRole("rowheader", { name: "Set 1" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Practice set" }));
    const form = await screen.findByRole("form", { name: "New practice set" });
    // The next number the topic has none of.
    expect(within(form).getByRole("combobox", { name: "Number" })).toHaveValue("2");
    await userEvent.type(within(form).getByRole("searchbox"), "age");
    await userEvent.click(await within(form).findByRole("button", { name: "Add Ages" }));
    expect(within(form).getByRole("button", { name: "Add Ages" })).toBeDisabled();
    await userEvent.clear(within(form).getByRole("spinbutton", { name: "Marks for Ages" }));
    await userEvent.type(within(form).getByRole("spinbutton", { name: "Marks for Ages" }), "2");
    expect(await serious(container)).toEqual([]);
    await userEvent.click(within(form).getByRole("button", { name: "Save" }));
    expect(await within(form).findByRole("alert")).toHaveTextContent("already has a set of this kind");
    expect(last("POST")!.body).toMatchObject({ kind: "set", topicId: "t-1", number: 2, minutes: 30, afterLesson: null, published: false, items: [{ problemId: "p-9", negative: 0 }] });
  });

  it("puts a module quiz after a lesson found by its module", async () => {
    answers["GET /practice-admin/quiz-lessons?q=lines"] = () => ({ lessons: [{ slug: "queues", title: "Queues", modules: ["DSA: Lines"] }] });
    answers["POST /practice-admin/sets"] = (body) => ({ set: { ...set, ...body, id: "q-1" }, items: [] });
    show();
    await userEvent.click(await screen.findByRole("button", { name: "Lesson quizzes" }));
    await userEvent.click(await screen.findByRole("button", { name: "Module quiz" }));
    const form = await screen.findByRole("form", { name: "New module quiz" });
    await userEvent.type(within(form).getByRole("searchbox", { name: /^Find the module's last lesson/ }), "lines");
    await userEvent.click(await within(form).findByRole("button", { name: "Queues" }));
    await userEvent.type(within(form).getByRole("textbox", { name: "Title" }), "Queues quiz");
    await userEvent.click(within(form).getByRole("button", { name: "Save" }));
    await waitFor(() => expect(last("POST")!.body).toMatchObject({ kind: "module_quiz", afterLesson: "queues", topicId: null, number: null, minutes: null, title: "Queues quiz" }));
  });

  it("leaves what learners see to a publisher", async () => {
    show({ read: true, edit: "yes", publish: "no" });
    await userEvent.click(await screen.findByRole("button", { name: "Sets and mocks" }));
    expect(await screen.findByRole("button", { name: /^Delete Set 1/ })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: /^Open Set 1/ }));
    const form = await screen.findByRole("form", { name: "Change the practice set" });
    // It is shown: an editor reads it and cannot save it.
    expect(within(form).getByRole("button", { name: /^Save/ })).toBeDisabled();
    expect(within(form).getByRole("checkbox", { name: "Shown to learners" })).toBeDisabled();
  });

  it("changes what the screens say and which languages the editor offers", async () => {
    answers["PUT /practice-admin/practice-tools/settings"] = ({ settings, version }) => ({ settings, settingsVersion: version + 1 });
    const { container } = show();
    await userEvent.click(await screen.findByRole("button", { name: "Screens" }));
    const form = await screen.findByRole("form", { name: "Screens" });
    expect(await serious(container)).toEqual([]);
    await userEvent.click(within(form).getByRole("button", { name: "Move Python up" }));
    await userEvent.click(within(form).getByRole("button", { name: "Java" }));
    await userEvent.type(within(form).getByRole("textbox", { name: /Before you start/ }), "\nNo notes.");
    await userEvent.click(within(form).getByRole("button", { name: "Save" }));
    expect(await within(form).findByText("Saved. Learners see it now.")).toBeInTheDocument();
    expect(last("PUT")!.body).toMatchObject({ version: 0, settings: { ide: { languages: ["python", "cpp", "java"] }, aptitude: { instructions: ["Read first.", "No notes."] } } });
    // A second save names the version the first one made.
    await userEvent.click(within(form).getByRole("button", { name: "Save" }));
    await waitFor(() => expect(last("PUT")!.body.version).toBe(1));
  });

  it("saves the screens at the version they were read at, though the page has read a newer one since", async () => {
    answers["PUT /practice-admin/practice-tools/settings"] = () => {
      throw new ConsoleError(409, "stale");
    };
    show();
    await userEvent.click(await screen.findByRole("button", { name: "Screens" }));
    const form = await screen.findByRole("form", { name: "Screens" });
    answers["GET /practice-admin/practice-tools"] = () => ({ ...overview, settingsVersion: 4 });
    const reads = sent.length;
    act(() => {
      focusManager.setFocused(false);
      focusManager.setFocused(true);
    });
    await waitFor(() => expect(sent.length).toBeGreaterThan(reads));
    await userEvent.click(within(form).getByRole("button", { name: "Save" }));
    await waitFor(() => expect(last("PUT")!.body.version).toBe(0));
    focusManager.setFocused(undefined);
  });

  it("checks a file before it brings it in", async () => {
    let problems: string[] = ["question ages is not on the site: upload it first (Bulk upload)"];
    answers["POST /practice-admin/practice-tools/import"] = ({ dryRun }) => ({ problems, makes: ["topic ages"], changes: [], written: !dryRun && problems.length === 0 });
    show();
    await userEvent.click(await screen.findByRole("button", { name: "Bring in a file" }));
    const input = await screen.findByLabelText(/Aptitude file \(JSON\)/);
    await userEvent.upload(input, new File(["not json"], "a.json", { type: "application/json" }));
    expect(await screen.findByText("a.json is not a JSON file.")).toBeInTheDocument();
    await userEvent.upload(input, new File(['{"schema":"x"}'], "b.json", { type: "application/json" }));
    await userEvent.click(await screen.findByRole("button", { name: "Check it" }));
    expect(await screen.findByText(/ages is not on the site/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Bring it in" })).toBeDisabled();
    problems = [];
    await userEvent.click(screen.getByRole("button", { name: "Check it" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Bring it in" })).toBeEnabled());
    await userEvent.click(screen.getByRole("button", { name: "Bring it in" }));
    expect(await screen.findByText("Brought in")).toBeInTheDocument();
    expect(last("POST")!.body).toEqual({ kit: { schema: "x" }, dryRun: false });
  });

  it("says so when it cannot be read, and tries again", async () => {
    answers["GET /practice-admin/practice-tools"] = () => {
      throw new ConsoleError(500, "internal");
    };
    show();
    expect(await screen.findByRole("alert")).toHaveTextContent("could not be read");
    answers["GET /practice-admin/practice-tools"] = () => ({ ...overview, topics: [], sets: [] });
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByText(/No topics yet/)).toBeInTheDocument();
  });
});
