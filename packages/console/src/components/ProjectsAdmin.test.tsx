import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import type { PracticeCan } from "./Practice.tsx";
import { ProjectsAdmin } from "./ProjectsAdmin.tsx";

/** The console's Projects page against a stub of its two routes. */
const row = (slug: string, title: string, over: object = {}) => ({ slug, title, kind: "build", difficulty: "medium", minutes: 45, languages: ["node", "python"], version: 2, published: true, learners: 3, runs: 5, solved: 1, ...over });

function stub(on = true) {
  let projects = [row("seat-hold", "Seat Hold"), row("late-bus", "Late Bus", { published: false, learners: 0, runs: 0 })];
  const sent: [string, unknown][] = [];
  const state = { refuse: false };
  const request = vi.fn(async (path: string, init: RequestInit = {}) => {
    if (init.method === "PUT") {
      if (state.refuse) throw new ConsoleError(403, "forbidden");
      const body = JSON.parse(String(init.body)) as { published: boolean };
      sent.push([path, body]);
      projects = projects.map((p) => (path.endsWith(p.slug) ? { ...p, ...body } : p));
    }
    return { projects };
  });
  return { client: { request, learnSettings: async () => ({ config: { features: { projects: on } } }) } as unknown as ConsoleClient, sent, state, empty: () => (projects = []) };
}
const can = (publish: "yes" | "no") => ({ content: { read: true, edit: "yes", publish } }) as unknown as PracticeCan;
const show = (client: ConsoleClient, publish: "yes" | "no" = "yes") =>
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <ProjectsAdmin client={client} can={can(publish)} />
    </QueryClientProvider>,
  );

describe("the site's projects", () => {
  it("shows how each is used, and takes one off the list and puts it back", async () => {
    const { client, sent } = stub();
    const { container } = show(client);
    const rows = await screen.findAllByRole("listitem");
    expect(rows[0]).toHaveTextContent("3 learners, 5 runs, 1 with all 100 points");
    expect(rows[1]).toHaveTextContent("Off the list");
    expect(rows[1]).toHaveTextContent("Nobody has started it yet.");
    await userEvent.click(within(rows[0]!).getByRole("button", { name: "Take Seat Hold off the list" }));
    expect(await screen.findByText("Seat Hold is off the list. Runs of it go on.")).toBeInTheDocument();
    await userEvent.click(await screen.findByRole("button", { name: "Put Late Bus on the list" }));
    expect(await screen.findByText("Late Bus is on the list again.")).toBeInTheDocument();
    expect(sent).toEqual([["/practice-admin/projects/seat-hold", { published: false }], ["/practice-admin/projects/late-bus", { published: true }]]);
    expect((await axe.run(container, { rules: { "color-contrast": { enabled: false } } })).violations.map((v) => v.id)).toEqual([]);
  });

  it("says when learners see none of them, when a change is refused, and when there is none", async () => {
    const off = stub(false);
    off.state.refuse = true;
    const first = show(off.client);
    expect(await screen.findByText(/The switch Projects is off/)).toBeInTheDocument();
    await userEvent.click(await screen.findByRole("button", { name: "Take Seat Hold off the list" }));
    expect(await screen.findByRole("alert")).toBeInTheDocument();
    first.unmount();
    const none = stub();
    none.empty();
    show(none.client);
    expect(await screen.findByText("No project is published yet.")).toBeInTheDocument();
  });

  it("is only read by whoever may not publish", async () => {
    show(stub().client, "no");
    expect(await screen.findAllByRole("listitem")).toHaveLength(2);
    for (const button of screen.getAllByRole("button", { name: /Needs: the owner/ })) expect(button).toBeDisabled();
  });
});
