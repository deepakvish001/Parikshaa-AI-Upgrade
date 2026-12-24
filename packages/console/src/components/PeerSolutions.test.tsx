import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ConsoleError, type ConsoleClient, type PracticeProblem } from "../api.ts";
import type { StaffPeerSolution } from "../learn-admin-api.ts";
import type { ContentCan } from "./content-kit.tsx";
import { PeerSolutions } from "./PeerSolutions.tsx";

/** Peer-solution moderation (TP1 L7, migration 0100) against a stub of the console's client. axe as in BulkUpload.test.tsx. */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const problem = (id: string, slug: string, title: string) => ({ id, slug, title }) as unknown as PracticeProblem;
const PROBLEMS = [problem("p-1", "two-sum", "Two sum"), problem("p-2", "valid-brackets", "Valid brackets")];
const solution = (id: string, change: Partial<StaffPeerSolution> = {}): StaffPeerSolution => ({
  id,
  problem: "p-1",
  learner: "Asha Rao",
  language: "python",
  source: "print(sum(map(int, input().split())))",
  createdAt: "2026-12-10T10:00:00.000Z",
  hiddenAt: null,
  hiddenBy: null,
  ...change,
});

const REVIEWER: ContentCan = { read: true, edit: "yes", publish: "yes", review: "yes" };

/** The client's calls the page makes: the problems list, then the staff solutions routes through `request`. */
function stub(start: StaffPeerSolution[] = [solution("s-1"), solution("s-2", { learner: "Ravi K", language: "cpp" })]) {
  let items = start;
  const request = vi.fn(async (path: string, init?: RequestInit) => {
    if (path.startsWith("/practice-admin/solutions?problem=")) return { solutions: path.endsWith("p-1") ? items : [] };
    const put = /^\/practice-admin\/solutions\/(.+)$/.exec(path);
    if (put !== null && init?.method === "PUT") {
      const body = JSON.parse(String(init.body)) as { hidden: boolean; reason: string };
      items = items.map((s) => (s.id === put[1] ? { ...s, hiddenAt: body.hidden ? "2026-12-16T09:00:00.000Z" : null, hiddenBy: body.hidden ? "Mod" : null } : s));
      return items.find((s) => s.id === put[1]);
    }
    throw new Error(`unexpected ${path}`);
  });
  return { practiceProblems: vi.fn(async () => PROBLEMS), request };
}

function show(client: ReturnType<typeof stub> | Record<string, unknown>, can: ContentCan = REVIEWER) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <PeerSolutions client={client as unknown as ConsoleClient} can={can} />
    </QueryClientProvider>,
  );
}

