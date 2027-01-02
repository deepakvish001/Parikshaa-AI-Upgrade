import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider } from "@parikshaa/brand/ui";
import { describe, expect, it, vi } from "vitest";
import { App } from "../App.tsx";
import { ConsoleError, type ConsoleClient, type Dashboard, type WhoAmI } from "../api.ts";
import type { ContestApi } from "../contest-api.ts";
import { registrations, contest, fakeApi, fakeClient, summary, violations, who, type Role } from "./contest-fixtures.tsx";
import { allowedOf, canOf, ist } from "./ContestKit.tsx";
import { ContestsPanel } from "./Contests.tsx";

/**
 * The console's Contests section (docs/learn/CONTEST.md §3.3 A1, A3, A4; §5.1): in the sidebar for whoever may see a
 * contest, the list by state, a contest's overview with the steps each role may take (and "Needs two-step sign-in"
 * where only that is missing), its registrations, and which pages each role gets.
 */

// The section makes its client from the console's; here it is the test's fake, carried on the client.
vi.mock("../contest-api.ts", async (original) => {
  const real = await original<typeof import("../contest-api.ts")>();
  return {
    ...real,
    ContestApi: vi.fn(function ContestApi(this: unknown, client: { __api: ContestApi }) {
      return client.__api;
    }),
  };
});

function setup(account: WhoAmI, api: ReturnType<typeof fakeApi> = fakeApi()) {
  const client = { ...(fakeClient({ me: async () => account }) as Record<string, unknown>), __api: api } as unknown as ConsoleClient;
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const view = render(
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <ContestsPanel client={client} />
      </ToastProvider>
    </QueryClientProvider>,
  );
  return { api, client, view };
}

const as = (role: Role, options: Parameters<typeof who>[1] = {}) => who(role, options);

describe("who may do what", () => {
  it("reads the account's permissions, and what waits on two-step sign-in", () => {
    const owner = canOf(as("owner"));
    expect(owner.publish).toBe("yes");
    expect(owner.decide).toBe("yes");
    const oneStep = canOf(as("owner", { oneStep: true }));
    expect(oneStep.publish).toBe("two-step");
    expect(oneStep.evidence).toBe("two-step");
    expect(oneStep.edit).toBe("yes");
    const invigilator = canOf(as("invigilator"));
    expect(invigilator.void).toBe(false);
    expect(invigilator.review).toBe(false);
    expect(invigilator.intervene).toBe(true);
    expect(allowedOf({ ...as("owner", { oneStep: true }), twoStepOn: true }, "content:publish")).toBe("sign-in-again");
  });

  it("says times in IST", () => {
    expect(ist("2027-01-10T04:30:00.000Z", "clock")).toMatch(/10:00\sam/i);
  });
});

