import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { configure, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import { DEFAULT_LEARN_CONFIG, type LearnConfig } from "@parikshaa/core/browser";
import { ConsoleError, type ConsoleClient, type LearnSettingsView } from "../api.ts";
import { promoHidden, screenOfAddress } from "./LearnPromos.tsx";
import { LearnSettings } from "./LearnSettings.tsx";

/** The console's "Learn settings" (migration 0097), against a stub of its client. */

// The features' list is a chunk of its own: the first one is slow to load on a busy machine.
configure({ asyncUtilTimeout: 5000 });
vi.setConfig({ testTimeout: 30_000 });

function stub(start: LearnSettingsView = { config: DEFAULT_LEARN_CONFIG, version: 0, updatedAt: null, updatedBy: null }) {
  let view = start;
  return {
    learnSettings: vi.fn(async () => view),
    saveLearnSettings: vi.fn(async (config: LearnConfig, version: number) => {
      if (version !== view.version) throw new ConsoleError(409, "stale", [], "changed");
      return (view = { config, version: version + 1, updatedAt: "2026-12-15T10:00:00.000Z", updatedBy: "Ravi Kumar" });
    }),
  };
}

function show(client: ReturnType<typeof stub>, canManage = true) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <LearnSettings client={client as unknown as ConsoleClient} canManage={canManage} />
    </QueryClientProvider>,
  );
}

