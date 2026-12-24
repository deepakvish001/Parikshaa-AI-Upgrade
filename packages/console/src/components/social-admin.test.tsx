import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import type { BoardMemberRow, ModeratedPost } from "@parikshaa/core/browser";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import type { Allowed } from "./content-kit.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";
import { LeaderboardAdmin } from "./LeaderboardAdmin.tsx";
import { Moderation } from "./Moderation.tsx";
import { ReportsWaiting } from "./ReportsWaiting.tsx";

// Whole pages walked with axe over them: seconds each on a busy machine (contest/testing.tsx in the web app says the same).
vi.setConfig({ testTimeout: 30_000 });

/** The leaderboard's and the moderators' pages (TP2-PLAN §12.5, §12.7) against a stub of the console's client. axe as in PeerSolutions.test.tsx. */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const SETTINGS = { minMembers: 10, readOnly: false, houseRules: "Be kind.", version: 2, updatedBy: "Mo", updatedAt: "2026-12-20T00:00:00Z", leaderboardOn: true, achievementsOn: true, discussionOn: false, site: "nit" };
const member = (learnerId: string, name: string, change: Partial<BoardMemberRow> = {}): BoardMemberRow => ({ learnerId, name, learner: "Asha Rao", points: 41, joinedAt: "2026-12-10T10:00:00.000Z", state: "shown", hiddenBy: null, hiddenReason: null, renameAsked: false, ...change });
const POST: ModeratedPost = {
  id: "p1", kind: "problem", slug: "two-sum", title: "Two sum", threadId: "p1", isReply: false, author: { learnerId: "l1", name: "Asha Rao", team: false }, body: "<b>Call</b> me **now**", state: "held", spoiler: false,
  hiddenBy: null, hiddenReason: null, likes: 0, replies: 1, createdAt: "2026-12-20T10:00:00.000Z", editedAt: null,
  reports: [{ reason: "personal_details", note: "A phone number", at: "2026-12-21T10:00:00.000Z", open: true }, { reason: "rude", note: "", at: "2026-12-19T10:00:00.000Z", open: false }],
};

type Answer = (body: unknown, url: URL) => unknown;
/** The staff routes by method and path; what was sent is in `sent`. */
function stub(routes: Record<string, Answer>) {
  const sent: { readonly call: string; readonly body: unknown }[] = [];
  const all: Record<string, Answer> = {
    "GET /practice-admin/social/settings": () => SETTINGS,
    "GET /practice-admin/discussion/summary": () => ({ on: true, open: 1, held: 1, oldestAt: "2026-12-21T10:00:00.000Z", writeUps: { open: 0, oldestAt: null }, stories: { open: 0, oldestAt: null } }),
    "GET /practice-admin/discussion": (_, url) => ({ posts: url.searchParams.get("view") === "all" ? [] : [POST], next: null }),
    "GET /practice-admin/discussion/posts/p1": () => ({ post: POST, thread: [POST, { ...POST, id: "p2", isReply: true, body: "A reply", state: "up", reports: [] }], mutes: [] }),
    "GET /practice-admin/discussion/mutes": () => ({ mutes: [{ id: "m1", learnerId: "l1", name: "Asha Rao", reason: "Rude replies, again.", startsAt: "2026-12-20T00:00:00Z", endsAt: "2026-12-27T00:00:00Z", by: "Mo" }] }),
    "GET /practice-admin/board/members": () => ({ members: [member("l1", "Night Owl"), member("l2", "Rude Name", { state: "hidden", hiddenBy: "Mo", hiddenReason: "The name is rude." })], next: null }),
    ...routes,
  };
  const request = vi.fn(async (path: string, init?: RequestInit) => {
    const url = new URL(path, "http://x");
    const call = `${init?.method ?? "GET"} ${url.pathname}`;
    const body = init?.body === undefined ? undefined : (JSON.parse(String(init.body)) as unknown);
    if (init?.method !== undefined) sent.push({ call, body });
    const answer = all[call];
    if (answer === undefined) return { ok: true };
    return answer(body, url);
  });
  return { client: { request } as unknown as ConsoleClient, request, sent };
}
const show = (Page: (props: LaneTabProps) => React.ReactNode, client: ConsoleClient, moderate: Allowed = "yes") =>
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <Page client={client} can={{ desk: { moderate, fulfil: "no", support: "no" } } as unknown as LaneTabProps["can"]} />
    </QueryClientProvider>,
  );