async function pick(title: string) {
  await userEvent.type(await screen.findByRole("searchbox"), title.slice(0, 5));
  await userEvent.click(within(screen.getByRole("list", { name: "Problems found" })).getByRole("button", { name: new RegExp(title) }));
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("PeerSolutions", () => {
  it("first asks for a problem, then lists what learners listed for it", async () => {
    const client = stub();
    const { container } = show(client);
    expect(await screen.findByText(/Pick a problem/)).toBeInTheDocument();
    await pick("Two sum");
    const table = await screen.findByRole("table");
    expect(within(table).getAllByRole("row")).toHaveLength(3);
    expect(within(table).getByText("Asha Rao")).toBeInTheDocument();
    expect(screen.getByText("2 listed for Two sum")).toBeInTheDocument();
    expect(client.request).toHaveBeenCalledWith("/practice-admin/solutions?problem=p-1");
    expect(await violations(container)).toEqual([]);
  });

  it("says when no learner listed one", async () => {
    show(stub());
    await pick("Valid brackets");
    expect(await screen.findByText("No learner has listed a solution for Valid brackets yet.")).toBeInTheDocument();
  });

  it("hides a solution with a reason, and shows it again", async () => {
    const client = stub();
    const { container } = show(client);
    await pick("Two sum");
    await userEvent.click(await screen.findByRole("button", { name: "Hide: Asha Rao's solution" }));
    const dialog = screen.getByRole("dialog", { name: "Hide this solution" });
    const confirm = within(dialog).getByRole("button", { name: "Hide solution" });
    expect(confirm).toBeDisabled();
    expect(await violations(dialog)).toEqual([]);
    await userEvent.type(within(dialog).getByLabelText(/Reason/), "Copied from a blog post");
    await userEvent.click(confirm);
    expect(await screen.findByText("Hidden: Asha Rao's solution has left Learn.")).toBeInTheDocument();
    expect(client.request).toHaveBeenCalledWith("/practice-admin/solutions/s-1", { method: "PUT", body: JSON.stringify({ hidden: true, reason: "Copied from a blog post" }) });
    const row = (await screen.findByText("Hidden")).closest("tr")!;
    expect(within(row).getByText(/by Mod/)).toBeInTheDocument();

    await userEvent.click(within(row).getByRole("button", { name: "Show again: Asha Rao's solution" }));
    const again = screen.getByRole("dialog", { name: "Show this solution again" });
    await userEvent.type(within(again).getByLabelText(/Reason/), "Learner wrote it themself");
    await userEvent.click(within(again).getByRole("button", { name: "Show again" }));
    expect(await screen.findByText("Allowed again: Asha Rao's solution is listed again.")).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("keeps the dialog open and says so when hiding fails", async () => {
    const client = stub();
    client.request.mockImplementationOnce(async () => ({ solutions: [solution("s-1")] }));
    show(client);
    await pick("Two sum");
    client.request.mockImplementationOnce(async () => {
      throw new ConsoleError(501, "not_built", [], "Not built yet");
    });
    await userEvent.click(await screen.findByRole("button", { name: "Hide: Asha Rao's solution" }));
    const dialog = screen.getByRole("dialog");
    await userEvent.type(within(dialog).getByLabelText(/Reason/), "Leaks the answer");
    await userEvent.click(within(dialog).getByRole("button", { name: "Hide solution" }));
    expect(await within(dialog).findByRole("alert")).toHaveTextContent("Not built yet Nothing changed; try again.");
  });

  it("a moderator without content:review reads but cannot hide", async () => {
    show(stub(), { read: true, edit: "yes", publish: "no" });
    await pick("Two sum");
    const button = await screen.findByRole("button", { name: /Hide: Asha Rao's solution/ });
    expect(button).toBeDisabled();
    expect(button).toHaveAccessibleName(/Needs: Content reviewer, Moderator or Owner/);
  });

  it("a reviewer still waiting on two-step sign-in sees why", async () => {
    show(stub(), { ...REVIEWER, review: "two-step" });
    await pick("Two sum");
    expect(await screen.findByRole("button", { name: /Hide: Asha Rao's solution\. Needs two-step sign-in/ })).toBeDisabled();
  });

  it("says when peer solutions are off in Learn settings", async () => {
    const client = stub();
    client.request.mockImplementation(async () => {
      throw new ConsoleError(403, "off", [], "Peer solutions are not open on this site");
    });
    show(client);
    await pick("Two sum");
    expect(await screen.findByText(/Peer solutions are off in Learn settings/)).toBeInTheDocument();
  });

  it("shows a reading error with a way to try again", async () => {
    const client = stub();
    client.request.mockImplementationOnce(async () => {
      throw new ConsoleError(500, "internal", [], "The server failed");
    });
    show(client);
    await pick("Two sum");
    expect(await screen.findByRole("alert")).toHaveTextContent("The server failed Nothing is lost.");
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByRole("table")).toBeInTheDocument();
  });

  it("loads with skeleton rows, and says when the problems cannot be read", async () => {
    const failing = { practiceProblems: vi.fn(async () => Promise.reject(new ConsoleError(500, "internal", [], "No problems today"))), request: vi.fn() };
    show(failing);
    expect(screen.getByText("Loading problems…")).toBeInTheDocument();
    expect(await screen.findByRole("alert")).toHaveTextContent("No problems today Nothing is lost.");
  });

  it("offline: says nothing is lost, and hiding waits", async () => {
    const online = vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    show(stub());
    expect(await screen.findByText("You are offline")).toBeInTheDocument();
    await pick("Two sum");
    expect(await screen.findByRole("button", { name: /Hide: Asha Rao's solution\. Needs: a network connection/ })).toBeDisabled();
    online.mockReturnValue(true);
    act(() => {
      window.dispatchEvent(new Event("online"));
    });
    await waitFor(() => expect(screen.queryByText("You are offline")).toBeNull());
    expect(screen.getByRole("button", { name: "Hide: Asha Rao's solution" })).toBeEnabled();
  });

  it("finds problems by slug too, and says when none match", async () => {
    show(stub());
    const search = await screen.findByRole("searchbox");
    await userEvent.type(search, "brackets");
    expect(within(screen.getByRole("list", { name: "Problems found" })).getByRole("button", { name: /Valid brackets/ })).toBeInTheDocument();
    await userEvent.clear(search);
    await userEvent.type(search, "zzz");
    expect(screen.getByText("No problem matches “zzz”.")).toBeInTheDocument();
  });
});
