import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ConsoleError, type ConsoleClient, type ContentUpload } from "../api.ts";
import type { ContentItemRow } from "../learn-admin-api.ts";
import { Content } from "./Content.tsx";
import { ContentEditor, joinItem, splitItem } from "./ContentEditor.tsx";
import { SCENE_FIXTURES } from "@parikshaa/brand/scene-fixtures";
import { ContentItem, previewOf, sceneOf } from "./ContentItem.tsx";
import type { ContentCan } from "./content-kit.tsx";
import type { ItemPage } from "./content-shared.tsx";

/**
 * The console's content manager (TP1 L6: P17, P26, P29a-lite) against a stub of its client: the list with its counts,
 * filters, pages and five states; an item's page with its languages, preview and Publish; the editor's two languages,
 * check, save and report. axe as in kit.test.tsx: colour contrast and target size need a laid-out page.
 */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const OWNER: ContentCan = { read: true, edit: "yes", publish: "yes" };
const READER: ContentCan = { read: true, edit: "no", publish: "no" };

const row = (slug: string, patch: Partial<ContentItemRow> = {}): ContentItemRow => ({
  namespace: "problem",
  slug,
  type: "mcq",
  title: slug.replace(/-/g, " "),
  state: "draft",
  languages: ["en"],
  version: 1,
  hash: `h-${slug}`,
  publishedVersion: null,
  updatedAt: "2026-12-16T05:00:00.000Z",
  ...patch,
});

const MCQ = {
  schema: "parikshaa.content/mcq@1",
  slug: "two-piles",
  version: 1,
  title: "Two piles of mangoes",
  text_language: "en",
  stem: "How many mangoes in all?",
  options: ["42", "43"],
  translations: { "hi-Latn": { title: "Aam ke do dher", stem: "Kul kitne aam hain?", options: ["42", "43"] } },
};
const PAGE: ItemPage = {
  ...row("two-piles", { title: "Two piles of mangoes", languages: ["en", "hi-Latn"], state: "changed", version: 2, publishedVersion: 1, hash: "h2" }),
  item: MCQ,
  problems: [],
  warnings: ["not checked yet: one variant set"],
  checkedAt: "2026-12-16T05:00:00.000Z",
  uploadId: "up-2",
  publishedHash: "h1",
  publishedAt: "2026-12-15T05:00:00.000Z",
  publishedBy: "Asha Rao",
  report: { uploadId: "up-2", version: 2, hash: "h2", status: "passed" },
  places: [{ track: "aptitude", module: "Arithmetic", position: 0 }],
};

/** A stub of the console client: the content manager's routes by path, and the upload calls. */
function stub(routes: Record<string, (init: RequestInit) => unknown>) {
  const request = vi.fn(async (path: string, init: RequestInit = {}) => {
    const key = `${init.method ?? "GET"} ${path.split("?")[0]}`;
    const answer = routes[key];
    if (answer === undefined) throw new Error(`no stub for ${key}`);
    return answer(init);
  });
  const report: ContentUpload = {
    id: "up-3",
    bundleId: "editor-problem-two-piles",
    bundleVersion: 3,
    title: "Edited: Two piles of mangoes",
    fileName: "two-piles.json",
    bytes: 400,
    state: "done",
    createdBy: { id: "u1", name: "Asha Rao" },
    createdAt: "2026-12-16T06:00:00.000Z",
    finishedAt: "2026-12-16T06:00:05.000Z",
    counts: { total: 1, pending: 0, checking: 0, passed: 1, failed: 0, skipped: 0 },
    published: 0,
    manifest: {},
    problems: [],
    items: [
      {
        position: 0,
        namespace: "problem",
        slug: "two-piles",
        type: "mcq",
        version: 3,
        hash: "h3",
        title: "Two piles of mangoes",
        status: "passed",
        problems: [],
        warnings: [],
        checkedAt: "2026-12-16T06:00:05.000Z",
        languages: ["en"],
        current: { version: 3, hash: "h3", state: "draft", publishedVersion: 1, publishedHash: "h1", uploadId: "up-3" },
      },
    ],
  };
  return {
    request,
    contentUpload: vi.fn(async () => report),
    publishContent: vi.fn(async (_upload: string, items: readonly { namespace: "problem" | "lesson"; slug: string }[] = []) => ({ published: items.map((k) => ({ ...k, version: 2 })), refused: [] })),
  };
}

