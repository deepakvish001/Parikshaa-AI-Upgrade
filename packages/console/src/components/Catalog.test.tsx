import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import type { StaffCatalog, StaffNode } from "@parikshaa/core/browser";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import { Catalog } from "./Catalog.tsx";
import type { ContentCan } from "./content-kit.tsx";

/** The console's catalog builder (TP1 lane L1) against a stand-in server: the copy, the keyboard reorder, a stale save, Hinglish and the gates. */

const node = (over: Partial<StaffNode> & Pick<StaffNode, "id" | "kind" | "title">): StaffNode => ({
  parentId: null,
  slug: null,
  position: 0,
  textLanguage: "en",
  subtitle: "",
  body: "",
  translations: {},
  meta: {},
  source: null,
  published: true,
  version: 1,
  updatedBy: "Ravi",
  updatedAt: "2026-12-16T10:00:00.000Z",
  ...over,
});

const ROWS: StaffCatalog = {
  builtIn: false,
  nodes: [
    node({ id: "hub", kind: "hub", slug: "learn", title: "Courses", translations: { "hi-Latn": { title: "Courses" } } }),
    node({ id: "rm", kind: "roadmap", parentId: "hub", slug: "dsa", title: "DSA", translations: { "hi-Latn": { title: "DSA" } } }),
    node({ id: "st-1", kind: "step", parentId: "rm", position: 0, title: "Start", translations: { "hi-Latn": { title: "Shuru" } } }),
    node({ id: "st-2", kind: "step", parentId: "rm", position: 1, title: "Practise", translations: { "hi-Latn": { title: "Abhyas" } } }),
    node({ id: "c-a", kind: "course", slug: "alpha", position: 0, title: "Alpha course", meta: { group: "lang" }, source: { type: "track", track: "dsa-cp", from: "S0", to: "S3" } }),
    node({ id: "c-b", kind: "course", slug: "beta", position: 1, title: "Beta course", translations: { "hi-Latn": { title: "Beta ka course" } }, source: { type: "track", track: "dsa-cp", from: null, to: null } }),
    node({ id: "sh", kind: "sheet", slug: "top", title: "Top sheet", published: false, translations: { "hi-Latn": { title: "Top sheet" } } }),
  ],
  cards: [{ stepId: "st-1", position: 0, targetId: "c-a", widget: null }],
  items: [],
  missing: { "c-a": ["hi-Latn"] },
};

const BUILT_IN: StaffCatalog = { ...ROWS, builtIn: true, nodes: ROWS.nodes.map((n) => ({ ...n, version: 0, updatedBy: "built-in" })) };

type Call = { readonly method: string; readonly path: string; readonly body: Record<string, unknown> | undefined };