describe("Learn settings", () => {
  it("turns a feature on, saying first what to do about one that shows learners to each other", async () => {
    const client = stub();
    show(client);
    const box = await screen.findByLabelText("Leaderboard");
    expect(screen.getByText("3 on")).toBeInTheDocument();
    expect(box).not.toBeChecked();
    expect(box).toHaveAccessibleDescription(/have the privacy review done first/);
    await userEvent.click(box);
    // Asked first; leaving it off changes nothing.
    const asked = () => screen.getByRole("dialog", { name: "Turn on Leaderboard" });
    expect(asked()).toHaveTextContent("only after the review for learners under 18");
    expect((await axe.run(asked(), { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] }, rules: { "color-contrast": { enabled: false } } })).violations).toEqual([]);
    await userEvent.click(within(asked()).getByRole("button", { name: "Leave it off" }));
    expect(box).not.toBeChecked();
    await userEvent.click(box);
    await userEvent.click(within(asked()).getByRole("button", { name: "Turn it on" }));
    expect(box).toBeChecked();
    // Off asks nothing, and nor does a feature that shows nobody to anyone.
    await userEvent.click(box);
    expect(box).not.toBeChecked();
    await userEvent.click(screen.getByLabelText("Streak panel"));
    await userEvent.click(screen.getByLabelText("Streak panel"));
    expect(screen.queryByRole("dialog")).toBeNull();
    await userEvent.click(screen.getByLabelText("Discussion"));
    expect(screen.getByRole("dialog", { name: "Turn on Discussion" })).toHaveTextContent("with a moderator who reads the reports");
    await userEvent.keyboard("{Escape}");
    await userEvent.click(box);
    await userEvent.click(within(asked()).getByRole("button", { name: "Turn it on" }));
    await userEvent.click(screen.getByRole("button", { name: "Save Learn settings" }));
    await waitFor(() => expect(client.saveLearnSettings).toHaveBeenCalledTimes(1));
    expect(client.saveLearnSettings.mock.calls[0]![0].features).toEqual({ ...DEFAULT_LEARN_CONFIG.features, leaderboard: true });
  });

  it("turns off a message learners may get, and holds the day's limit to its bounds", async () => {
    const client = stub();
    const { container } = show(client);
    const box = await screen.findByLabelText("Moderators' decisions");
    expect(box).toBeChecked();
    expect(box).toHaveAccessibleDescription(/Only to those who turn it on/);
    await userEvent.click(box);
    const most = screen.getByLabelText("Most messages a learner gets in a day");
    expect(most).toHaveValue(3);
    await userEvent.clear(most);
    expect(within(screen.getByRole("alert")).getByText("notices.perDay: a whole number from 1 to 10")).toBeInTheDocument();
    await userEvent.type(most, "2");
    expect((await axe.run(within(container).getByRole("region", { name: "Messages to learners" }), { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] }, rules: { "color-contrast": { enabled: false } } })).violations).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Save Learn settings" }));
    await waitFor(() => expect(client.saveLearnSettings).toHaveBeenCalledTimes(1));
    expect(client.saveLearnSettings.mock.calls[0]![0].notices).toEqual({ ...DEFAULT_LEARN_CONFIG.notices, decisions: false, perDay: 2 });
  });

  it("starts from the launch default, and saves a screen turned on, one marked Soon, the order and the rules", async () => {
    const client = stub();
    show(client);
    expect(await screen.findByText(/Never saved: Learn shows its launch default/)).toBeInTheDocument();
    expect(screen.getByText("3 shown")).toBeInTheDocument();
    expect(screen.getByLabelText("Today (Aaj): shown")).toHaveValue("on");
    expect(screen.getByLabelText("My plan: shown")).toHaveValue("off");
    expect(screen.getByRole("button", { name: "Save Learn settings" })).toBeDisabled();

    await userEvent.selectOptions(screen.getByLabelText("My plan: shown"), "on");
    await userEvent.selectOptions(screen.getByLabelText("DSA sheet: shown"), "soon");
    await userEvent.click(screen.getByLabelText("Revision: needs sign-in"));
    await userEvent.click(screen.getByRole("button", { name: "Move My plan up" }));
    const freezes = screen.getByLabelText("Days off a month that keep the streak");
    await userEvent.clear(freezes);
    await userEvent.type(freezes, "3");
    await userEvent.click(screen.getByRole("button", { name: "Save Learn settings" }));

    await waitFor(() => expect(client.saveLearnSettings).toHaveBeenCalledTimes(1));
    const [config, version] = client.saveLearnSettings.mock.calls[0]!;
    expect(version).toBe(0);
    expect(config.screens.slice(0, 2).map((s) => s.id)).toEqual(["plan", "aaj"]);
    expect(config.screens.find((s) => s.id === "plan")).toEqual({ id: "plan", state: "on", signIn: false });
    expect(config.screens.find((s) => s.id === "sheet")?.state).toBe("soon");
    expect(config.screens.find((s) => s.id === "revision")?.signIn).toBe(true);
    expect(config.freezesPerMonth).toBe(3);
    expect(config.coins).toEqual(DEFAULT_LEARN_CONFIG.coins);
    expect(await screen.findByText("Saved. Learners see it within a minute.")).toBeInTheDocument();
    expect(screen.getByText(/Last saved by Ravi Kumar/)).toBeInTheDocument();
  });

  it("lists ML, Web, FDE, LLD and HLD Problems after DSA Problems, off until staff turn them on, each with what it needs first", async () => {
    const client = stub();
    show(client);
    expect(await screen.findByLabelText("DSA Problems: shown")).toBeInTheDocument();
    expect(["ML Problems: shown", "Web Problems: shown", "FDE Problems: shown", "LLD Problems: shown", "HLD Problems: shown"].map((name) => (screen.getByLabelText(name) as HTMLSelectElement).value)).toEqual(["off", "off", "off", "off", "off"]);
    expect(screen.getByText(/Turn it on once its first problems are published/)).toBeInTheDocument();
    expect(screen.getByText(/its server problems also need Web problems \(Code Studio\) on/)).toBeInTheDocument();
    await userEvent.selectOptions(screen.getByLabelText("ML Problems: shown"), "on");
    await userEvent.click(screen.getByRole("button", { name: "Save Learn settings" }));
    await waitFor(() => expect(client.saveLearnSettings).toHaveBeenCalledTimes(1));
    const { screens } = client.saveLearnSettings.mock.calls[0]![0];
    expect(screens.filter((x) => ["practice", "ml", "web", "fde", "lld", "hld"].includes(x.id)).map((x) => [x.id, x.state])).toEqual([["practice", "off"], ["ml", "on"], ["web", "off"], ["fde", "off"], ["lld", "off"], ["hld", "off"]]);
  });

  it("will not save a setting with nothing on or a number out of bounds, and says why", async () => {
    show(stub());
    await screen.findByText("3 shown");
    for (const name of ["Today (Aaj)", "Courses", "Contests"]) await userEvent.selectOptions(screen.getByLabelText(`${name}: shown`), "off");
    const cap = screen.getByLabelText("Most in a day (milestones aside)");
    await userEvent.clear(cap);
    const alert = screen.getByRole("alert");
    expect(within(alert).getByText("screens: at least one screen is on")).toBeInTheDocument();
    expect(within(alert).getByText(/coins.dailyCap/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Save Learn settings" })).toBeDisabled();
  });

  it("opens for a server of the last release, which does not know the newest settings", async () => {
    const { features: _, ...older } = DEFAULT_LEARN_CONFIG;
    show(stub({ config: older as LearnConfig, version: 2, updatedAt: null, updatedBy: null }));
    expect(await screen.findByText("3 shown")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Save Learn settings" })).toBeInTheDocument();
  });

  it("says so when someone else saved in between", async () => {
    const client = stub();
    client.saveLearnSettings.mockRejectedValueOnce(new ConsoleError(409, "stale", [], "changed"));
    show(client);
    await screen.findByText("3 shown");
    await userEvent.selectOptions(screen.getByLabelText("My plan: shown"), "on");
    await userEvent.click(screen.getByRole("button", { name: "Save Learn settings" }));
    expect(await screen.findByText(/Someone else saved these settings since you opened them/)).toBeInTheDocument();
  });

  it("is read-only for anyone but an owner", async () => {
    show(stub(), false);
    expect(await screen.findByText("Only an owner can change Learn's settings.")).toBeInTheDocument();
    expect(screen.getByLabelText("My plan: shown")).toBeDisabled();
    expect(screen.getByRole("button", { name: "Save Learn settings" })).toBeDisabled();
  });

  it("(TP1) saves Hinglish reading, the level names, the video hosts, peer solutions and the help address", async () => {
    const client = stub();
    const { container } = show(client);
    const section = await screen.findByRole("region", { name: "Reading, levels, videos and help" });
    const s = within(section);
    expect(s.getByLabelText("Content can be read in Hinglish")).toBeChecked();
    expect(s.getByLabelText("Peer solutions")).toHaveValue("off");
    expect(s.getByLabelText(/Video hosts played inside Learn/)).toHaveValue("www.youtube-nocookie.com\nplayer.vimeo.com");

    await userEvent.click(s.getByLabelText("Content can be read in Hinglish"));
    const easy = s.getByLabelText("Easy problems are called");
    await userEvent.clear(easy);
    await userEvent.type(easy, "Warm-up");
    const hosts = s.getByLabelText(/Video hosts played inside Learn/);
    await userEvent.type(hosts, "\n\nVideos.Example.org ");
    await userEvent.selectOptions(s.getByLabelText("Peer solutions"), "on");
    await userEvent.type(s.getByLabelText(/Report a mistake/), "help@example.org");
    await userEvent.click(screen.getByRole("button", { name: "Save Learn settings" }));

    await waitFor(() => expect(client.saveLearnSettings).toHaveBeenCalledTimes(1));
    const [config] = client.saveLearnSettings.mock.calls[0]!;
    expect(config.reading).toEqual({ hinglish: false });
    expect(config.levelNames).toEqual({ easy: "Warm-up", medium: "Medium", hard: "Hard" });
    expect(config.video.hosts).toEqual(["www.youtube-nocookie.com", "player.vimeo.com", "videos.example.org"]);
    expect(config.peerSolutions).toBe("on");
    expect(config.supportEmail).toBe("help@example.org");
    const result = await axe.run(container, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
      rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    });
    expect(result.violations.map((v) => v.id)).toEqual([]);
  });

  it("(TP1) will not save level names that are the same, or a help address that is not one", async () => {
    show(stub());
    const section = await screen.findByRole("region", { name: "Reading, levels, videos and help" });
    const medium = within(section).getByLabelText("Medium problems are called");
    await userEvent.clear(medium);
    await userEvent.type(medium, "Easy");
    await userEvent.type(within(section).getByLabelText(/Report a mistake/), "not an address");
    const alert = screen.getByRole("alert");
    expect(within(alert).getByText("levelNames: three different names")).toBeInTheDocument();
    expect(within(alert).getByText("supportEmail: an email address, or none")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Save Learn settings" })).toBeDisabled();
  });

  it("(TP1 L5a) adds a promo card on a screen with a count, previews it, orders and removes cards, and saves them", async () => {
    const client = stub();
    const { container } = show(client);
    const promos = await screen.findByRole("region", { name: "Promo cards" });
    const p = within(promos);
    expect(p.getByText("No cards. Today shows none.")).toBeInTheDocument();
    await userEvent.click(p.getByRole("button", { name: "Add a card" }));
    await userEvent.click(p.getByRole("button", { name: "Add a card" }));
    const first = p.getByRole("group", { name: "Card 1: New card" });
    const f = within(first);
    await userEvent.click(f.getByLabelText("Shown"));
    await userEvent.clear(f.getByLabelText("Title"));
    await userEvent.type(f.getByLabelText("Title"), "Make a plan that fits your days");
    await userEvent.type(f.getByLabelText("Words"), "Pick a deadline.");
    await userEvent.selectOptions(f.getByLabelText("Count"), "plans");
    // The plan screen is off by default: the card says learners will not see it.
    expect(f.getByText("My plan is not on, so learners do not see this card.")).toBeInTheDocument();
    await userEvent.type(f.getByLabelText("Button"), "Build my plan");
    // A button without where it opens is not saved.
    expect(within(screen.getByRole("alert")).getByText(/promos\[0\]\.cta\.to/)).toBeInTheDocument();
    await userEvent.type(f.getByLabelText("Button opens (a Learn address)"), "plan");
    const preview = f.getByRole("group", { name: "Preview of card 1" });
    expect(preview).toHaveTextContent("Make a plan that fits your days");
    expect(preview).toHaveTextContent("N plans made (once N reaches the floor)");
    expect(preview).toHaveTextContent("Build my plan →");
    await userEvent.click(p.getByRole("button", { name: "Move card 2 up" }));
    expect(p.getAllByRole("group").filter((g) => g.tagName === "FIELDSET").map((g) => g.querySelector("legend")?.textContent)).toEqual(["Card 1: New card", "Card 2: Make a plan that fits your days"]);
    await userEvent.click(p.getByRole("button", { name: "Remove card 1" }));
    expect(await axe.run(container, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] }, rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } } }).then((r) => r.violations.map((v) => v.id))).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Save Learn settings" }));
    await waitFor(() => expect(client.saveLearnSettings).toHaveBeenCalledTimes(1));
    const [config] = client.saveLearnSettings.mock.calls[0]!;
    expect(config.promos).toEqual([
      { id: "card-1", enabled: true, screen: "plan", title: "Make a plan that fits your days", body: "Pick a deadline.", cta: { label: "Build my plan", to: "plan" }, count: "plans" },
    ]);
  });

  it("(TP1 L5a) warns when the screen the button opens is off, as Learn then hides the card", async () => {
    show(stub());
    const promos = await screen.findByRole("region", { name: "Promo cards" });
    const p = within(promos);
    await userEvent.click(p.getByRole("button", { name: "Add a card" }));
    const f = within(p.getByRole("group", { name: "Card 1: New card" }));
    await userEvent.selectOptions(f.getByLabelText("Screen"), "aaj");
    expect(f.queryByText(/is not on, so learners do not see this card/)).toBeNull();
    await userEvent.type(f.getByLabelText("Button"), "Make your plan");
    await userEvent.type(f.getByLabelText("Button opens (a Learn address)"), "plan");
    expect(f.getByText("My plan (where the button goes) is not on, so learners do not see this card.")).toBeInTheDocument();
    await userEvent.clear(f.getByLabelText("Button opens (a Learn address)"));
    await userEvent.type(f.getByLabelText("Button opens (a Learn address)"), "problems/two-sum");
    expect(f.queryByText(/so learners do not see this card/)).toBeNull();
  });

  it("(TP1 L5a) reads a button's address the way Learn does", () => {
    expect(screenOfAddress("practice?topic=dp")).toBe("practice");
    expect(screenOfAddress("course/cpp")).toBe("courses");
    expect(screenOfAddress("problems/two-sum")).toBe("");
    const screens = Object.fromEntries(DEFAULT_LEARN_CONFIG.screens.map((s) => [s.id, s.id])) as Parameters<typeof promoHidden>[1];
    const on = (id: string) => id === "aaj" || id === "practice";
    const card = { id: "c", enabled: true, screen: "aaj" as const, title: "T", body: "", count: null };
    expect(promoHidden({ ...card, cta: { label: "Go", to: "practice?topic=dp" } }, screens, on)).toEqual([]);
    expect(promoHidden({ ...card, cta: { label: "Go", to: "nowhere" } }, screens, on)).toEqual(['The button opens "nowhere", which is not a Learn screen, so learners do not see this card.']);
    expect(promoHidden({ ...card, screen: "plan", cta: { label: "Go", to: "sql" } }, screens, on)).toEqual(["plan is not on, so learners do not see this card.", "sql (where the button goes) is not on, so learners do not see this card."]);
  });

  it("(TP1 L5a) stops at six cards", async () => {
    show(stub());
    const promos = await screen.findByRole("region", { name: "Promo cards" });
    for (let i = 0; i < 6; i += 1) await userEvent.click(within(promos).getByRole("button", { name: "Add a card" }));
    expect(within(promos).getByRole("button", { name: "Add a card" })).toBeDisabled();
    expect(within(promos).getByText("6 cards is the most.")).toBeInTheDocument();
  });

  it("(TP1 L5a) orders popular topics, says what is wrong with one, lets Learn pick again, and saves them", async () => {
    const client = stub();
    show(client);
    const topics = await screen.findByRole("region", { name: "Popular topics" });
    const t = within(topics);
    await userEvent.click(t.getByRole("button", { name: "Add a topic" }));
    await userEvent.click(t.getByRole("button", { name: "Add a topic" }));
    expect(within(screen.getByRole("alert")).getAllByText(/popularTopics\[\d\]\.tag/)).toHaveLength(2);
    await userEvent.type(t.getByLabelText("Topic 1: tag"), "Arrays");
    await userEvent.type(t.getByLabelText("Topic 1: shown as"), "Arrays");
    await userEvent.type(t.getByLabelText("Topic 2: tag"), "dp");
    await userEvent.type(t.getByLabelText("Topic 2: shown as"), "Dynamic programming");
    await userEvent.click(t.getByRole("button", { name: "Move topic 2 up" }));
    await userEvent.click(screen.getByRole("button", { name: "Save Learn settings" }));
    await waitFor(() => expect(client.saveLearnSettings).toHaveBeenCalledTimes(1));
    expect(client.saveLearnSettings.mock.calls[0]![0].popularTopics).toEqual([
      { tag: "dp", label: "Dynamic programming" },
      { tag: "arrays", label: "Arrays" },
    ]);
    await userEvent.click(t.getByRole("button", { name: "Let Learn pick" }));
    expect(t.queryByLabelText("Topic 1: tag")).not.toBeInTheDocument();
  });

  it("(TP1 L5a) edits a pattern's name and words, adds one, and goes back to the default list", async () => {
    const client = stub();
    show(client);
    const patterns = await screen.findByRole("region", { name: "Patterns" });
    const p = within(patterns);
    expect(p.getByText("17 of 40")).toBeInTheDocument();
    expect(p.getByRole("button", { name: "Back to the default list" })).toBeDisabled();
    await userEvent.click(p.getByRole("button", { name: "Edit the patterns" }));
    expect(p.getByLabelText("Pattern 1: name")).toHaveValue("Two pointers");
    expect(p.getByLabelText("Pattern 1: tag words")).toHaveValue("two-pointers, two-pointer");
    await userEvent.click(p.getByRole("button", { name: "Add a pattern" }));
    await userEvent.type(p.getByLabelText("Pattern 18: name"), "Matrix");
    await userEvent.type(p.getByLabelText("Pattern 18: tag words"), "matrix, Grid, ");
    await userEvent.tab();
    expect(p.getByLabelText("Pattern 18: tag words")).toHaveValue("matrix, grid");
    await userEvent.click(screen.getByRole("button", { name: "Save Learn settings" }));
    await waitFor(() => expect(client.saveLearnSettings).toHaveBeenCalledTimes(1));
    expect(client.saveLearnSettings.mock.calls[0]![0].patterns.at(-1)).toEqual({ name: "Matrix", words: ["matrix", "grid"] });
    await userEvent.click(p.getByRole("button", { name: "Back to the default list" }));
    expect(p.getByText("17 of 40")).toBeInTheDocument();
  });
});