function show(ui: ReactNode) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}
const asClient = (s: ReturnType<typeof stub>) => s as unknown as ConsoleClient;

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("the list", () => {
  it("shows the counts, each item's languages and state, and filters and pages it", async () => {
    const pages: Record<string, { items: ContentItemRow[]; next: string | null }> = {
      "": { items: [row("two-piles", { languages: ["en", "hi-Latn"], state: "published", publishedVersion: 1 }), row("os-processes", { namespace: "lesson", type: "lesson" })], next: "c2" },
      c2: { items: [row("joins", { type: "sql" })], next: null },
    };
    const s = stub({});
    s.request.mockImplementation(async (path: string) => {
      if (path.endsWith("/summary")) return { counts: [{ type: "mcq", state: "published", n: 1 }, { type: "lesson", state: "draft", n: 1 }, { type: "sql", state: "draft", n: 1 }], missingHinglish: 2 };
      return pages[new URLSearchParams(path.split("?")[1]).get("after") ?? ""]!;
    });
    const onOpen = vi.fn();
    const { container } = show(<Content client={asClient(s)} can={OWNER} onOpen={onOpen} onNew={vi.fn()} />);
    const table = await screen.findByRole("table");
    expect(within(table).getAllByRole("row")).toHaveLength(3);
    const strip = screen.getByRole("region", { name: "Content at a glance" });
    expect(strip).toHaveTextContent(/Items\s*3/);
    expect(strip).toHaveTextContent("2 Hinglish missing");
    expect(within(table).getByText("Hinglish missing")).toBeInTheDocument();
    expect(within(table).getByText("Live")).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);

    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(await screen.findByRole("button", { name: "joins" })).toBeInTheDocument();
    expect(screen.getByText("Page 2, 1 shown")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(await screen.findByRole("button", { name: "two piles" })).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Missing Hinglish" }));
    await waitFor(() => expect(s.request).toHaveBeenCalledWith(expect.stringContaining("lang=missing-hi-Latn")));
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Type" }), "lesson");
    await waitFor(() => expect(s.request).toHaveBeenCalledWith(expect.stringContaining("type=lesson")));

    await userEvent.click(screen.getByRole("button", { name: "two piles" }));
    expect(onOpen).toHaveBeenCalledWith({ ns: "problem", slug: "two-piles" });
  });

  it("counts in each figure exactly what its filter lists, and opens that filter alone", async () => {
    const s = stub({});
    s.request.mockImplementation(async (path: string) => {
      if (path.endsWith("/summary")) {
        return {
          counts: [
            { type: "mcq", state: "published", n: 4 },
            { type: "mcq", state: "changed", n: 2 },
            { type: "lesson", state: "draft", n: 3 },
          ],
          missingHinglish: 1,
        };
      }
      return { items: [row("two-piles")], next: null };
    });
    show(<Content client={asClient(s)} can={OWNER} onOpen={vi.fn()} onNew={vi.fn()} />);
    await screen.findByRole("table");
    const strip = screen.getByRole("region", { name: "Content at a glance" });
    expect(strip).toHaveTextContent(/Items\s*9/);
    expect(strip).toHaveTextContent("4 Live");
    expect(strip).toHaveTextContent("2 Live, newer draft");
    expect(strip).toHaveTextContent("3 Drafts");
    const lastList = () => new URLSearchParams(String(s.request.mock.calls.filter(([p]) => !String(p).endsWith("/summary")).at(-1)![0]).split("?")[1]);

    await userEvent.click(screen.getByRole("button", { name: "Missing Hinglish" }));
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Type" }), "lesson");
    await waitFor(() => expect(lastList().get("type")).toBe("lesson"));
    for (const [figure, state] of [
      [/Live, newer draft/, "changed"],
      [/^4 Live$/, "published"],
      [/Drafts/, "draft"],
    ] as const) {
      await userEvent.click(within(strip).getByRole("button", { name: figure }));
      await waitFor(() => expect(lastList().get("state")).toBe(state));
      expect(lastList().get("type")).toBeNull();
      expect(lastList().get("lang")).toBeNull();
      expect(screen.getByRole("combobox", { name: "State" })).toHaveValue(state);
    }
  });

  it("says when there is no content yet, when nothing matches, and when it could not load", async () => {
    let fail = false;
    const s = stub({
      "GET /practice-admin/content/items/summary": () => ({ counts: [], missingHinglish: 0 }),
      "GET /practice-admin/content/items": () => {
        if (fail) throw new ConsoleError(500, "internal", [], "The database did not answer");
        return { items: [], next: null };
      },
    });
    const onNew = vi.fn();
    const first = show(<Content client={asClient(s)} can={OWNER} onOpen={vi.fn()} onNew={onNew} />);
    expect(await screen.findByText(/No content yet/)).toBeInTheDocument();
    await userEvent.click(screen.getAllByRole("button", { name: "New item" }).at(-1)!);
    expect(onNew).toHaveBeenCalled();
    await userEvent.type(screen.getByRole("searchbox", { name: "Search by title or address" }), "zzz");
    expect(await screen.findByText("No item matches these filters.")).toBeInTheDocument();
    expect(await violations(first.container)).toEqual([]);
    first.unmount();

    fail = true;
    show(<Content client={asClient(s)} can={READER} onOpen={vi.fn()} onNew={vi.fn()} />);
    expect(await screen.findByText(/The database did not answer/)).toBeInTheDocument();
    expect(screen.getByText(/Nothing is lost/)).toBeInTheDocument();
    // A reader sees why New item is not theirs.
    expect(screen.getByRole("button", { name: /New item/ })).toBeDisabled();
  });

  it("says it is offline in place of an error", async () => {
    vi.stubGlobal("navigator", { ...navigator, onLine: false });
    const s = stub({
      "GET /practice-admin/content/items/summary": () => {
        throw new TypeError("Failed to fetch");
      },
      "GET /practice-admin/content/items": () => {
        throw new TypeError("Failed to fetch");
      },
    });
    show(<Content client={asClient(s)} can={OWNER} onOpen={vi.fn()} onNew={vi.fn()} />);
    expect(await screen.findByText("You are offline")).toBeInTheDocument();
  });
});

