import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import type { PracticeCan } from "./Practice.tsx";
import { LabsAdmin } from "./LabsAdmin.tsx";

/** The console's Labs page against a stub of its two routes. */
const row = (slug: string, title: string, over: object = {}) => ({ slug, title, subject: "pandas", level: "L1", minutes: 40, activities: 10, version: 2, published: true, learners: 3, finished: 1, ...over });

function stub(on = true) {
  let labs = [row("mandi-prices", "Mandi prices"), row("late-bus", "Late Bus", { published: false, learners: 0, finished: 0 })];
  const sent: [string, unknown][] = [];
  const state = { refuse: false };
  const request = vi.fn(async (path: string, init: RequestInit = {}) => {
    if (init.method === "PUT") {
      if (state.refuse) throw new ConsoleError(403, "forbidden");
      const body = JSON.parse(String(init.body)) as { published: boolean };
      sent.push([path, body]);
      labs = labs.map((l) => (path.endsWith(l.slug) ? { ...l, ...body } : l));
    }
    if (path.endsWith("/mandi-prices") && init.method === undefined)
      return { activities: [{ id: "onion", title: "Keep only the onions", kind: "variable", tried: 3, right: 2, hinted: 1, helped: 0, tries: 1.5, stopped: 1 }, { id: "top", title: "The highest of them", kind: "number", tried: 0, right: 0, hinted: 0, helped: 0, tries: null, stopped: 0 }] };
    return { labs };
  });
  return { client: { request, learnSettings: async () => ({ config: { screens: [{ id: "labs", state: on ? "on" : "off" }] } }) } as unknown as ConsoleClient, sent, state, empty: () => (labs = []) };
}
const can = (publish: "yes" | "no") => ({ content: { read: true, edit: "yes", publish } }) as unknown as PracticeCan;
const show = (client: ConsoleClient, publish: "yes" | "no" = "yes") =>
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <LabsAdmin client={client} can={can(publish)} />
    </QueryClientProvider>,
  );

describe("the site's labs", () => {
  it("shows how each is used, and takes one off the list and puts it back", async () => {
    const { client, sent } = stub();
    const { container } = show(client);
    const rows = await screen.findAllByRole("listitem");
    expect(rows[0]).toHaveTextContent("3 learners, 1 finished");
    expect(rows[1]).toHaveTextContent("Off the list");
    expect(rows[1]).toHaveTextContent("Nobody has started it yet.");
    await userEvent.click(within(rows[0]!).getByRole("button", { name: "Take Mandi prices off the list" }));
    expect(await screen.findByText("Mandi prices is off the list. The work learners did in it is kept.")).toBeInTheDocument();
    await userEvent.click(await screen.findByRole("button", { name: "Put Late Bus on the list" }));
    expect(await screen.findByText("Late Bus is on the list again.")).toBeInTheDocument();
    expect(sent).toEqual([["/practice-admin/labs/mandi-prices", { published: false }], ["/practice-admin/labs/late-bus", { published: true }]]);
    expect((await axe.run(container, { rules: { "color-contrast": { enabled: false } } })).violations.map((v) => v.id)).toEqual([]);
  });

  it("shows where learners stop, for a lab someone has begun", async () => {
    const { client } = stub();
    const { container } = show(client);
    const stops = await screen.findByRole("button", { name: "Where learners stop in Mandi prices" });
    expect(screen.queryByRole("button", { name: "Where learners stop in Late Bus" })).toBeNull();
    expect(stops).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(stops);
    const table = await screen.findByRole("table");
    expect(within(table).getAllByRole("row").slice(1).map((r) => [...r.children].map((c) => c.textContent))).toEqual([["1. Keep only the onions", "1", "3", "2", "1.5", "1", "0"], ["2. The highest of them", "0", "0", "0", "None yet", "0", "0"]]);
    expect((await axe.run(container, { rules: { "color-contrast": { enabled: false } } })).violations.map((v) => v.id)).toEqual([]);
    await userEvent.click(stops);
    expect(screen.queryByRole("table")).toBeNull();
  });

  it("says when learners see none of them, when a change is refused, and when there is none", async () => {
    const off = stub(false);
    off.state.refuse = true;
    const first = show(off.client);
    expect(await screen.findByText(/The screen Labs is not on/)).toBeInTheDocument();
    await userEvent.click(await screen.findByRole("button", { name: "Take Mandi prices off the list" }));
    expect(await screen.findByRole("alert")).toBeInTheDocument();
    first.unmount();
    const none = stub();
    none.empty();
    show(none.client);
    expect(await screen.findByText("No lab is published yet.")).toBeInTheDocument();
  });

  it("is only read by whoever may not publish", async () => {
    show(stub().client, "no");
    expect(await screen.findAllByRole("listitem")).toHaveLength(2);
    for (const button of screen.getAllByRole("button", { name: /Needs: the owner/ })) expect(button).toBeDisabled();
  });
});