/** A stand-in for the API: the catalog's routes over one tree, and a hook to refuse the next call. */
function server(start: StaffCatalog) {
  let tree = start;
  const calls: Call[] = [];
  let refuse: ConsoleError | null = null;
  const find = (id: string) => tree.nodes.find((n) => n.id === id)!;
  const put = (saved: StaffNode) => {
    tree = { ...tree, nodes: tree.nodes.map((n) => (n.id === saved.id ? saved : n)) };
    return saved;
  };
  const request = vi.fn(async (path: string, init: RequestInit = {}) => {
    const method = init.method ?? "GET";
    const body = typeof init.body === "string" ? (JSON.parse(init.body) as Record<string, unknown>) : undefined;
    calls.push({ method, path, body });
    if (refuse !== null) {
      const error = refuse;
      refuse = null;
      throw error;
    }
    if (path === "/practice-admin/catalog") return tree;
    if (path === "/practice-admin/catalog/seed") return (tree = ROWS);
    if (path === "/practice-admin/catalog/order") {
      const order = body!["order"] as string[];
      tree = { ...tree, nodes: tree.nodes.map((n) => (order.includes(n.id) ? { ...n, position: order.indexOf(n.id) } : n)) };
      return tree;
    }
    const children = /^\/practice-admin\/catalog\/nodes\/([^/]+)\/children$/.exec(path);
    if (children !== null) {
      const order = body!["order"] as string[];
      tree = { ...tree, nodes: tree.nodes.map((n) => (order.includes(n.id) ? { ...n, position: order.indexOf(n.id) } : n)) };
      return put({ ...find(children[1]!), version: find(children[1]!).version + 1 });
    }
    const moveTo = /^\/practice-admin\/catalog\/nodes\/([^/]+)\/move$/.exec(path);
    if (moveTo !== null) return put({ ...find(moveTo[1]!), parentId: body!["parentId"] as string, position: body!["position"] as number, version: find(moveTo[1]!).version + 1 });
    const publish = /^\/practice-admin\/catalog\/nodes\/([^/]+)\/(publish|unpublish)$/.exec(path);
    if (publish !== null) return put({ ...find(publish[1]!), published: publish[2] === "publish", version: find(publish[1]!).version + 1 });
    const one = /^\/practice-admin\/catalog\/nodes\/([^/]+)$/.exec(path);
    if (one !== null && method === "PUT") {
      const { version: _v, ...draft } = body as Record<string, unknown> & { version: number };
      return put({ ...find(one[1]!), ...(draft as Partial<StaffNode>), version: find(one[1]!).version + 1 });
    }
    throw new Error(`no route ${method} ${path}`);
  });
  const client = {
    request,
    prepTracks: vi.fn(async () => [{ id: "t-1", slug: "dsa-cp", title: "DSA CP", description: "", position: 0, published: true, updatedAt: "", modules: [] }]),
    practiceProblems: vi.fn(async () => []),
    prepLessons: vi.fn(async () => []),
  };
  return {
    client: client as unknown as ConsoleClient,
    calls,
    refuseNext: (error: ConsoleError) => {
      refuse = error;
    },
  };
}

const ALL: ContentCan = { read: true, edit: "yes", publish: "yes" };

function show(api: ReturnType<typeof server>, can: ContentCan = ALL) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <Catalog client={api.client} can={can} />
    </QueryClientProvider>,
  );
}

