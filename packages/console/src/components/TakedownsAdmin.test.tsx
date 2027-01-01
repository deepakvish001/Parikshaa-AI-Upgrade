import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import type { PracticeCan } from "./Practice.tsx";
import { addressOf, TakedownsAdmin } from "./TakedownsAdmin.tsx";

/** The console's Takedowns page against a stub of its four routes. */
const AT = "/practice-admin/content/takedowns";
const row = (over: object = {}) => ({ id: "t1", kind: "problem", slug: "two-sum", title: "Two Sum", reason: "copyright", note: "", reference: "report 42", takenDownAt: "2026-12-31T10:00:00.000Z", takenDownBy: "Asha", putBackAt: null, putBackBy: null, putBackNote: "", ...over });
const target = (over: object = {}) => ({ kind: "problem", slug: "two-sum", title: "Two Sum", published: true, takenDownAt: null, problems: 0, uses: { contests: [], copies: [], sets: [], lessons: [] }, ...over });

function stub({ found = target(), down = [] as object[], back = [] as object[], purged = true }: { found?: object | null; down?: object[]; back?: object[]; purged?: boolean } = {}) {
  const sent: [string, unknown][] = [];
  const state = { refuse: null as ConsoleError | null, down };
  const request = vi.fn(async (path: string, init: RequestInit = {}) => {
    if (init.method === "POST") {
      if (state.refuse !== null) throw state.refuse;
      sent.push([path, JSON.parse(String(init.body))]);
      if (path !== AT) return state.down.splice(0)[0];
      state.down = [row()];
      return { takedown: row(), picturesPurged: purged };
    }
    if (path.startsWith(`${AT}/look?`)) {
      if (found === null) throw new ConsoleError(404, "not_found");
      return found;
    }
    return { takedowns: path.endsWith("down=1") ? [...state.down] : back };
  });
  return { client: { request } as unknown as ConsoleClient, request, sent, state };
}
const can = (publish: "yes" | "no" | "two-step") => ({ content: { read: true, edit: "yes", publish } }) as unknown as PracticeCan;
const show = (client: ConsoleClient, publish: "yes" | "no" | "two-step" = "yes") =>
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <TakedownsAdmin client={client} can={can(publish)} />
    </QueryClientProvider>,
  );
const find = async (address: string, kind = "Problem") => {
  await userEvent.selectOptions(screen.getByLabelText("What it is"), kind);
  await userEvent.type(screen.getByLabelText(/^Its address/), address);
  await userEvent.click(screen.getByRole("button", { name: "Look" }));
};
const clean = async (container: HTMLElement) => expect((await axe.run(container, { rules: { "color-contrast": { enabled: false } } })).violations.map((v) => v.id)).toEqual([]);