describe("the list (A1)", () => {
  it("lists contests by state, with counts, and opens one", async () => {
    const live = contest({ id: "c2", slug: "weekly-2", title: "Weekly Round 2", state: "live" });
    const api = fakeApi({ list: async () => [summary(contest()), summary(live, { openCases: 2 }), summary(contest({ id: "c3", title: "Old one", state: "published" }))] });
    setup(as("owner"), api);
    const table = await screen.findByRole("region", { name: "Contests table" });
    expect(within(table).getAllByRole("row")).toHaveLength(4);
    await userEvent.click(screen.getByRole("tab", { name: /Live 1/ }));
    expect(screen.getByText("Weekly Round 2")).toBeInTheDocument();
    expect(screen.queryByText("Old one")).toBeNull();
    expect(screen.getByText("2 open cases")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Open Weekly Round 2" }));
    expect(api.get).toHaveBeenCalledWith("c2");
  });

  it("offers no new contest to an invigilator", async () => {
    setup(as("invigilator"), fakeApi({ list: async () => [] }));
    expect(await screen.findByText(/No proctored contests yet/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "New contest" })).toBeNull();
  });

  it("says when the list cannot load, and tries again", async () => {
    const list = vi.fn().mockRejectedValueOnce(new ConsoleError(500, "internal")).mockResolvedValue([]);
    setup(as("owner"), fakeApi({ list: list as never }));
    expect(await screen.findByText("Could not load the contests.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByText(/No proctored contests yet/)).toBeInTheDocument();
  });

  it("has nothing axe calls serious", async () => {
    const { view } = setup(as("owner"), fakeApi({ list: async () => [summary(contest()), summary(contest({ id: "c2", state: "live" }))] }));
    await screen.findByRole("region", { name: "Contests table" });
    expect(await violations(view.container)).toEqual([]);
  });
});

async function openContest(role: Role, api = fakeApi(), options: Parameters<typeof who>[1] = {}) {
  const made = setup(as(role, options), api);
  await userEvent.click(await screen.findByRole("button", { name: "Open Weekly Round 1" }));
  await screen.findByRole("tablist", { name: "Weekly Round 1: pages" });
  return made;
}

const pages = () => within(screen.getByRole("tablist", { name: "Weekly Round 1: pages" }));

describe("a contest (A3)", () => {
  it("gives an invigilator the wall, not review or downloads", async () => {
    await openContest("invigilator");
    expect(pages().getByRole("tab", { name: "Live" })).toBeInTheDocument();
    expect(pages().queryByRole("tab", { name: "Review" })).toBeNull();
    expect(pages().queryByRole("tab", { name: "Downloads" })).toBeNull();
  });

  it("gives a reviewer review and downloads", async () => {
    await openContest("reviewer");
    expect(pages().getByRole("tab", { name: "Review" })).toBeInTheDocument();
    expect(pages().getByRole("tab", { name: "Downloads" })).toBeInTheDocument();
  });

  it("gives a content editor neither the wall nor review", async () => {
    await openContest("content_editor");
    expect(pages().queryByRole("tab", { name: "Live" })).toBeNull();
    expect(pages().queryByRole("tab", { name: "Review" })).toBeNull();
  });

  it("shows where the contest stands, what scheduling still needs, and its problems", async () => {
    await openContest("owner");
    expect(screen.getByRole("list", { name: "The contest's timeline" })).toBeInTheDocument();
    expect(screen.getByText("The start must be at least 30 minutes away")).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "Grid Paths" })).toBeInTheDocument();
    expect(screen.getByText("1 to do")).toBeInTheDocument();
  });

  it("says why scheduling was refused, item by item", async () => {
    const api = fakeApi({
      schedule: async () => {
        throw new ConsoleError(409, "not_ready", [{ path: "problems_checked", message: "Problem B is not checked" }]);
      },
    });
    await openContest("owner", api);
    await userEvent.click(screen.getByRole("button", { name: "Schedule" }));
    expect(await screen.findByText("Not ready to schedule")).toBeInTheDocument();
    expect(screen.getByText("Problem B is not checked")).toBeInTheDocument();
  });

  it("names the missing reviewers", async () => {
    const api = fakeApi({
      schedule: async () => {
        throw new ConsoleError(409, "reviewers_missing");
      },
    });
    await openContest("owner", api);
    await userEvent.click(screen.getByRole("button", { name: "Schedule" }));
    expect(await screen.findByText("Not enough people to decide cases")).toBeInTheDocument();
  });

  it("keeps Schedule where it is for an owner without two-step sign-in, and says why", async () => {
    await openContest("owner", fakeApi(), { oneStep: true });
    const schedule = screen.getByRole("button", { name: /Schedule\. Needs two-step sign-in/ });
    expect(schedule).toBeDisabled();
    expect(screen.getByText("Some steps need two-step sign-in")).toBeInTheDocument();
  });

  it("postpones a scheduled contest, with minutes and a reason", async () => {
    const scheduled = contest({ state: "scheduled" });
    const api = fakeApi({ get: async () => scheduled, list: async () => [summary(scheduled)] });
    await openContest("owner", api);
    await userEvent.click(screen.getByRole("button", { name: "Postpone…" }));
    const dialog = screen.getByRole("dialog", { name: "Postpone the start" });
    await userEvent.clear(within(dialog).getByLabelText("Minutes later"));
    await userEvent.type(within(dialog).getByLabelText("Minutes later"), "45");
    await userEvent.type(within(dialog).getByLabelText("Reason"), "Judge moving to bigger machines");
    await userEvent.click(within(dialog).getByRole("button", { name: "Postpone" }));
    await waitFor(() => expect(api.postpone).toHaveBeenCalledWith("c1", 45, "Judge moving to bigger machines"));
  });

  it("sends a list-contest's invitations again, and says how many went", async () => {
    const scheduled = contest({ state: "scheduled", eligibility: { kind: "list", emails: ["a@x.in", "b@x.in"] } });
    const api = fakeApi({ get: async () => scheduled, list: async () => [summary(scheduled)], sendInvites: async () => ({ sent: 2, failed: 0, mailer: true }) });
    await openContest("owner", api);
    expect(screen.getByText(/Only the 2 addresses on its list see it/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Send invitations again" }));
    await waitFor(() => expect(api.sendInvites).toHaveBeenCalledWith("c1"));
    expect((await screen.findAllByText("Invitations sent 2, failed 0.")).length).toBeGreaterThan(0);
  });

  it("ends a live contest early only with a reason", async () => {
    const live = contest({ state: "live" });
    const api = fakeApi({ get: async () => live, list: async () => [summary(live)] });
    await openContest("owner", api);
    await userEvent.click(screen.getByRole("button", { name: "End now…" }));
    const dialog = screen.getByRole("dialog", { name: "End the contest now" });
    expect(within(dialog).getByRole("button", { name: "End now" })).toBeDisabled();
    await userEvent.type(within(dialog).getByLabelText("Reason"), "Problem B leaked");
    await userEvent.click(within(dialog).getByRole("button", { name: "End now" }));
    await waitFor(() => expect(api.end).toHaveBeenCalledWith("c1", "Problem B leaked"));
  });

  it("has nothing axe calls serious", async () => {
    const { view } = await openContest("owner");
    expect(await violations(view.container)).toEqual([]);
  });
});

describe("registrations (A4)", () => {
  it("lists who registered, with their check, age and address; an invigilator opens but never disqualifies", async () => {
    await openContest("invigilator");
    await userEvent.click(pages().getByRole("tab", { name: "Registrations" }));
    const table = await screen.findByRole("region", { name: "Registrations table" });
    expect(within(table).getByText("ravi_k")).toBeInTheDocument();
    expect(within(table).getByText("203.0.113.7")).toBeInTheDocument();
    expect(within(table).getByText("Under 18 · guardian agreed")).toBeInTheDocument();
    expect(within(table).getByRole("button", { name: "Open ravi_k" })).toBeInTheDocument();
    expect(within(table).queryByRole("button", { name: "More actions for ravi_k" })).toBeNull();
  });

  it("lets a reviewer disqualify, with a reason", async () => {
    const api = fakeApi();
    await openContest("reviewer", api);
    await userEvent.click(pages().getByRole("tab", { name: "Registrations" }));
    await userEvent.click(await screen.findByRole("button", { name: "More actions for ravi_k" }));
    await userEvent.click(screen.getByRole("menuitem", { name: /Disqualify/ }));
    const dialog = screen.getByRole("dialog", { name: "Disqualify ravi_k" });
    await userEvent.type(within(dialog).getByLabelText("Reason"), "The same person registered twice");
    await userEvent.click(within(dialog).getByRole("button", { name: "Disqualify" }));
    await waitFor(() => expect(api.disqualify).toHaveBeenCalledWith("c1", "r1", "The same person registered twice"));
  });

  it("lets those who disqualify let a learner ask a guardian again, once refused, beside where that is said", async () => {
    const list = { ...registrations, registrations: registrations.registrations.map((r) => (r.id === "r2" ? { ...r, guardian: "refused" as const, guardianAskAgain: false } : r)) };
    const api = fakeApi({ registrations: vi.fn(async () => list) });
    const { view } = await openContest("invigilator", api);
    await userEvent.click(pages().getByRole("tab", { name: "Registrations" }));
    expect(await screen.findByText("Under 18 · guardian refused")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /ask a guardian again/ })).toBeNull();
    view.unmount();
    await openContest("reviewer", api);
    await userEvent.click(pages().getByRole("tab", { name: "Registrations" }));
    const asked = vi.spyOn(window, "confirm").mockReturnValueOnce(false).mockReturnValue(true);
    const button = await screen.findByRole("button", { name: "Let meena ask a guardian again" });
    await userEvent.click(button);
    expect(api.letGuardianBeAsked).not.toHaveBeenCalled();
    list.registrations[1] = { ...list.registrations[1]!, guardianAskAgain: true };
    await userEvent.click(button);
    await waitFor(() => expect(api.letGuardianBeAsked).toHaveBeenCalledWith("c1", "r2"));
    expect(await screen.findByText("May ask once more")).toBeInTheDocument();
    asked.mockRestore();
  });

  it("opens a candidate's record from a registration", async () => {
    const api = fakeApi();
    await openContest("invigilator", api);
    await userEvent.click(pages().getByRole("tab", { name: "Registrations" }));
    await userEvent.click(await screen.findByRole("button", { name: "Open ravi_k" }));
    expect(await screen.findByRole("dialog", { name: "Candidate: ravi_k" })).toBeInTheDocument();
    expect(api.candidate).toHaveBeenCalledWith("c1", "a1");
  });
});