describe("who opens the moderators' pages", () => {
  it.each([["two-step", /needs two-step sign-in/], ["sign-in-again", /needs a sign-in with your code/], ["email", /Confirm your email address first/], ["no", /Only a Moderator or the Owner/]] as const)("says what is missing: %s", (allowed, text) => {
    for (const Page of [LeaderboardAdmin, Moderation]) {
      const { client, request } = stub({});
      const { unmount } = show(Page, client, allowed);
      expect(screen.getByText(text)).toBeInTheDocument();
      expect(request).not.toHaveBeenCalled();
      unmount();
    }
  });
});

describe("Home's line for a moderator", () => {
  const line = (answer: object, onOpen = vi.fn()) => {
    const { client, request } = stub({ "GET /practice-admin/discussion/summary": () => answer });
    return { onOpen, request, ...render(<QueryClientProvider client={new QueryClient()}><ReportsWaiting client={client} onOpen={onOpen} /></QueryClientProvider>) };
  };
  it("says how many reported posts wait and since when, and opens them", async () => {
    const { container, onOpen } = line({ on: true, open: 3, held: 1, oldestAt: new Date(Date.now() - 2 * 86_400_000).toISOString() });
    expect(await screen.findByText("3 reported posts are waiting")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(/oldest came 2 days ago/);
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Open Moderation" }));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });
  it("counts reported write-ups and new stories beside them, and without them while the discussion is off", async () => {
    const day = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString();
    const all = { on: true, open: 1, held: 0, oldestAt: day(2), writeUps: { open: 2, oldestAt: day(5) }, stories: { open: 1, oldestAt: day(1) } };
    const both = line(all);
    expect(await screen.findByText("1 reported post, 2 reported write-ups and 1 new story are waiting")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("The oldest came 5 days ago.");
    both.unmount();
    line({ ...all, on: false, writeUps: { open: 0, oldestAt: null } });
    expect(await screen.findByText("1 new story is waiting")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("The oldest came yesterday.");
  });
  it.each([["none wait", { on: true, open: 0, held: 0, oldestAt: null }], ["the discussion is off", { on: false, open: 2, held: 0, oldestAt: "2026-12-21T10:00:00.000Z" }]])("says nothing while %s", async (_, answer) => {
    const { container, request } = line(answer);
    await waitFor(() => expect(request).toHaveBeenCalled());
    await waitFor(() => expect(container).toBeEmptyDOMElement());
  });
});

describe("what else learners share", () => {
  it("is on the Moderation page: reported write-ups, stories and peer solutions, from the problems that have them", async () => {
    let stories = 1;
    const { client, sent } = stub({
      "GET /practice-admin/discussion/summary": () => ({ on: true, open: 0, held: 0, oldestAt: null, writeUps: { open: 0, oldestAt: null }, stories: { open: stories, oldestAt: null } }),
      "GET /practice-admin/solutions/problems": () => ({ problems: [{ id: "p-1", slug: "two-sum", title: "Two sum", listed: 1 }] }),
      "GET /practice-admin/solutions": () => ({ solutions: [{ id: "sh-1", problem: "two-sum", learner: "Asha Rao", language: "cpp", source: "int main(){}", createdAt: "2026-12-10T10:00:00.000Z", hiddenAt: null, hiddenBy: null }] }),
    });
    const decideStory = vi.fn(async () => void (stories = 0));
    Object.assign(client, { flaggedExperiences: async () => [], stories: async () => [{ id: "st-1", company: "Acme", role: "SDE", authorName: "Asha", story: "It went well.", status: "pending" }], decideStory });
    const { container } = show(Moderation, client);
    await userEvent.click(await screen.findByRole("tab", { name: "Interview write-ups" }));
    expect(await screen.findByText("No write-up is reported.")).toBeInTheDocument();
    await userEvent.click(await screen.findByRole("tab", { name: "Success stories (1)" }));
    await userEvent.click(await screen.findByRole("button", { name: "Don't publish" }));
    await waitFor(() => expect(decideStory).toHaveBeenCalledWith("st-1", "rejected"));
    expect(await screen.findByRole("tab", { name: "Success stories" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("tab", { name: "Peer solutions" }));
    await userEvent.click(await screen.findByRole("button", { name: /Two sum/ }));
    await userEvent.click(await screen.findByRole("button", { name: "Hide: Asha Rao's solution" }));
    expect(await violations(container)).toEqual([]);
    const dialog = screen.getByRole("dialog", { name: "Hide this solution" });
    await userEvent.type(within(dialog).getByLabelText("Reason"), "Copied from another site.");
    await userEvent.click(within(dialog).getByRole("button", { name: /Hide/ }));
    await waitFor(() => expect(sent).toEqual([{ call: "PUT /practice-admin/solutions/sh-1", body: { hidden: true, reason: "Copied from another site." } }]));
  });

  it("lists the profiles learners opened, and hides and shows one again", async () => {
    let hiddenAt: string | null = null;
    const { client, sent } = stub({
      "GET /practice-admin/space/profiles": () => ({ profiles: [{ learnerId: "l-1", username: "asha-codes", name: "Asha Rao", openedAt: "2026-12-10T10:00:00.000Z", views: 12, hiddenAt, hiddenReason: hiddenAt === null ? "" : "Someone else's photo" }] }),
      "POST /practice-admin/space/profiles/l-1/hide": () => {
        hiddenAt = hiddenAt === null ? "2026-12-20T10:00:00.000Z" : null;
        return { ok: true };
      },
    });
    const { container } = show(Moderation, client);
    await userEvent.click(await screen.findByRole("tab", { name: "Open profiles" }));
    await userEvent.click(await screen.findByRole("button", { name: "Hide Asha Rao's profile" }));
    expect(await violations(container)).toEqual([]);
    const form = screen.getByRole("form", { name: "Hide Asha Rao's profile" });
    await userEvent.type(within(form).getByLabelText(/Why Asha Rao's profile is hidden/), "Someone else's photo");
    await userEvent.click(within(form).getByRole("button", { name: "Hide the profile" }));
    await userEvent.click(await screen.findByRole("button", { name: "Show again: Asha Rao's profile" }));
    expect(await screen.findByRole("button", { name: "Hide Asha Rao's profile" })).toBeInTheDocument();
    expect(sent.map((s) => [s.call, s.body])).toEqual([
      ["POST /practice-admin/space/profiles/l-1/hide", { hidden: true, reason: "Someone else's photo" }],
      ["POST /practice-admin/space/profiles/l-1/hide", { hidden: false, reason: "" }],
    ]);
  });

  it("says when peer solutions are off, or cannot be read", async () => {
    const { client } = stub({
      "GET /practice-admin/solutions/problems": () => {
        throw new ConsoleError(403, "off", [], "Peer solutions are not open on this site");
      },
    });
    show(Moderation, client);
    await userEvent.click(await screen.findByRole("tab", { name: "Peer solutions" }));
    expect(await screen.findByText(/Peer solutions are off in Learn settings/)).toBeInTheDocument();
  });
});

describe("LeaderboardAdmin", () => {
  it("says that learners cannot open it while the Achievements page is off", async () => {
    show(LeaderboardAdmin, stub({ "GET /practice-admin/social/settings": () => ({ ...SETTINGS, achievementsOn: false }) }).client);
    expect(await screen.findByText(/Learners cannot open it yet: the Achievements page is off/)).toBeInTheDocument();
  });

  it("lists members by both names, finds one, and hides, shows and asks for a name", async () => {
    const { client, sent, request } = stub({});
    const { container } = show(LeaderboardAdmin, client);
    const table = await screen.findByRole("table");
    expect(within(table).getAllByRole("row")).toHaveLength(3);
    expect(within(table).getByText("Mo: The name is rude.")).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);

    await userEvent.click(screen.getByRole("button", { name: "Hide: Night Owl" }));
    const dialog = screen.getByRole("dialog", { name: "Hide from the leaderboard" });
    expect(await violations(dialog)).toEqual([]);
    expect(within(dialog).getByRole("button", { name: "Hide" })).toBeDisabled();
    await userEvent.type(within(dialog).getByLabelText(/Reason/), "The name is not kind.");
    await userEvent.click(within(dialog).getByRole("button", { name: "Hide" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await userEvent.click(screen.getByRole("button", { name: "Show again: Rude Name" }));
    await userEvent.click(await screen.findByRole("button", { name: "Ask for a new name: Night Owl" }));
    await waitFor(() => expect(sent.map((s) => s.call)).toEqual(["POST /practice-admin/board/members/l1/hide", "POST /practice-admin/board/members/l2/show", "POST /practice-admin/board/members/l1/rename"]));
    expect(sent[0]!.body).toEqual({ reason: "The name is not kind." });

    await userEvent.type(screen.getByRole("searchbox"), "owl");
    await waitFor(() => expect(request).toHaveBeenCalledWith("/practice-admin/board/members?q=owl"));
  });

  it("saves the smallest group, checked first, and says when someone else saved", async () => {
    const { client, sent } = stub({
      "PUT /practice-admin/social/settings": () => {
        throw new ConsoleError(409, "stale", [], "Someone else saved these settings. Reload and try again.");
      },
    });
    show(LeaderboardAdmin, client);
    const min = await screen.findByLabelText(/Name nobody until/);
    await userEvent.clear(min);
    await userEvent.type(min, "2");
    expect(screen.getByText("A whole number from 3 to 1000.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Save settings" })).toBeDisabled();
    await userEvent.type(min, "5");
    await userEvent.click(screen.getByRole("button", { name: "Save settings" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Someone else saved these settings");
    expect(sent[0]!.body).toEqual({ minMembers: 25, readOnly: false, houseRules: "Be kind.", version: 2 });
  });

  it("is empty, or failed with another try", async () => {
    const empty = stub({ "GET /practice-admin/board/members": () => ({ members: [], next: null }) });
    const { unmount } = show(LeaderboardAdmin, empty.client);
    expect(await screen.findByText("Nobody has joined the leaderboard yet.")).toBeInTheDocument();
    unmount();
    const broken = stub({
      "GET /practice-admin/board/members": () => {
        throw new ConsoleError(500, "internal");
      },
    });
    show(LeaderboardAdmin, broken.client);
    expect(await screen.findByRole("button", { name: "Try again" })).toBeInTheDocument();
  });
});

describe("Moderation", () => {
  it("shows a reported post as it was typed, with its open reports, and keeps it", async () => {
    const { client, sent } = stub({});
    const { container } = show(Moderation, client);
    const card = await screen.findByRole("article", { name: "Post by Asha Rao on Two sum" });
    expect(card).toHaveTextContent("<b>Call</b> me **now**");
    expect(within(card).getByRole("list", { name: "Reports" })).toHaveTextContent("Personal details: A phone number");
    expect(within(card).queryByText("Rude or hurtful")).toBeNull();
    expect(within(card).getByRole("link", { name: "Open in Learn" })).toHaveAttribute("href", "/practice/nit/problems/two-sum?tab=discussion&post=p1");
    expect(screen.getByRole("tab", { name: "Reported (1)" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/Learners do not see it/)).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    await userEvent.click(within(card).getByRole("button", { name: "Keep" }));
    await waitFor(() => expect(sent.map((s) => s.call)).toEqual(["POST /practice-admin/discussion/posts/p1/keep"]));
    await userEvent.click(within(card).getByRole("button", { name: "Whole thread" }));
    expect(await within(card).findByText("A reply")).toBeInTheDocument();
  });

  it("hides with a reason, mutes for some days, marks a solution and replies", async () => {
    const { client, sent } = stub({});
    show(Moderation, client);
    const card = await screen.findByRole("article", { name: "Post by Asha Rao on Two sum" });
    await userEvent.click(within(card).getByRole("button", { name: "Hide" }));
    await userEvent.type(screen.getByLabelText(/Reason/), "It has a phone number.");
    await userEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Hide" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await userEvent.click(within(card).getByRole("button", { name: "Mute the author" }));
    const mute = screen.getByRole("dialog", { name: "Mute Asha Rao" });
    await userEvent.click(within(mute).getByRole("radio", { name: "30 days" }));
    await userEvent.type(within(mute).getByLabelText(/Reason/), "Numbers, again and again.");
    await userEvent.click(within(mute).getByRole("button", { name: "Mute" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await userEvent.click(within(card).getByRole("button", { name: "Mark as a solution" }));
    await userEvent.click(within(card).getByRole("button", { name: "Reply" }));
    await userEvent.type(within(card).getByLabelText(/Your reply/), "See the editorial.");
    await userEvent.click(within(card).getByRole("button", { name: "Post reply" }));
    await waitFor(() =>
      expect(sent).toEqual([
        { call: "POST /practice-admin/discussion/posts/p1/hide", body: { reason: "It has a phone number." } },
        { call: "POST /practice-admin/discussion/mutes", body: { learnerId: "l1", days: 30, reason: "Numbers, again and again." } },
        { call: "POST /practice-admin/discussion/posts/p1/spoiler", body: { on: true } },
        { call: "POST /practice-admin/discussion/posts/p1/reply", body: { body: "See the editorial.", spoiler: false } },
      ]),
    );
  });

  it("has every post, those held, and the learners who are muted, by the keyboard too", async () => {
    const { client, sent } = stub({});
    show(Moderation, client);
    const first = await screen.findByRole("tab", { name: "Reported (1)" });
    first.focus();
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    expect(await screen.findByText("No learner has written anything yet.")).toBeInTheDocument();
    await userEvent.keyboard("{ArrowRight}");
    await userEvent.click(await screen.findByRole("button", { name: "Lift the mute on Asha Rao" }));
    await waitFor(() => expect(sent.map((s) => s.call)).toEqual(["POST /practice-admin/discussion/mutes/m1/lift"]));
  });
});