describe("an item's page", () => {
  it("shows where it stands, its languages, its preview in both languages, and publishes it", async () => {
    const s = stub({ "GET /practice-admin/content/items/problem/two-piles": () => PAGE });
    const onEdit = vi.fn();
    const { container } = show(<ContentItem client={asClient(s)} can={OWNER} item={{ ns: "problem", slug: "two-piles" }} onEdit={onEdit} onBack={vi.fn()} />);
    expect(await screen.findByRole("heading", { level: 2, name: "Two piles of mangoes" })).toBeInTheDocument();
    expect(screen.getByText(/Version 1 is live; version 2 waits to be published/)).toBeInTheDocument();
    expect(screen.getByText("aptitude, Arithmetic, place 1")).toBeInTheDocument();
    const preview = container.querySelector("[data-content]")!;
    expect(preview).toHaveAttribute("lang", "en");
    expect(preview).toHaveTextContent("How many mangoes in all?");
    // It scrolls, so the keyboard reaches it, under a name.
    expect(screen.getByRole("region", { name: "Preview, English" })).toBe(preview);
    expect(preview).toHaveAttribute("tabindex", "0");
    await userEvent.click(screen.getByRole("radio", { name: "Hinglish" }));
    expect(preview).toHaveAttribute("lang", "hi-Latn");
    expect(preview).toHaveTextContent("Kul kitne aam hain?");
    expect(await violations(container)).toEqual([]);

    await userEvent.click(screen.getByRole("button", { name: "Edit" }));
    expect(onEdit).toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Publish version 2" }));
    await waitFor(() => expect(s.publishContent).toHaveBeenCalledWith("up-2", [{ namespace: "problem", slug: "two-piles" }]));
    expect(await screen.findByText("Version 2 is live.")).toBeInTheDocument();
  });

  it("follows a save on the runner, says a failed one kept nothing, and says when there is no such item", async () => {
    let status = "checking";
    const s = stub({
      "GET /practice-admin/content/items/problem/two-piles": () => ({ ...PAGE, report: { uploadId: "up-3", version: 3, hash: "h3", status } }),
      "GET /practice-admin/content/items/lesson/gone": () => {
        throw new ConsoleError(404, "not_found", [], "No content item at this address");
      },
    });
    const page = show(<ContentItem client={asClient(s)} can={READER} item={{ ns: "problem", slug: "two-piles" }} onEdit={vi.fn()} onBack={vi.fn()} />);
    expect(await screen.findByText("Version 3 is being checked")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Publish version 2/ })).toBeDisabled();
    status = "failed";
    expect(await screen.findByText("The last save did not pass its checks", {}, { timeout: 5000 })).toBeInTheDocument();
    page.unmount();

    show(<ContentItem client={asClient(s)} can={READER} item={{ ns: "lesson", slug: "gone" }} onEdit={vi.fn()} onBack={vi.fn()} />);
    expect(await screen.findByText(/No item at this address/)).toBeInTheDocument();
  });

  it("shows a problem's interactive picture under its texts, in the language of the preview", async () => {
    const item = { slug: "two-piles", title: "Two piles", statement: "Move them.", visuals: [{ id: "scene", kind: "scene", alt: "The line moves.", data: SCENE_FIXTURES.sweep }], translations: { "hi-Latn": { title: "Do dher", statement: "Hatao.", visuals: [{ id: "scene", alt: "Line chalti hai." }] } } };
    const s = stub({ "GET /practice-admin/content/items/problem/two-piles": () => ({ ...PAGE, item }) });
    show(<ContentItem client={asClient(s)} can={READER} item={{ ns: "problem", slug: "two-piles" }} onEdit={vi.fn()} onBack={vi.fn()} />);
    const picture = await screen.findByRole("figure", {}, { timeout: 4000 });
    expect(picture).toHaveAccessibleDescription("The line moves.");
    expect(sceneOf(item, "hi-Latn")).toEqual({ doc: SCENE_FIXTURES.sweep, alt: "Line chalti hai." });
    expect(sceneOf({ visuals: [{ id: "run", kind: "dry-run" }] }, "en")).toBeNull();
  });

  it("says why the editor cannot save an item, and keeps Edit off", async () => {
    const why = 'images[0] names its picture by a file from its upload, which the editor cannot send: name it from the picture library by its "media" id instead, or upload the item again as a bundle';
    const s = stub({ "GET /practice-admin/content/items/problem/two-piles": () => ({ ...PAGE, notEditable: why }) });
    const { container } = show(<ContentItem client={asClient(s)} can={OWNER} item={{ ns: "problem", slug: "two-piles" }} onEdit={vi.fn()} onBack={vi.fn()} />);
    expect(await screen.findByText("The editor cannot save this item as it is")).toBeInTheDocument();
    expect(screen.getByText(/^Images\[0\] names its picture by a file/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Edit" })).toBeDisabled();
    expect(await violations(container)).toEqual([]);
  });

  it("draws each type's texts, a translation laid over its own", () => {
    const md = previewOf({ title: "T", text_language: "en", sections: [{ heading: "Why", body: "Because." }], translations: { "hi-Latn": { title: "T hg", sections: [{ heading: "Kyun", body: "Isliye." }] } } }, "hi-Latn");
    expect(md).toContain("## T hg");
    expect(md).toContain("### Kyun\n\nIsliye.");
    expect(previewOf(null, "en")).toBe("");
  });
});

