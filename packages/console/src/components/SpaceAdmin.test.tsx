import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import type { Recipe, SpaceView } from "../learn-space-api.ts";
import type { PracticeCan } from "./Practice.tsx";
import { SpaceAdmin } from "./SpaceAdmin.tsx";

/** "Lists and profiles" (lane D, migration 0110), against a stub of the console's client. */

const rule = { status: "tried", levels: [], topics: ["graphs"], company: null, window: "all", daysAgo: 0, order: "longest_ago", limit: 25 } as const;
const VIEW: SpaceView = {
  version: 3,
  updatedBy: "u-1",
  updatedAt: "2026-12-20T00:00:00Z",
  config: {
    profile: { intro: "Yours", sections: [{ id: "consistency", on: true }, { id: "work", on: true }] },
    lists: { intro: "" },
    posts: { intro: "" },
    companies: { title: "By company", intro: "", windows: ["30", "90"], first: "90" },
    experiences: { title: "Interviews", intro: "", card: true, cardCount: 3, rounds: ["Coding", "HR"], guide: ["Say what was asked."] },
  },
  recipes: [{ id: "finish", title: "Left over", what: "", rule, shown: true }],
  recipesMark: "mark-1",
};
const OPENED = { learnerId: "l-1", username: "asha", name: "Asha", openedAt: "2026-12-01T00:00:00Z", views: 4, hiddenAt: null, hiddenReason: "" };
const MAY: PracticeCan = { manage: true, write: true, read: true, readLearners: true, bank: true, content: { read: true, edit: "yes", publish: "yes" }, desk: { moderate: "yes", fulfil: "yes", support: "yes" } };

function show(can: PracticeCan = MAY, answers: Readonly<Record<string, unknown>> = {}) {
  const sent: { readonly path: string; readonly body: unknown }[] = [];
  const request = vi.fn(async (path: string, init: RequestInit = {}) => {
    if (init.method !== undefined) sent.push({ path, body: JSON.parse(String(init.body)) });
    const key = `${init.method ?? "GET"} ${path}`;
    if (key in answers) {
      const answer = answers[key];
      if (answer instanceof Error) throw answer;
      return answer;
    }
    if (key === "GET /practice-admin/space") return VIEW;
    if (key === "GET /practice-admin/space/profiles") return { profiles: [OPENED] };
    if (path === "/practice-admin/space") return { ...VIEW, version: 4, config: (sent.at(-1)!.body as { config: SpaceView["config"] }).config };
    if (path === "/practice-admin/space/recipes") return { recipes: (sent.at(-1)!.body as { recipes: readonly Recipe[] }).recipes.map((r, i) => ({ id: `r-${i}`, ...r })), recipesMark: "mark-2" };
    return { ok: true };
  });
  const client = { request, companies: vi.fn(async () => [{ slug: "acme", name: "Acme" }]) } as unknown as ConsoleClient;
  const view = render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <SpaceAdmin client={client} can={can} />
    </QueryClientProvider>,
  );
  return { ...view, sent };
}

describe("Lists and profiles", () => {
  it("changes the pages' sections, order, words and windows, with the version it read", async () => {
    const { container, sent } = show();
    await userEvent.click(await screen.findByRole("checkbox", { name: "Work: shown" }));
    await userEvent.click(screen.getByRole("button", { name: "Move Work up" }));
    const companies = screen.getByRole("region", { name: "Companies page" });
    // The window a page opens on is always one it offers.
    await userEvent.click(within(companies).getByRole("checkbox", { name: "90 days" }));
    expect(within(companies).getByRole("combobox", { name: "Opens on" })).toHaveValue("30");
    await userEvent.type(screen.getByRole("textbox", { name: /Kinds of round/ }), "\nSystem design\n");
    const save = screen.getByRole("button", { name: "Save these pages" });
    await userEvent.click(save);
    await waitFor(() => expect(sent).toHaveLength(1));
    expect(sent[0]).toMatchObject({
      path: "/practice-admin/space",
      body: { version: 3, config: { profile: { sections: [{ id: "work", on: false }, { id: "consistency", on: true }] }, companies: { windows: ["30"], first: "30" }, experiences: { rounds: ["Coding", "HR", "System design"] } } },
    });
    expect(await screen.findByText("Saved. Learners see it within a minute.")).toBeVisible();
    const result = await axe.run(container, { rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } } });
    expect(result.violations.map((v) => v.id)).toEqual([]);
  });

  it("does not save a page with no window left, and says when someone else saved first", async () => {
    const { sent } = show(MAY, { "PUT /practice-admin/space": new ConsoleError(409, "stale", [], "Read them again") });
    const companies = await screen.findByRole("region", { name: "Companies page" });
    for (const name of ["30 days", "90 days"]) await userEvent.click(within(companies).getByRole("checkbox", { name }));
    expect(within(companies).getByRole("alert")).toHaveTextContent("Keep at least one.");
    expect(screen.getByRole("button", { name: "Save these pages" })).toBeDisabled();
    await userEvent.click(within(companies).getByRole("checkbox", { name: "60 days" }));
    await userEvent.click(screen.getByRole("button", { name: "Save these pages" }));
    expect(await screen.findByText(/Someone else saved these settings/)).toBeVisible();
    expect(sent).toHaveLength(1);
  });

  it("adds, orders and hides the smart lists learners start from", async () => {
    const { sent } = show();
    await userEvent.click(await screen.findByRole("button", { name: "Add a smart list" }));
    const save = screen.getByRole("button", { name: "Save smart lists" });
    expect(save).toBeDisabled();
    const added = screen.getByRole("group", { name: "Smart list 2" });
    await userEvent.type(within(added).getByRole("textbox", { name: "Name" }), "Hard Acme");
    const list = screen.getByRole("group", { name: "Hard Acme" });
    await userEvent.click(within(list).getByRole("checkbox", { name: "Hard" }));
    await userEvent.selectOptions(within(list).getByRole("combobox", { name: "Asked by" }), await within(list).findByRole("option", { name: "Acme" }));
    await userEvent.click(within(list).getByRole("checkbox", { name: "Offered to learners" }));
    await userEvent.click(screen.getByRole("button", { name: "Move Hard Acme up" }));
    await userEvent.click(save);
    await waitFor(() => expect(sent).toHaveLength(1));
    expect(sent[0]).toMatchObject({ path: "/practice-admin/space/recipes", body: { recipesMark: "mark-1", recipes: [{ title: "Hard Acme", shown: false, rule: { levels: ["hard"], company: "acme" } }, { id: "finish", rule }] } });
  });

  it("hides an open profile with a reason; one without the moderator's step is told who may", async () => {
    const { sent, unmount } = show();
    await userEvent.click(await screen.findByRole("button", { name: "Hide Asha's profile" }));
    const form = screen.getByRole("form", { name: "Hide Asha's profile" });
    expect(within(form).getByRole("button", { name: "Hide the profile" })).toBeDisabled();
    await userEvent.type(within(form).getByRole("textbox"), "Not your name");
    await userEvent.click(within(form).getByRole("button", { name: "Hide the profile" }));
    await waitFor(() => expect(sent).toEqual([{ path: "/practice-admin/space/profiles/l-1/hide", body: { hidden: true, reason: "Not your name" } }]));
    unmount();
    show({ ...MAY, manage: false, desk: { ...MAY.desk!, moderate: "no" } });
    expect(await screen.findByRole("button", { name: /See the open profiles/ })).toBeDisabled();
    expect(await screen.findByRole("button", { name: "Save these pages" })).toBeDisabled();
    expect(screen.getByText("Only the owner changes these.")).toBeVisible();
  });
});