// --- in the console (lane C0b's tests, kept) ---------------------------------------------------------------------------------

const dashboard: Dashboard = {
  sittings: [],
  activity: [],
  setup: { exams: 0, bankQuestions: 0, scheduled: 0, invited: 0, staff: 1, privacyNotice: true },
};

function renderApp(me: WhoAmI) {
  const client = {
    me: vi.fn(async () => me),
    signOut: vi.fn(async () => undefined),
    listExams: vi.fn(async () => []),
    dashboard: vi.fn(async () => dashboard),
    __api: fakeApi({ list: async () => [] }),
  } as unknown as ConsoleClient;
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <App client={client} />
    </QueryClientProvider>,
  );
}

describe("the Contests section in the console", () => {
  it("is in the sidebar for an invigilator, and opens on its own page", async () => {
    renderApp(as("invigilator"));
    const nav = await screen.findByRole("navigation", { name: "Account" });
    await userEvent.click(await within(nav).findByRole("button", { name: "Contests" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Contests" })).toBeInTheDocument();
    const section = await screen.findByRole("region", { name: "Contests" });
    expect(await within(section).findByText(/No proctored contests yet/)).toBeInTheDocument();
  });

  it("is in the sidebar for a content editor, who sets contests up from it", async () => {
    renderApp(as("content_editor"));
    const nav = await screen.findByRole("navigation", { name: "Account" });
    await userEvent.click(await within(nav).findByRole("button", { name: "Contests" }));
    // In the page's header, and in the empty list's own call to action.
    expect(await screen.findAllByRole("button", { name: "New contest" })).toHaveLength(2);
  });

  it("is not there for a recruiter, who runs hiring and has no contest:read", async () => {
    renderApp({ ...as("viewer"), role: "recruiter", permissions: ["exam:read", "exam:write", "attempt:start", "attempt:read", "attempt:review", "attempt:extend"] });
    const nav = await screen.findByRole("navigation", { name: "Account" });
    await within(nav).findByRole("button", { name: "Home" });
    expect(within(nav).queryByRole("button", { name: "Contests" })).toBeNull();
  });
});