describe("the editor", () => {
  it("splits an item into its two languages and joins them back", () => {
    const parts = splitItem(MCQ);
    expect(JSON.parse(parts.base)).not.toHaveProperty("translations");
    expect(JSON.parse(parts.other)).toEqual(MCQ.translations["hi-Latn"]);
    expect(joinItem(parts.base, parts.other, "en", MCQ)).toEqual(MCQ);
    expect(joinItem(parts.base, "", "en", MCQ)).not.toHaveProperty("translations");
    expect(joinItem("[1]", "", "en", MCQ)).toBeNull();
    expect(joinItem(parts.base, "{", "en", MCQ)).toBeNull();
  });

  it("edits the Hinglish, checks it, saves a draft and follows its report", async () => {
    const saves: unknown[] = [];
    const s = stub({
      "GET /practice-admin/content/items/problem/two-piles": () => PAGE,
      "POST /practice-admin/content/check": () => ({ ok: false, problems: [{ gate: "schema", path: "translations.hi-Latn.stem", message: "translations.hi-Latn.stem: must be string" }], warnings: [] }),
      "PUT /practice-admin/content/items/problem/two-piles/draft": (init) => {
        saves.push(JSON.parse(String(init.body)));
        return { namespace: "problem", slug: "two-piles", version: 3, hash: "h3", uploadId: "up-3", status: "pending", problems: [], warnings: [] };
      },
    });
    const onDone = vi.fn();
    const { container } = show(<ContentEditor client={asClient(s)} can={OWNER} item={{ ns: "problem", slug: "two-piles" }} onDone={onDone} />);
    const area = await screen.findByLabelText("The item in English, as JSON");
    expect((area as HTMLTextAreaElement).value).toContain('"stem": "How many mangoes in all?"');
    expect((area as HTMLTextAreaElement).value).not.toContain("translations");
    expect(screen.getByRole("button", { name: "Save draft" })).toBeDisabled();
    expect(await violations(container)).toEqual([]);

    await userEvent.click(screen.getByRole("radio", { name: "Hinglish" }));
    const hg = screen.getByLabelText("Its Hinglish, as JSON: translations.hi-Latn") as HTMLTextAreaElement;
    expect(hg.value).toContain("Kul kitne aam hain?");
    await userEvent.clear(hg);
    await userEvent.type(hg, "{{");
    expect(screen.getByRole("alert")).toHaveTextContent("Not JSON yet");
    expect(screen.getByRole("button", { name: "Save draft" })).toBeDisabled();

    await userEvent.clear(hg);
    await act(async () => {
      await userEvent.paste('{"title": "Aam ke do dher", "stem": "Kul milakar kitne aam?", "options": ["42", "43"]}');
    });
    await userEvent.click(screen.getByRole("button", { name: "Check" }));
    const found = await screen.findByRole("list", { name: "What the checks found" });
    expect(found).toHaveTextContent("Format:");
    await userEvent.click(within(found).getByRole("button", { name: "translations.hi-Latn.stem" }));

    await userEvent.click(screen.getByRole("button", { name: "Save draft" }));
    await waitFor(() => expect(saves).toHaveLength(1));
    expect(saves[0]).toMatchObject({ expect: { version: 2, hash: "h2" }, item: { stem: "How many mangoes in all?", translations: { "hi-Latn": { stem: "Kul milakar kitne aam?" } } } });
    expect(await screen.findByRole("region", { name: "Report: Edited: Two piles of mangoes" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Open the item" }));
    expect(onDone).toHaveBeenCalledWith({ ns: "problem", slug: "two-piles" });
  });

  it("edits the same item in a form (TP1 L7), in either language, and saves what the form wrote", async () => {
    const saves: unknown[] = [];
    const s = stub({
      "GET /practice-admin/content/items/problem/two-piles": () => PAGE,
      "PUT /practice-admin/content/items/problem/two-piles/draft": (init) => {
        saves.push(JSON.parse(String(init.body)));
        return { namespace: "problem", slug: "two-piles", version: 3, hash: "h3", uploadId: "up-3", status: "pending", problems: [], warnings: [] };
      },
    });
    const { container } = show(<ContentEditor client={asClient(s)} can={OWNER} item={{ ns: "problem", slug: "two-piles" }} onDone={vi.fn()} />);
    await screen.findByLabelText("The item in English, as JSON");
    await userEvent.click(screen.getByRole("radio", { name: "Form" }));
    const form = await screen.findByRole("group", { name: "Form: two-piles" });
    expect(screen.queryByLabelText("The item in English, as JSON")).toBeNull();
    const stem = within(form).getByLabelText("Question (Markdown)");
    expect(stem).toHaveValue("How many mangoes in all?");
    await userEvent.clear(stem);
    await userEvent.type(stem, "How many mangoes are there?");
    // The editor's own language switch drives the form: the Hinglish words, the English under them.
    await userEvent.click(screen.getByRole("radio", { name: "Hinglish" }));
    expect(within(screen.getByRole("group", { name: "Form: two-piles" })).getByLabelText("Question (Markdown)")).toHaveValue("Kul kitne aam hain?");
    expect(await violations(container)).toEqual([]);
    // Back in the JSON view, the text is what the form wrote.
    await userEvent.click(screen.getByRole("radio", { name: "JSON" }));
    await userEvent.click(screen.getByRole("radio", { name: /English/ }));
    expect((screen.getByLabelText("The item in English, as JSON") as HTMLTextAreaElement).value).toContain('"stem": "How many mangoes are there?"');
    await userEvent.click(screen.getByRole("button", { name: "Save draft" }));
    await waitFor(() => expect(saves).toHaveLength(1));
    expect(saves[0]).toMatchObject({ item: { stem: "How many mangoes are there?", translations: { "hi-Latn": { stem: "Kul kitne aam hain?" } } } });
  });

  it("lets a save that failed its checks be fixed and saved again, and asks before leaving the fix", async () => {
    const saves: { item: { title: string } }[] = [];
    const s = stub({
      "GET /practice-admin/content/items/problem/two-piles": () => PAGE,
      "PUT /practice-admin/content/items/problem/two-piles/draft": (init) => {
        const body = JSON.parse(String(init.body)) as { item: { title: string } };
        saves.push(body);
        return saves.length === 1
          ? { namespace: "problem", slug: "two-piles", version: 3, hash: "h3", uploadId: "up-bad", status: "failed", problems: [{ gate: "schema", path: "tier", message: "tier: must be one of public, premium" }], warnings: [] }
          : { namespace: "problem", slug: "two-piles", version: 3, hash: "h4", uploadId: "up-3", status: "pending", problems: [], warnings: [] };
      },
    });
    const passed = await s.contentUpload();
    const failed: ContentUpload = {
      ...passed,
      id: "up-bad",
      counts: { total: 1, pending: 0, checking: 0, passed: 0, failed: 1, skipped: 0 },
      items: [{ ...passed.items[0]!, status: "failed", current: null }],
    };
    s.contentUpload.mockImplementation(async (id?: string) => (id === "up-bad" ? failed : passed));
    const confirm = vi.fn(() => false);
    vi.stubGlobal("confirm", confirm);
    const onDone = vi.fn();
    show(<ContentEditor client={asClient(s)} can={OWNER} item={{ ns: "problem", slug: "two-piles" }} onDone={onDone} />);
    const area = (await screen.findByLabelText("The item in English, as JSON")) as HTMLTextAreaElement;
    const setTitle = async (title: string) => {
      const it = JSON.parse(area.value) as Record<string, unknown>;
      await userEvent.clear(area);
      await act(async () => {
        await userEvent.paste(JSON.stringify({ ...it, title }));
      });
    };
    const saveButton = () => screen.getByRole("button", { name: "Save draft" });

    await setTitle("Two piles, first try");
    await userEvent.click(saveButton());
    expect(await screen.findByText(/Not kept: version 3 failed its checks/)).toBeInTheDocument();
    expect(screen.queryByText(/Saved as version/)).toBeNull();
    // The same text again would fail the same way.
    expect(saveButton()).toBeDisabled();
    // The fix: the problem's link still leads to its field, and the fixed text can be saved.
    expect(within(screen.getByRole("list", { name: "What the checks found" })).getByRole("button", { name: "tier" })).toBeInTheDocument();
    await setTitle("Two piles, fixed");
    expect(saveButton()).toBeEnabled();

    // Leaving now asks first: nothing of the fix is kept yet.
    await userEvent.click(screen.getByRole("button", { name: /Back to the item/ }));
    expect(confirm).toHaveBeenCalledTimes(1);
    expect(onDone).not.toHaveBeenCalled();

    await userEvent.click(saveButton());
    await waitFor(() => expect(saves).toHaveLength(2));
    expect(saves[1]!.item.title).toBe("Two piles, fixed");
    expect(await screen.findByText(/Saved as version 3/)).toBeInTheDocument();
    expect(saveButton()).toBeDisabled();
    // Kept now: leaving asks nothing and opens the item.
    await userEvent.click(screen.getByRole("button", { name: /Back to the item/ }));
    expect(confirm).toHaveBeenCalledTimes(1);
    expect(onDone).toHaveBeenCalledWith({ ns: "problem", slug: "two-piles" });
  });

  it("says when a check could not be made, and keeps Check to those who may edit", async () => {
    const s = stub({
      "GET /practice-admin/content/items/problem/two-piles": () => PAGE,
      "POST /practice-admin/content/check": () => {
        throw new ConsoleError(422, "invalid", [], '"schema" must name a content type');
      },
    });
    const edit = show(<ContentEditor client={asClient(s)} can={OWNER} item={{ ns: "problem", slug: "two-piles" }} onDone={vi.fn()} />);
    await screen.findByLabelText("The item in English, as JSON");
    await userEvent.click(screen.getByRole("button", { name: "Check" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/Not checked\. "schema" must name a content type/);
    edit.unmount();

    show(<ContentEditor client={asClient(s)} can={READER} item={{ ns: "problem", slug: "two-piles" }} onDone={vi.fn()} />);
    await screen.findByLabelText("The item in English, as JSON");
    expect(screen.getByRole("button", { name: /^Check/ })).toBeDisabled();
    expect(screen.getByRole("button", { name: /^Save draft/ })).toBeDisabled();
  });

  it("says a stale save changed nothing, and starts a new item from its type", async () => {
    const s = stub({
      "GET /practice-admin/content/items/problem/two-piles": () => PAGE,
      "PUT /practice-admin/content/items/problem/two-piles/draft": () => {
        throw new ConsoleError(409, "stale", [], "Someone saved this item since you opened it: open it again to see their version");
      },
      "POST /practice-admin/content/items": (init) => ({ namespace: "lesson", slug: JSON.parse(String(init.body)).item.slug, version: 1, hash: "h", uploadId: "up-9", status: "failed", problems: [{ gate: "schema", path: null, message: '(item): missing "sections"' }], warnings: [] }),
    });
    const edit = show(<ContentEditor client={asClient(s)} can={OWNER} item={{ ns: "problem", slug: "two-piles" }} onDone={vi.fn()} />);
    const area = (await screen.findByLabelText("The item in English, as JSON")) as HTMLTextAreaElement;
    await userEvent.type(area, " ");
    await userEvent.click(screen.getByRole("button", { name: "Save draft" }));
    expect(await screen.findByText("Not saved: the item changed")).toBeInTheDocument();
    edit.unmount();

    show(<ContentEditor client={asClient(s)} can={OWNER} item={null} onDone={vi.fn()} />);
    await userEvent.selectOptions(screen.getByRole("combobox", { name: /Type/ }), "lesson");
    const fresh = screen.getByLabelText("The item in English, as JSON") as HTMLTextAreaElement;
    expect(fresh.value).toContain("parikshaa.content/lesson@1");
    await userEvent.clear(fresh);
    await act(async () => {
      await userEvent.paste('{"schema": "parikshaa.content/lesson@1", "slug": "os-threads", "version": 1, "title": "Threads", "text_language": "en"}');
    });
    await userEvent.click(screen.getByRole("button", { name: "Save draft" }));
    expect(await screen.findByText(/missing "sections"/)).toBeInTheDocument();
  });
});