describe("taking content down", () => {
  it("reads the address out of a page's link", () => {
    expect(["two-sum", " two-sum ", "https://www.example.com/learn/problems/two-sum?tab=editorial#top", "/learn/problems/two-sum/"].map(addressOf)).toEqual(Array(4).fill("two-sum"));
  });

  it("shows where learners meet it, then takes it down with its reason", async () => {
    const { client, sent, request } = stub({ found: target({ uses: { contests: [{ title: "Sunday Cup", running: false }], copies: [{ title: "Hiring Test", state: "draft" }], sets: ["Top 50"], lessons: ["Hash maps"] } }) });
    const { container } = show(client);
    expect(await screen.findByText("Nothing is taken down.")).toBeInTheDocument();
    await find("https://www.example.com/learn/problems/two-sum");
    const form = await screen.findByRole("form", { name: "Take Two Sum down" });
    expect(request).toHaveBeenCalledWith(`${AT}/look?kind=problem&slug=two-sum`);
    for (const words of ["Learners see it now.", "In a contest to come: Sunday Cup", "In a set: Top 50", "In the quiz of a lesson: Hash maps", "Hiring Test (draft)"]) expect(within(form).getByText(words)).toBeInTheDocument();
    await clean(container);
    const go = within(form).getByRole("button", { name: "Take it down" });
    expect(go).toBeDisabled();
    await userEvent.selectOptions(within(form).getByLabelText("Why"), "Copied, or someone else's");
    await userEvent.type(within(form).getByLabelText(/^Which complaint it answers/), "report 42");
    await userEvent.click(go);
    expect(await screen.findByText("Two Sum is taken down.")).toBeInTheDocument();
    expect(sent).toEqual([[AT, { kind: "problem", slug: "two-sum", reason: "copyright", reference: "report 42", note: "", evenRunning: false }]]);
    expect(await screen.findByRole("button", { name: "Put back Two Sum" })).toBeEnabled();
    expect(screen.queryByRole("form", { name: "Take Two Sum down" })).toBeNull();
    await clean(container);
  });

  it("asks once more before it takes one away from a contest that is running", async () => {
    const { client, sent } = stub({ found: target({ uses: { contests: [{ title: "Sunday Cup", running: true }], copies: [], sets: [], lessons: [] } }) });
    show(client);
    await find("two-sum");
    await userEvent.selectOptions(await screen.findByLabelText("Why"), "wrong");
    expect(screen.getByText("In a contest that is running now: Sunday Cup")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Take it down" })).toBeDisabled();
    await userEvent.click(screen.getByRole("checkbox", { name: /the contest that is running too/ }));
    await userEvent.click(screen.getByRole("button", { name: "Take it down" }));
    expect(await screen.findByText("Two Sum is taken down.")).toBeInTheDocument();
    expect(sent[0]![1]).toMatchObject({ evenRunning: true });
  });

  it("says when its pictures may stay a while, when nothing is there, and when it is down already", async () => {
    const kept = show(stub({ purged: false }).client);
    await find("two-sum");
    await userEvent.selectOptions(await screen.findByLabelText("Why"), "other");
    await userEvent.click(screen.getByRole("button", { name: "Take it down" }));
    expect(await screen.findByText(/Its pictures may stay .* for up to a day/)).toBeInTheDocument();
    kept.unmount();

    const none = show(stub({ found: null }).client);
    await find("no-such", "Lesson");
    expect(await screen.findByText("There is no lesson at “no-such”. Check its kind and its address.")).toBeInTheDocument();
    none.unmount();

    show(stub({ found: target({ kind: "lesson", problems: 6, takenDownAt: "2026-12-31T10:00:00.000Z" }) }).client);
    await find("hash-maps", "Lesson");
    expect(await screen.findByText(/^Taken down on 31 Dec 2026/)).toBeInTheDocument();
    expect(screen.getByText("Its own quiz and hands-on problems go with it: 6")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Take it down" })).toBeNull();
  });

  it("keeps what was typed when it is refused, with the server's words", async () => {
    const { client, state } = stub();
    state.refuse = new ConsoleError(409, "taken_down", [], "It is taken down already");
    show(client);
    await find("two-sum");
    await userEvent.selectOptions(await screen.findByLabelText("Why"), "other");
    await userEvent.click(screen.getByRole("button", { name: "Take it down" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("It is taken down already");
    expect(screen.getByLabelText("Why")).toHaveValue("other");
  });

  it("puts one back, and shows what was put back before", async () => {
    const { client, sent } = stub({ down: [row()], back: [row({ id: "t0", title: "Old one", putBackAt: "2026-12-30T10:00:00.000Z", putBackBy: "Ravi", putBackNote: "Ours after all" })] });
    const { container } = show(client);
    await userEvent.click(await screen.findByRole("button", { name: "Put back Two Sum" }));
    const form = screen.getByRole("form", { name: "Put Two Sum back" });
    await userEvent.type(within(form).getByLabelText("Why it may come back"), "Rewritten");
    await clean(container);
    await userEvent.click(within(form).getByRole("button", { name: "Put it back" }));
    expect(await screen.findByText("Two Sum is back, as it was.")).toBeInTheDocument();
    expect(sent).toEqual([[`${AT}/t1/put-back`, { note: "Rewritten" }]]);
    await userEvent.click(screen.getByRole("button", { name: "Put back earlier" }));
    expect(await screen.findByText(/by Ravi: Ours after all/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Put back Old one" })).toBeNull();
  });

  it("is only read by whoever may not publish, and says when two-step sign-in is what is missing", async () => {
    const first = show(stub({ down: [row()] }).client, "no");
    expect(await screen.findByRole("button", { name: /Put back Two Sum\. Needs: the owner/ })).toBeDisabled();
    await find("two-sum");
    expect(await screen.findByRole("button", { name: /Take it down.*Needs: the owner/ })).toBeDisabled();
    first.unmount();
    show(stub().client, "two-step");
    expect(await screen.findByText("Publishing needs two-step sign-in")).toBeInTheDocument();
  });
});