const a11y = async (container: HTMLElement) => {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
  });
  expect(result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(" | ")}`)).toEqual([]);
};

describe("the catalog builder", () => {
  it("offers to copy the launch courses first, then shows the site's own tree", async () => {
    const api = server(BUILT_IN);
    const { container } = show(api);
    expect(await screen.findByText(/Learn is showing the built-in launch catalog: 2 courses and 1 sheet/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /New course/ })).toBeNull();
    await a11y(container);
    await userEvent.click(screen.getByRole("button", { name: "Use the launch courses" }));
    expect(await screen.findByRole("navigation", { name: "Catalog parts" })).toBeInTheDocument();
    expect(api.calls.map((c) => `${c.method} ${c.path}`)).toContain("POST /practice-admin/catalog/seed");
    expect(screen.getByRole("status")).toHaveTextContent("The launch courses are now this site's catalog.");
    const courses = within(screen.getByRole("region", { name: "Courses" }));
    expect(courses.getAllByRole("button", { name: /course$/ }).map((b) => b.textContent)).toEqual(["Course Alpha course", "Course Beta course"]);
    // Alpha has no Hinglish title yet.
    expect(courses.getAllByText("Hinglish missing")).toHaveLength(1);
    await a11y(container);
  });

  it("reorders with Alt and an arrow key on a name: one save, said aloud", async () => {
    const api = server(ROWS);
    show(api);
    const alpha = await screen.findByRole("button", { name: "Course Alpha course" });
    alpha.focus();
    fireEvent.keyDown(alpha, { key: "ArrowDown", altKey: true });
    await waitFor(() => expect(api.calls.at(-1)).toEqual({ method: "PUT", path: "/practice-admin/catalog/order", body: { kind: "course", order: ["c-b", "c-a"] } }));
    expect(await screen.findByText("Alpha course: moved to place 2 of 2.")).toBeInTheDocument();
    const courses = within(screen.getByRole("region", { name: "Courses" }));
    expect(courses.getAllByRole("button", { name: /^Course / }).map((b) => b.textContent)).toEqual(["Course Beta course", "Course Alpha course"]);
    // The up and down buttons do the same.
    await userEvent.click(screen.getByRole("button", { name: "Move Alpha course up" }));
    await waitFor(() => expect(api.calls.at(-1)?.body).toEqual({ kind: "course", order: ["c-a", "c-b"] }));
  });

  it("puts a list back and says why when someone else changed it meanwhile", async () => {
    const api = server(ROWS);
    show(api);
    // Hubs and roadmaps start open; courses and sheets (long) start shut.
    expect(await screen.findByRole("button", { name: "Hide the 2 parts of DSA" })).toHaveAttribute("aria-expanded", "true");
    const steps = () =>
      screen
        .getAllByRole("button", { name: /^Step / })
        .map((b) => b.textContent);
    expect(steps()).toEqual(["Step Start", "Step Practise"]);
    api.refuseNext(new ConsoleError(409, "stale", [], "changed"));
    await userEvent.click(screen.getByRole("button", { name: "Move Start down" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Someone else changed this part of the catalog since you opened it.");
    expect(steps()).toEqual(["Step Start", "Step Practise"]);
    expect(api.calls.find((c) => c.path === "/practice-admin/catalog/nodes/rm/children")?.body).toEqual({ order: ["st-2", "st-1"], version: 1 });
  });

  it("writes Hinglish beside English, and the missing mark goes once it has a title", async () => {
    const api = server(ROWS);
    const { container } = show(api);
    await userEvent.click(await screen.findByRole("button", { name: "Course Alpha course" }));
    const form = screen.getByRole("form", { name: /Alpha course/ });
    expect(within(form).getByRole("radio", { name: "English (base)" })).toBeChecked();
    expect(within(form).getByText("Hinglish missing")).toBeInTheDocument();
    await userEvent.click(within(form).getByRole("radio", { name: "Hinglish" }));
    await userEvent.type(within(form).getByLabelText("Title in Hinglish"), "Alpha ka course");
    await a11y(container);
    await userEvent.click(within(form).getByRole("button", { name: "Save" }));
    await waitFor(() => expect(api.calls.at(-1)?.method).toBe("PUT"));
    expect(api.calls.at(-1)).toMatchObject({
      path: "/practice-admin/catalog/nodes/c-a",
      body: { kind: "course", slug: "alpha", textLanguage: "en", title: "Alpha course", translations: { "hi-Latn": { title: "Alpha ka course" } }, meta: { group: "lang" }, version: 1 },
    });
    await waitFor(() => expect(within(screen.getByRole("region", { name: "Courses" })).queryByText("Hinglish missing")).toBeNull());
  });

  it("moves a step under another roadmap, at the end there", async () => {
    const api = server({
      ...ROWS,
      nodes: [...ROWS.nodes, node({ id: "rm-2", kind: "roadmap", parentId: "hub", slug: "web", position: 1, title: "Web", published: false, translations: { "hi-Latn": { title: "Web" } } })],
    });
    show(api);
    await userEvent.click(await screen.findByRole("button", { name: "Step Practise" }));
    const move = screen.getByRole("region", { name: "Move Practise" });
    expect(within(move).getByLabelText("Under")).toHaveValue("rm-2");
    await userEvent.click(within(move).getByRole("button", { name: "Move" }));
    await waitFor(() => expect(api.calls.at(-1)).toEqual({ method: "POST", path: "/practice-admin/catalog/nodes/st-2/move", body: { parentId: "rm-2", position: 0, version: 1 } }));
  });

  it("switches off what this account may not do, and says who may", async () => {
    const api = server(ROWS);
    show(api, { read: true, edit: "yes", publish: "no" });
    // A live list: only a publisher reorders it.
    await screen.findByRole("button", { name: "Course Alpha course" });
    expect(screen.queryByRole("button", { name: "Move Alpha course down" })).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Course Alpha course" }));
    expect(screen.getByRole("button", { name: /^Save.*Content reviewer or Owner/ })).toBeDisabled();
    expect(screen.getByRole("button", { name: /^Unpublish.*Content reviewer or Owner/ })).toBeDisabled();
    // A draft: the editor's to change; publishing waits for a reviewer.
    await userEvent.click(screen.getByRole("button", { name: "Sheet Top sheet" }));
    expect(screen.getByRole("button", { name: "Save" })).toBeEnabled();
    expect(screen.getByRole("button", { name: /^Publish/ })).toBeDisabled();
  });
});
