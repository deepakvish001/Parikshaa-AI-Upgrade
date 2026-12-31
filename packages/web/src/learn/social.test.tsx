import { act, configure, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { DiscussionPage } from "@parikshaa/core/browser";
import { fakeApi, renderLearn, SESSION, type FakeApi } from "./fake-api.tsx";
import { BOARD, BOARD_ME, DISCUSSION, NO_DISCUSSION, NOT_JOINED, post, THREADS, RATING_BOARD } from "./fixtures-social.ts";

/** The leaderboard tab and the discussion on a problem and a lesson (TP2-PLAN §11.2, §11.5): each state, the keyboard, axe. */

const at = (path: string) => window.history.replaceState(null, "", `/practice/demo${path}`);
let api: FakeApi;
// Each page is a chunk of its own: the first one is slow to load on a busy machine.
configure({ asyncUtilTimeout: 5000 });

async function serious(container: Element): Promise<string[]> {
  // jsdom lays nothing out: colour and target size are the browser check's (LearnApp.test.tsx).
  const result = await axe.run(container, { rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"] });
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(" | ").slice(0, 300)}`);
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  api = fakeApi();
});
afterEach(() => vi.unstubAllGlobals());

const refuse = (error: string, message = "No") => () => ({ status: 403, body: { error, message } });

describe("the leaderboard, by points", () => {
  const board = (path = "/leaderboard") => {
    at(path);
    return renderLearn(undefined, { features: ["leaderboard"] });
  };

  it("has the top three, everyone's place, and the learner's own place", async () => {
    const { container } = board();
    const top = await screen.findByRole("list", { name: "Top three" });
    expect(within(top).getAllByRole("listitem").map((li) => li.textContent)).toEqual([expect.stringContaining("Quiet Cat"), expect.stringContaining("Blue Fox"), expect.stringContaining("Red Kite")]);
    // Two of the same points share a place.
    expect(within(top).getAllByRole("listitem")[2]).toHaveTextContent("Rank 2 Red Kite63 points");
    const table = screen.getByRole("table", { name: "Places on the leaderboard" });
    // Everyone on the page, the top three too.
    expect(within(table).getAllByRole("row").slice(1).map((r) => r.textContent)).toEqual(["1QCQuiet Cat804", "2BFBlue Fox634", "2RKRed Kite634", "4LTLime Tree443", "5NONight OwlYou414"]);
    expect(screen.getByRole("region", { name: "Your place" })).toHaveTextContent("Your place5Night Owl, 41 points, 4 days");
    expect(screen.getAllByText(/21 Dec to 27 Dec/)[0]).toBeInTheDocument();
    expect(await serious(container)).toEqual([]);
  });

  it("changes the period and the page", async () => {
    api.routes["GET /practice/demo/board"] = (url) => ({ body: { ...BOARD, period: url.searchParams.get("period"), page: Number(url.searchParams.get("page")), pages: 3 } });
    board();
    await userEvent.click(await screen.findByRole("radio", { name: "This month" }));
    await userEvent.click(await screen.findByRole("button", { name: "Next" }));
    await waitFor(() => expect(screen.getByRole("navigation", { name: "Pages of the leaderboard" })).toHaveTextContent("Page 2 / 3"));
    // Past the first page there is no top three.
    expect(screen.queryByRole("list", { name: "Top three" })).toBeNull();
  });

  it("names nobody while few have joined, and says so when nobody has points", async () => {
    api.routes["GET /practice/demo/board"] = () => ({ body: { ...BOARD, open: false, rows: [], me: { ...BOARD_ME, rank: null } } });
    const { unmount } = board();
    expect(await screen.findByText(/opens when more learners join/)).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Your place" })).toHaveTextContent("41 points");
    unmount();
    api.routes["GET /practice/demo/board"] = () => ({ body: { ...BOARD, rows: [], me: { ...BOARD_ME, rank: null, points: 0, days: 0 } } });
    board();
    expect(await screen.findByText(/Nobody has points in this period yet/)).toBeInTheDocument();
    expect(screen.getByText(/Solve a problem or finish a lesson to get on the board/)).toBeInTheDocument();
  });

  it("is joined under a typed name by one who says they are 18, and never filled in from the account", async () => {
    let me = NOT_JOINED;
    api.routes["GET /practice/demo/board"] = () => ({ body: { ...BOARD, me } });
    api.routes["PUT /practice/demo/board/me"] = () => {
      const { name } = api.calls.at(-1)!.body as { name: string };
      if (name === "Taken") return { status: 409, body: { error: "name_taken", message: "Someone on the board has that name. Choose another." } };
      me = { ...BOARD_ME, name };
      return { body: { ...BOARD, me } };
    };
    const { container } = board();
    const name = await screen.findByLabelText("Board name");
    expect(name).toHaveValue("");
    expect(await serious(container)).toEqual([]);
    await userEvent.type(name, "Taken");
    await userEvent.click(screen.getByRole("button", { name: "Join" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("18 and older");
    expect(api.calls.some((c) => c.method === "PUT")).toBe(false);
    await userEvent.click(screen.getByRole("checkbox", { name: "I am 18 or older" }));
    await userEvent.click(screen.getByRole("button", { name: "Join" }));
    expect(await screen.findByText(/Someone on the board has that name/)).toBeInTheDocument();
    await userEvent.clear(name);
    await userEvent.type(name, "Day Owl");
    await userEvent.click(screen.getByRole("button", { name: "Join" }));
    expect(await screen.findByRole("region", { name: "Your board name" })).toHaveTextContent("You appear as Day Owl");
    expect(api.calls.filter((c) => c.method === "PUT").at(-1)!.body).toEqual({ name: "Day Owl", adult: true, noticeVersion: 3 });
  });

  it("says when a place is past the last one, and holds one who left to their name for its days", async () => {
    api.routes["GET /practice/demo/board"] = () => ({ body: { ...BOARD, me: { ...BOARD_ME, rank: null, pastEnd: true } } });
    const first = board();
    expect(await screen.findByText(/first 1,000 learners, and yours is after them/)).toBeInTheDocument();
    first.unmount();
    api.routes["GET /practice/demo/board"] = () => ({ body: { ...BOARD, me: { ...NOT_JOINED, renameFrom: "2027-01-22T06:00:00.000Z" } } });
    board();
    expect(await screen.findByText(/you can come back only under that name/)).toHaveTextContent("22 January");
  });

  it("is left after asking", async () => {
    let me = BOARD_ME;
    api.routes["GET /practice/demo/board"] = () => ({ body: { ...BOARD, me } });
    api.routes["DELETE /practice/demo/board/me"] = () => {
      me = NOT_JOINED;
      return { status: 204, body: null };
    };
    board();
    await userEvent.click(await screen.findByRole("button", { name: "Leave the leaderboard" }));
    const dialog = screen.getByRole("dialog", { name: "Leave the leaderboard" });
    await userEvent.click(within(dialog).getByRole("button", { name: "Leave" }));
    expect(await screen.findByRole("heading", { name: "Join the leaderboard" })).toBeInTheDocument();
  });

  it("tells one who is hidden why, one under 18 that they cannot join, and a visitor to sign in", async () => {
    api.routes["GET /practice/demo/board"] = () => ({ body: { ...BOARD, me: { ...BOARD_ME, rank: null, hiddenReason: "The name is rude to others." } } });
    const first = board();
    expect(await screen.findByText("Your name is hidden: The name is rude to others.")).toBeInTheDocument();
    first.unmount();
    api.routes["GET /practice/demo/board"] = () => ({ body: { ...BOARD, me: { ...NOT_JOINED, ageLocked: true } } });
    const second = board();
    expect(await screen.findByText("Learners under 18 cannot join the leaderboard.")).toBeInTheDocument();
    expect(screen.queryByLabelText("Board name")).toBeNull();
    second.unmount();
    localStorage.clear();
    board();
    expect(await screen.findByRole("heading", { name: "Sign in to see the leaderboard" })).toBeInTheDocument();
  });

  it("offers another try when it does not load, and has no place in the menu while it is off", async () => {
    api.routes["GET /practice/demo/board"] = () => ({ status: 500, body: { error: "internal" } });
    const { unmount } = board();
    expect(await screen.findByRole("button", { name: /Try again/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Leaderboard" })).toHaveAttribute("aria-current", "page");
    unmount();
    at("/notes");
    renderLearn();
    expect(await screen.findByRole("link", { name: "Contests" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Leaderboard" })).toBeNull();
  });

  it("is where its old address, a tab of Achievements, leads", async () => {
    board("/achievements/leaderboard");
    expect(await screen.findByRole("heading", { level: 1, name: "Leaderboard" })).toBeInTheDocument();
    expect(window.location.pathname).toBe("/practice/demo/leaderboard");
  });
});

describe("the leaderboard, by contest rating", () => {
  const open = () => {
    at("/leaderboard");
    return renderLearn(undefined, { features: ["leaderboard", "contestRating"] });
  };
  const asked = () => api.calls.filter((c) => c.path.endsWith("/board/rating")).length;

  it("has the first three, everyone with their title, my rank and how many hold each title", async () => {
    const { container } = open();
    const top = await screen.findByRole("list", { name: "Top three" });
    expect(within(top).getAllByRole("listitem").map((li) => li.textContent)).toEqual([expect.stringContaining("Quiet Cat"), expect.stringContaining("Blue Fox"), expect.stringContaining("Red Kite")]);
    const table = screen.getByRole("table", { name: "Learners by contest rating" });
    expect(within(table).getAllByRole("columnheader").map((th) => th.textContent)).toEqual(["Rank", "Name", "Title", "Rating", "Last round", "Rounds"]);
    expect(within(table).getAllByRole("row").at(-1)).toHaveTextContent(/Night OwlYouCoder1533.*41.*2$/);
    const mine = screen.getByRole("region", { name: "Your rank" });
    expect(mine).toHaveTextContent("5of 5 people. Rating 1533.");
    expect(mine).toHaveTextContent("Coder, 67 more to Expert");
    const titles = within(screen.getByRole("region", { name: "Titles" })).getAllByRole("listitem");
    expect(titles[0]).toHaveTextContent("Grandmaster2200+1 here");
    expect(titles.at(-1)).toHaveTextContent("Newbieto 11990 here");
    // The other board is a press away.
    await userEvent.click(screen.getByRole("radio", { name: "Points" }));
    expect(await screen.findByRole("table", { name: "Places on the leaderboard" })).toBeInTheDocument();
    expect(await serious(container)).toEqual([]);
  });

  it("is searched by name and title, and goes to my own row", async () => {
    const seen: string[] = [];
    api.routes["GET /practice/demo/board/rating"] = (url) => {
      seen.push(`${url.searchParams.get("page")}|${url.searchParams.get("q") ?? ""}|${url.searchParams.get("title") ?? ""}`);
      const q = url.searchParams.get("q") ?? "";
      const rows = q === "zzz" ? [] : RATING_BOARD.rows;
      return { body: { ...RATING_BOARD, rows, found: rows.length, page: Number(url.searchParams.get("page") ?? 1), pages: 3, me: { ...RATING_BOARD.me, page: 3 } } };
    };
    const scrolled = vi.fn();
    Element.prototype.scrollIntoView = scrolled;
    open();
    await userEvent.type(await screen.findByRole("searchbox", { name: "Search a name" }), "zzz");
    expect(await screen.findByText("No one here by that name or title.")).toBeInTheDocument();
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Title" }), "Expert");
    await waitFor(() => expect(seen).toContain("1|zzz|Expert"));
    await userEvent.click(screen.getByRole("button", { name: "Go to me" }));
    await waitFor(() => expect(scrolled).toHaveBeenCalled());
    expect(seen.at(-1)).toBe("3||");
    expect(screen.getByRole("navigation", { name: "Pages of the leaderboard" })).toHaveTextContent("Page 3 / 3");
  });

  it("asks one who joined before ratings were on the board first, and shows theirs once they say yes", async () => {
    let me = { ...BOARD_ME, ratingShown: false };
    api.routes["GET /practice/demo/board"] = () => ({ body: { ...BOARD, me } });
    api.routes["GET /practice/demo/board/rating"] = () => ({ body: { ...RATING_BOARD, me: { ...RATING_BOARD.me, shown: me.ratingShown, rank: me.ratingShown ? 5 : null, page: me.ratingShown ? 1 : null } } });
    api.routes["PUT /practice/demo/board/me"] = () => {
      me = BOARD_ME;
      return { body: { ...BOARD, me } };
    };
    open();
    const mine = await screen.findByRole("region", { name: "Your rating" });
    expect(mine).toHaveTextContent("Others do not see your rating.");
    expect(screen.queryByRole("button", { name: "Go to me" })).toBeNull();
    await userEvent.click(await screen.findByRole("button", { name: "Yes, show it" }));
    expect(await screen.findByRole("region", { name: "Your rank" })).toBeInTheDocument();
    expect(api.calls.filter((c) => c.method === "PUT").map((c) => c.body)).toEqual([{ name: "Night Owl", adult: true, noticeVersion: 3 }]);
    expect(screen.queryByRole("button", { name: "Yes, show it" })).toBeNull();
    expect(asked()).toBeGreaterThan(1);
  });

  it("names nobody while few are on it, and says how one gets a rating", async () => {
    api.routes["GET /practice/demo/board/rating"] = () => ({ body: { ...RATING_BOARD, open: false, people: 2, top: [], rows: [], found: 0, titles: [], me: { ...RATING_BOARD.me, rating: null, title: "Unrated", contests: 0, rank: null, page: null, next: null } } });
    open();
    expect(await screen.findByText(/^The board opens when more learners join/)).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Your rank" })).toHaveTextContent("You have no rating yet.");
    expect(screen.queryByRole("table")).toBeNull();
  });
});

describe("a problem's discussion", () => {
  const open = async (path = "/problems/two-sum?tab=discussion") => {
    at(path);
    const view = renderLearn(undefined, { features: ["discussion"] });
    await screen.findByRole("tab", { name: "Discussion" });
    return view;
  };
  const talk = (page: Partial<DiscussionPage>) => (api.routes["GET /practice/demo/discussion/problem/two-sum"] = () => ({ body: { ...DISCUSSION, ...page } }));
  const posted = () => api.calls.filter((c) => c.method === "POST" && c.path.includes("/discussion/"));

  it("opens from the tab, with threads, replies, a kept-back solution and a deleted post's place", async () => {
    at("/problems/two-sum");
    const { container } = renderLearn(undefined, { features: ["discussion"] });
    await userEvent.click(await screen.findByRole("tab", { name: "Discussion" }));
    const thread = (await screen.findAllByRole("article", { name: /^Thread by Learner 1: / }))[0]!;
    expect(thread).toHaveTextContent("Why does the map come first?");
    expect(within(thread).getByText("Team")).toBeInTheDocument();
    expect(screen.getByText(/This post has a solution. Solve the problem, or try it three times/)).toBeInTheDocument();
    expect(screen.getByText("Deleted by its author")).toBeInTheDocument();
    expect(screen.getByText("2 threads")).toBeInTheDocument();
    expect(await serious(container.querySelector(".lb-talk")!)).toEqual([]);
    // The rest of a thread's replies, on asking.
    await userEvent.click(within(thread).getByRole("button", { name: "Show 1 more reply" }));
    expect(await within(thread).findByText("One more.")).toBeInTheDocument();
  });

  it("is written with a preview, a tick for code, and one key for one press until it is posted", async () => {
    await open();
    const box = await screen.findByLabelText("Ask or share something");
    await userEvent.click(box);
    await userEvent.paste("Look:\n```\nx\n```");
    expect(screen.getByRole("checkbox", { name: "This gives away a solution" })).toBeChecked();
    await userEvent.click(screen.getByRole("radio", { name: "Preview" }));
    await userEvent.click(screen.getByRole("radio", { name: "Write" }));
    await userEvent.click(screen.getByRole("checkbox", { name: "This gives away a solution" }));
    api.routes["POST /practice/demo/discussion/problem/two-sum"] = () => ({ status: 500, body: { error: "internal" } });
    await userEvent.click(screen.getByRole("button", { name: "Post" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Your words are still here");
    api.routes["POST /practice/demo/discussion/problem/two-sum"] = () => ({ status: 201, body: post("t9", "Look:") });
    talk({ threads: [{ ...post("t9", "Look:", { mine: true, canEdit: true }), replies: [], moreReplies: 0 }, ...THREADS] });
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    await waitFor(() => expect(box).toHaveValue(""));
    const [one, two] = posted().map((c) => c.body as { clientKey: string; spoiler: boolean; parentId: null; asProfile: boolean });
    expect(two).toMatchObject({ spoiler: false, parentId: null, asProfile: false });
    expect(one!.clientKey).toBe(two!.clientKey);
    await waitFor(() => expect(document.activeElement?.id).toBe("post-t9"));
    expect(screen.getByRole("status")).toHaveTextContent("Posted.");
  });

  it("takes the focus to a new post that is drawn a few frames after it was read", async () => {
    await open();
    const box = await screen.findByLabelText("Ask or share something");
    await userEvent.click(box);
    await userEvent.paste("Look here");
    api.routes["POST /practice/demo/discussion/problem/two-sum"] = () => ({ status: 201, body: post("t9", "Look here") });
    talk({ threads: [{ ...post("t9", "Look here", { mine: true, canEdit: true }), replies: [], moreReplies: 0 }, ...THREADS] });
    const find = document.getElementById.bind(document);
    let early = 3;
    const spy = vi.spyOn(document, "getElementById").mockImplementation((id) => (id === "post-t9" && early-- > 0 ? null : find(id)));
    await userEvent.click(screen.getByRole("button", { name: "Post" }));
    await waitFor(() => expect(document.activeElement?.id).toBe("post-t9"), { timeout: 2000 });
    spy.mockRestore();
  });

  it("puts right a post whose first words were kept while their answer was lost", async () => {
    talk({ username: "asha-k" });
    await open();
    const box = await screen.findByLabelText("Ask or share something");
    const tick = screen.getByRole("checkbox", { name: /Post as asha-k/ });
    await userEvent.type(box, "First words");
    await userEvent.click(tick);
    api.routes["POST /practice/demo/discussion/problem/two-sum"] = () => ({ status: 500, body: { error: "internal" } });
    await userEvent.click(screen.getByRole("button", { name: "Post" }));
    await screen.findByRole("alert");
    await userEvent.clear(box);
    await userEvent.type(box, "Corrected words");
    await userEvent.click(tick);
    await userEvent.click(screen.getByRole("checkbox", { name: "This gives away a solution" }));
    // It had been kept: the site gives the first post back.
    api.routes["POST /practice/demo/discussion/problem/two-sum"] = () => ({ status: 201, body: post("t9", "First words", { mine: true, author: { name: "asha-k", username: "asha-k", team: false } }) });
    api.routes["PATCH /practice/demo/discussion-posts/t9"] = () => ({ status: 503, body: { error: "unavailable" } });
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    await waitFor(() => expect(api.calls.filter((c) => c.method === "PATCH")).toHaveLength(1));
    expect(await screen.findByRole("alert")).toBeInTheDocument();
    expect(box).toHaveValue("Corrected words");
    api.routes["PATCH /practice/demo/discussion-posts/t9"] = () => ({ body: post("t9", "Corrected words", { mine: true, spoiler: true }) });
    await userEvent.click(await screen.findByRole("button", { name: "Try again" }));
    await waitFor(() => expect(box).toHaveValue(""));
    expect(api.calls.filter((c) => c.method === "PATCH").at(-1)!.body).toEqual({ body: "Corrected words", spoiler: true, unname: true });
  });

  it("tells threads apart by their first words, and says that numbers start again", async () => {
    await open();
    expect(await screen.findByRole("article", { name: "Thread by Learner 1: Why does the map come first? python seen = {}" })).toBeInTheDocument();
    expect(screen.getByRole("article", { name: "Thread by asha-k: a solution" })).toBeInTheDocument();
    expect(screen.getByText(/Names start again in each thread/)).toBeInTheDocument();
  });

  it("keeps an unposted draft on the device, and says the reason a post was refused", async () => {
    const { unmount } = await open();
    await userEvent.type(await screen.findByLabelText("Ask or share something"), "Call 98765 43210");
    api.routes["POST /practice/demo/discussion/problem/two-sum"] = () => ({ status: 422, body: { error: "personal_details", message: "Leave out phone numbers and email addresses. Anyone here can read this." } });
    await userEvent.click(screen.getByRole("button", { name: "Post" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Leave out phone numbers");
    unmount();
    await open();
    expect(await screen.findByLabelText("Ask or share something")).toHaveValue("Call 98765 43210");
  });

  it("shows a draft to nobody else on the device, and takes it away on signing out", async () => {
    const asha = await open();
    await userEvent.type(await screen.findByLabelText("Ask or share something"), "My own words");
    asha.unmount();
    api.routes["GET /practice/demo/me"] = () => ({ body: { id: "l2", name: "Ravi", email: "ravi@example.com", emailVerified: true } });
    const ravi = await open();
    await waitFor(() => expect(Object.keys(localStorage).some((k) => k.includes(".l1."))).toBe(true));
    expect(await screen.findByLabelText("Ask or share something")).toHaveValue("");
    api.routes["POST /practice/demo/signout"] = () => ({ body: { ok: true } });
    await userEvent.click(screen.getByRole("button", { name: "More options" }));
    await userEvent.click(screen.getByRole("menuitem", { name: "Sign out" }));
    await waitFor(() => expect(localStorage.getItem(SESSION)).toBeNull());
    await waitFor(() => expect(JSON.stringify(localStorage)).not.toContain("My own words"));
    ravi.unmount();
  });

  it("names a learner by their public username only when they tick it", async () => {
    talk({ username: "asha-k" });
    await open();
    const tick = await screen.findByRole("checkbox", { name: /Post as asha-k/ });
    expect(tick).not.toBeChecked();
    api.routes["POST /practice/demo/discussion/problem/two-sum"] = () => ({ status: 201, body: post("t9", "Hi") });
    await userEvent.click(tick);
    await userEvent.type(screen.getByLabelText("Ask or share something"), "Hi there");
    await userEvent.click(screen.getByRole("button", { name: "Post" }));
    await waitFor(() => expect(posted().at(-1)!.body).toMatchObject({ asProfile: true }));
  });

  it("counts the likes of a learner's own post in words, not in a button", async () => {
    for (const [likes, words] of [[1, "1 like"], [0, null]] as const) {
      talk({ threads: [{ ...post("t1", "Why a map?", { mine: true, likes }), replies: [], moreReplies: 0 }] });
      const { unmount } = await open();
      await screen.findAllByRole("button", { name: /^Reply/ });
      if (words !== null) expect(screen.getByText(words).closest("button")).toBeNull();
      expect(screen.queryByRole("button", { name: /^(Like|1 like)$/ })).toBeNull();
      unmount();
    }
  });

  it("likes, replies, edits, deletes and reports", async () => {
    await open();
    const thread = (await screen.findAllByRole("article", { name: /^Thread by Learner 1: / }))[0]!;
    api.routes["PUT /practice/demo/discussion-posts/t1/like"] = () => ({ body: { likes: 4, liked: true } });
    await userEvent.click(within(thread).getByRole("button", { name: "3 likes" }));
    expect(await within(thread).findByRole("button", { name: "4 likes" })).toHaveAttribute("aria-pressed", "true");

    api.routes["POST /practice/demo/discussion/problem/two-sum"] = () => ({ status: 201, body: post("r8", "Thanks") });
    await userEvent.click(within(thread).getByRole("button", { name: "Reply to Learner 1" }));
    const reply = within(thread).getByLabelText("Your reply");
    expect(reply).toHaveFocus();
    await userEvent.type(reply, "Thanks");
    await userEvent.click(within(thread).getByRole("button", { name: "Reply" }));
    await waitFor(() => expect(posted().at(-1)!.body).toMatchObject({ parentId: "t1", body: "Thanks" }));
    await waitFor(() => expect(within(thread).queryByLabelText("Your reply")).toBeNull());

    // Their own reply: Edit and Delete, no Report.
    await userEvent.click(within(thread).getByRole("button", { name: "More for the post by Learner 2" }));
    expect(screen.getAllByRole("menuitem").map((i) => i.textContent)).toEqual(["Edit", "Copy link", "Delete"]);
    await userEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    expect(within(thread).getByLabelText("Change your post")).toHaveValue("So that a pair is met once.");
    api.routes["PATCH /practice/demo/discussion-posts/r1"] = () => ({ body: post("r1", "Better") });
    await userEvent.click(within(thread).getByRole("button", { name: "Save" }));
    await waitFor(() => expect(within(thread).queryByLabelText("Change your post")).toBeNull());
    await userEvent.click(within(thread).getByRole("button", { name: "More for the post by Learner 2" }));
    await userEvent.click(screen.getByRole("menuitem", { name: "Delete" }));
    api.routes["DELETE /practice/demo/discussion-posts/r1"] = () => ({ status: 204, body: null });
    await userEvent.click(within(screen.getByRole("dialog", { name: "Delete your post" })).getByRole("button", { name: "Delete" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(api.calls.some((c) => c.method === "DELETE" && c.path.endsWith("/r1"))).toBe(true);

    // Another's: Report.
    await userEvent.click(within(thread).getAllByRole("button", { name: "More for the post by Learner 1" })[0]!);
    await userEvent.click(screen.getByRole("menuitem", { name: "Report" }));
    const dialog = screen.getByRole("dialog", { name: "Report this post" });
    expect(await serious(dialog)).toEqual([]);
    expect(within(dialog).getByRole("button", { name: "Report" })).toBeDisabled();
    api.routes["POST /practice/demo/discussion-posts/t1/report"] = () => ({ status: 202, body: { ok: true } });
    await userEvent.click(within(dialog).getByRole("radio", { name: "It is spam" }));
    await userEvent.click(within(dialog).getByRole("button", { name: "Report" }));
    expect(await within(dialog).findByRole("heading", { name: "Thanks. A moderator will look." })).toBeInTheDocument();
    expect(api.calls.filter((c) => c.path.endsWith("/report")).at(-1)!.body).toEqual({ reason: "spam", note: "" });
  });

  it("draws a post as someone's words: no headings, no callouts, a link with its host, no HTML", async () => {
    const body = "# Big\n\n> [!TIP]\n> Mine\n\n[the editorial](https://evil.example/x) <img src=x onerror=alert(1)> [x](javascript:alert(1))";
    talk({ threads: [{ ...post("t1", body), replies: [], moreReplies: 0 }] });
    await open();
    const thread = await screen.findByRole("article", { name: /^Thread by Learner 1: / });
    expect(within(thread).queryByRole("heading")).toBeNull();
    expect(within(thread).queryByRole("note")).toBeNull();
    expect(within(thread).queryByRole("img")).toBeNull();
    const links = within(thread).getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveTextContent("the editorial (evil.example)");
    expect(links[0]).toHaveAttribute("rel", "nofollow ugc noopener noreferrer");
  });

  it("covers a solution the reader may see until they ask for it", async () => {
    talk({ threads: [{ ...post("t1", "Use a map", { spoiler: true }), replies: [], moreReplies: 0 }] });
    await open();
    const show = await screen.findByRole("button", { name: "Show solution" });
    expect(screen.queryByText("Use a map")).toBeNull();
    await userEvent.click(show);
    expect(screen.getByText("Use a map")).toBeInTheDocument();
    expect(show).toHaveAttribute("aria-expanded", "true");
  });

  it("opens and focuses the post an address names, or says it is gone", async () => {
    const { unmount } = await open("/problems/two-sum?tab=discussion&post=t1");
    await waitFor(() => expect(document.activeElement?.id).toBe("linked-t1"));
    unmount();
    await open("/problems/two-sum?tab=discussion&post=nope");
    expect(await screen.findByText("The post this link names is not here any more.")).toBeInTheDocument();
  });

  it("says why nobody, or this learner, may post", async () => {
    for (const [cannotPost, text] of [
      [{ why: "read_only" }, /New posts are closed for now/],
      [{ why: "muted", until: "2026-12-30T06:00:00.000Z", reason: "Rude replies" }, /You cannot post until 30 December: Rude replies/],
      [{ why: "email_not_verified" }, /Confirm your email to post/],
    ] as const) {
      talk({ cannotPost });
      const { unmount } = await open();
      expect(await screen.findByText(text)).toBeInTheDocument();
      expect(screen.queryByLabelText("Ask or share something")).toBeNull();
      expect(screen.queryByRole("button", { name: /^Reply/ })).toBeNull();
      unmount();
    }
  });

  it("is empty, closed by a contest, off, failed, or for one who signed in", async () => {
    api.routes["GET /practice/demo/discussion/problem/two-sum"] = () => ({ body: NO_DISCUSSION });
    const empty = await open();
    expect(await screen.findByRole("heading", { name: "No questions yet" })).toBeInTheDocument();
    empty.unmount();
    for (const [code, text] of [["contest_running", "Discussion opens again when the contest ends."], ["off", "Discussion is not open on this site."]] as const) {
      api.routes["GET /practice/demo/discussion/problem/two-sum"] = refuse(code);
      const { unmount } = await open();
      expect(await screen.findByText(text)).toBeInTheDocument();
      unmount();
    }
    api.routes["GET /practice/demo/discussion/problem/two-sum"] = () => ({ status: 500, body: { error: "internal" } });
    const failed = await open();
    expect(await screen.findByRole("button", { name: /Try again/ })).toBeInTheDocument();
    failed.unmount();
    localStorage.clear();
    await open();
    expect(await screen.findByRole("heading", { name: "Sign in to read and join the discussion" })).toBeInTheDocument();
  });

  it("is not a tab while it is off, and its address opens the statement", async () => {
    at("/problems/two-sum?tab=discussion");
    renderLearn();
    await waitFor(() => expect(screen.getByRole("tab", { name: "Problem" })).toHaveAttribute("aria-selected", "true"));
    expect(screen.queryByRole("tab", { name: "Discussion" })).toBeNull();
    expect(api.calls.some((c) => c.path.includes("/discussion/"))).toBe(false);
  });
});

describe("the editorial", () => {
  it("links to the discussion of its problem while that is on", async () => {
    at("/problems/two-sum/editorial");
    const { unmount } = renderLearn(undefined, { features: ["discussion"] });
    expect(await screen.findByRole("link", { name: "Discuss this problem" })).toHaveAttribute("href", "/practice/demo/problems/two-sum?tab=discussion");
    unmount();
    renderLearn();
    await screen.findByRole("heading", { level: 1, name: "Two sum" });
    expect(screen.queryByRole("link", { name: "Discuss this problem" })).toBeNull();
  });
});

describe("a lesson's discussion", () => {
  it("is read only once it comes near the screen, below the lesson and outside its paper", async () => {
    let near: (() => void) | null = null;
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(private readonly told: (entries: { isIntersecting: boolean }[]) => void) {}
        observe(el: Element) {
          if (el.classList.contains("lb-lesson")) near = () => this.told([{ isIntersecting: true }]);
        }
        unobserve() {}
        disconnect() {}
      },
    );
    api.routes["GET /practice/demo/lessons/stack-lifo"] = () => ({ body: { slug: "stack-lifo", title: "Stack: the LIFO idea", body: "Last in, first out.", videoUrl: null, estMinutes: 20, done: false, locked: false, quiz: [] } });
    at("/lessons/stack-lifo");
    renderLearn(undefined, { features: ["discussion"] });
    const section = await screen.findByRole("region", { name: "Discussion" });
    expect(section.closest("article")).toBeNull();
    expect(api.calls.some((c) => c.path.includes("/discussion/"))).toBe(false);
    act(() => near!());
    expect(await within(section).findByRole("heading", { name: "No questions yet" })).toBeInTheDocument();
  });
});
