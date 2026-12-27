import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { headingBaseOf } from "./public-parts.tsx";
import { fakeApi, PLUS, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { BLOG, HALL, PRICING, REFERRAL } from "./fixtures-public.ts";

/**
 * Lane H's learner pages against a fake of the site's API: the blog and a post, plans and prices, inviting friends, and
 * the hall of fame with a learner's own yes; each signed out, off, failed and empty where it can be; axe finding nothing.
 */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}
const at = (path: string) => window.history.replaceState(null, "", `/practice/${SITE}${path}`);
const h1 = (name: string) => screen.findByRole("heading", { level: 1, name });

let api: FakeApi;
beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  localStorage.setItem(SESSION, "pl_good");
  api = fakeApi();
});
const calls = (method: string) => api.calls.filter((c) => c.method === method);

describe("the blog", () => {
  it("lists the featured and the latest, and asks the server when a topic is picked", async () => {
    at("/blog");
    const { container } = renderLearn();
    await h1("Articles");
    // The one staff feature is first, and says so.
    const cards = (await screen.findAllByRole("heading", { level: 2 })).map((h) => h.textContent);
    expect(cards.slice(0, 2)).toEqual(["Two pointersStart here", "Prefix sums"]);
    expect(screen.getByRole("link", { name: "Two pointers" })).toHaveAttribute("href", "/practice/demo/blog/two-pointers");
    // A real count from the server shows; one below the floor (null) is not made up.
    expect(screen.getAllByText(/reads/)).toHaveLength(1);
    expect(await violations(container)).toEqual([]);

    const asked: string[] = [];
    api.routes["GET /practice/demo/blog"] = (url) => {
      asked.push(url.search);
      return { body: { ...BLOG, posts: [], total: 0 } };
    };
    await userEvent.click(within(screen.getByRole("group", { name: "Topic" })).getByRole("button", { name: "Interview" }));
    expect(await screen.findByRole("heading", { name: "Nothing matches" })).toBeInTheDocument();
    expect(asked).toEqual(["?tag=interview"]);
  });

  it("has one thing to do while no post is up: no search, no topics, nothing to share", async () => {
    api.routes["GET /practice/demo/blog"] = () => ({ body: { ...BLOG, posts: [], total: 0, tags: [] } });
    at("/blog");
    const { container } = renderLearn();
    await h1("Articles");
    expect(await screen.findByRole("heading", { name: "The first article is being written" })).toBeInTheDocument();
    const main = document.querySelector("main")!;
    expect(within(main).queryByRole("searchbox")).toBeNull();
    expect(within(main).queryByRole("group", { name: "Topic" })).toBeNull();
    expect(within(main).queryByRole("button")).toBeNull();
    expect(within(main).getAllByRole("link").map((a) => a.textContent)).toEqual(["Open the lessons"]);
    expect(await violations(container)).toEqual([]);
  });

  it("opens a post in English alone, whatever language lessons are read in, and shares its open address", async () => {
    at("/blog/two-pointers");
    localStorage.setItem("parikshaa.learn.text", "hi-Latn");
    const writeText = vi.fn(async () => undefined);
    const user = userEvent.setup();
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    const { container } = renderLearn();
    await h1("Two pointers");
    expect(screen.getByRole("heading", { name: "The idea" })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    await user.click(screen.getByRole("button", { name: "Share" }));
    expect(writeText).toHaveBeenCalledWith(`${window.location.origin}/site/demo/blog/two-pointers`);
    expect(screen.queryByRole("button", { name: /Read in/ })).toBeNull();
    expect(document.querySelector('main [lang="hi-Latn"]')).toBeNull();
  });

  it("says when a post is not there, and when the blog is closed or fails", async () => {
    at("/blog/nope");
    const first = renderLearn();
    expect(await screen.findByRole("heading", { name: "This article is not here" })).toBeInTheDocument();
    first.unmount();
    api.routes["GET /practice/demo/blog"] = () => ({ status: 403, body: { error: "off" } });
    at("/blog");
    const second = renderLearn();
    expect(await screen.findByRole("heading", { name: "This page is closed for now" })).toBeInTheDocument();
    second.unmount();
    api.routes["GET /practice/demo/blog"] = () => ({ status: 500, body: { error: "internal" } });
    renderLearn();
    expect(await screen.findByRole("button", { name: /try again/i })).toBeInTheDocument();
  });
});

describe("Terms, Privacy and Refunds", () => {
  it("are linked at the foot once one is switched on, and cost no request before", async () => {
    at("/pricing");
    const off = renderLearn();
    await h1("Plans");
    expect(screen.queryByRole("navigation", { name: "Legal" })).toBeNull();
    expect(api.calls.some((c) => c.path.endsWith("/legal"))).toBe(false);
    off.unmount();
    renderLearn(undefined, { features: ["termsPage"] });
    expect(within(await screen.findByRole("navigation", { name: "Legal" })).getByRole("link", { name: "Terms" })).toHaveAttribute("href", "/site/demo/terms");
  });

  it("are linked where someone makes an account", async () => {
    localStorage.clear();
    at("/signup");
    renderLearn(undefined, { features: ["privacyPage"] });
    expect(await screen.findByRole("navigation", { name: "Legal" })).toBeInTheDocument();
  });
});

describe("plans and pricing", () => {
  it("says nothing is on sale while Plus is off, and never a made-up price", async () => {
    at("/pricing");
    const { container } = renderLearn();
    await h1("Plans");
    expect(await screen.findByRole("heading", { name: "Everything open here is free" })).toBeInTheDocument();
    const main = document.querySelector("main")!;
    expect(main.textContent).not.toMatch(/₹|GST|upgrade|renew|for sale|on sale/i);
    // One thing to do, and nothing to compare or to ask about paying.
    expect(within(main).queryByRole("table")).toBeNull();
    expect(screen.queryByRole("region", { name: "Before you pay" })).toBeNull();
    expect(within(main).getAllByRole("link")).toHaveLength(1);
    expect(await violations(container)).toEqual([]);
  });

  it("does not say that all is free while Plus is on with no plan listed", async () => {
    api.routes["GET /practice/demo/plus"] = () => ({ body: { ...PLUS, enabled: true, products: [{ id: "c", title: "Credits", kind: "credits", days: 0, credits: 100, pricePaise: 9_900, taxPaise: 1_510 }] } });
    at("/pricing");
    renderLearn();
    expect(await screen.findByRole("heading", { name: "No plan is on sale now" })).toBeInTheDocument();
    expect(document.querySelector("main")!.textContent).not.toMatch(/everything open|costs nothing|₹/i);
  });

  it("shows the site's plans, the plan held, and one kind of feature at a time", async () => {
    api.routes["GET /practice/demo/plus"] = () => ({
      body: { ...PLUS, enabled: true, active: true, until: "2027-03-01T00:00:00Z", products: [
        { id: "a", title: "Plus, 1 month", kind: "plus", days: 30, credits: 0, pricePaise: 49_900, taxPaise: 7_612 },
        { id: "b", title: "Plus, 6 months", kind: "plus", days: 180, credits: 0, pricePaise: 199_900, taxPaise: 30_493 },
        { id: "c", title: "Credits", kind: "credits", days: 0, credits: 100, pricePaise: 9_900, taxPaise: 1_510 },
      ] },
    });
    at("/pricing");
    const { container } = renderLearn();
    await h1("Choose a plan");
    expect(screen.getByRole("region", { name: "Your plan" })).toHaveTextContent("Until 1 Mar 2027");
    expect(screen.getByText("₹1,999")).toBeInTheDocument();
    expect(screen.queryByText("₹99")).toBeNull();
    expect(screen.getByText("Lowest price per day").closest("li")).toHaveTextContent("Plus, 6 months");
    expect(screen.getByRole("link", { name: "Choose Plus, 1 month" })).toHaveAttribute("href", "/practice/demo/plus?learn_v2=0");
    const table = screen.getByRole("region", { name: "Free and Plus compared" });
    expect(within(table).getAllByRole("rowheader")).toHaveLength(5);
    await userEvent.click(screen.getByRole("button", { name: /^Planning/ }));
    expect(within(table).queryByText("Problems with hidden tests")).toBeNull();
    expect(within(table).getByText("1 a month")).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });
});

describe("a callback", () => {
  it("is asked for with a number, shown while it is open, and taken back", async () => {
    at("/pricing");
    const ask = (callback: object | null) => (api.routes["GET /practice/demo/pricing"] = () => ({ body: { page: PRICING, callback } }));
    api.routes["PUT /practice/demo/pricing/callback"] = () => {
      ask({ phone: "+919876543210", askedAt: "2026-12-01T06:00:00Z" });
      return { status: 204, body: null };
    };
    api.routes["DELETE /practice/demo/pricing/callback"] = () => {
      ask(null);
      return { status: 204, body: null };
    };
    const { container } = renderLearn();
    const form = await screen.findByRole("form", { name: "Ask for a call" });
    expect(await violations(container)).toEqual([]);
    await waitFor(() => expect(within(form).getByRole("textbox", { name: "Name" })).not.toHaveValue(""));
    await userEvent.type(within(form).getByRole("textbox", { name: "Mobile number" }), "98765 43210");
    await userEvent.type(within(form).getByRole("textbox", { name: "What do you want to ask?" }), "Which plan?");
    await userEvent.click(within(form).getByRole("button", { name: "Ask for a call" }));
    expect(await screen.findByText(/Our team will ring \+919876543210/)).toBeInTheDocument();
    expect(calls("PUT")[0]!.body).toMatchObject({ phone: "98765 43210", question: "Which plan?" });
    await userEvent.click(screen.getByRole("button", { name: "Take it back" }));
    expect(await screen.findByRole("form", { name: "Ask for a call" })).toBeInTheDocument();
  });

  it("says when the number is not one, and asks a visitor to sign in", async () => {
    at("/pricing");
    api.routes["PUT /practice/demo/pricing/callback"] = () => ({ status: 422, body: { error: "invalid" } });
    const first = renderLearn();
    await userEvent.type(await screen.findByRole("textbox", { name: "Mobile number" }), "1234567890");
    await userEvent.click(await screen.findByRole("button", { name: "Ask for a call" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Write a mobile number of ten digits");
    first.unmount();
    localStorage.clear();
    renderLearn();
    expect(await screen.findByRole("link", { name: "Sign in to ask for a call" })).toHaveAttribute("href", expect.stringContaining("next=pricing"));
  });
});

describe("a post's headings", () => {
  it("start right below its title, whatever level the author began at", () => {
    expect(["# A\n## B", "## A\n### B", "```\n# not one\n```\n### A", "words"].map(headingBaseOf)).toEqual([2, 1, 0, 2]);
  });
});

describe("invite friends", () => {
  it("shows the rules signed out, without earnings", async () => {
    localStorage.clear();
    at("/referral");
    renderLearn();
    await h1("Bring a friend to Learn");
    expect(screen.getByText("₹135")).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "What your link has earned" })).toBeNull();
    expect(within(screen.getByRole("region", { name: "Your invite link" })).getByRole("link", { name: "Sign in" })).toHaveAttribute("href", expect.stringContaining("next=referral"));
  });

  it("makes the link once asked, copies it and lists what it earned", async () => {
    at("/referral");
    const made = { ...REFERRAL, code: "INV-ABCD2345", link: "https://x.test/practice/demo?ref=INV-ABCD2345", earnedPaise: 13_500, pendingPaise: 13_500, history: [{ amountPaise: 13_500, state: "pending", earnedAt: "2026-12-01T00:00:00Z", dueAt: "2026-12-16T00:00:00Z", note: "" }] };
    api.routes["POST /practice/demo/referral"] = () => {
      api.routes["GET /practice/demo/referral"] = () => ({ body: made });
      return { body: made };
    };
    const { container } = renderLearn();
    await h1("Bring a friend to Learn");
    expect(screen.getByRole("heading", { name: "No reward so far" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Make my link" }));
    expect(await screen.findByRole("textbox", { name: "Your invite link" })).toHaveValue(made.link);
    expect(within(screen.getByRole("region", { name: "What your link earned" })).getByText("Waiting, due 16 Dec 2026")).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("promises nothing and makes no link while the site sells no plan, and keeps what a link earned before", async () => {
    at("/referral");
    api.routes["GET /practice/demo/referral"] = () => ({ body: { ...REFERRAL, example: null } });
    const first = renderLearn();
    await h1("Bring a friend");
    expect(await screen.findByRole("heading", { name: "Nothing to share yet" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Make my link" })).toBeNull();
    expect(document.querySelector("main")!.textContent).not.toMatch(/%|₹|earn/);
    first.unmount();
    api.routes["GET /practice/demo/referral"] = () => ({ body: { ...REFERRAL, example: null, earnedPaise: 13_500, history: [{ amountPaise: 13_500, state: "paid", earnedAt: "2026-12-01T00:00:00Z", dueAt: "2026-12-16T00:00:00Z", note: "" }] } });
    renderLearn();
    expect(await screen.findByRole("region", { name: "What your link has earned" })).toHaveTextContent("₹135");
  });

  it("asks for a confirmed address when the server does", async () => {
    at("/referral");
    api.routes["POST /practice/demo/referral"] = () => ({ status: 403, body: { error: "email_not_verified" } });
    renderLearn();
    await userEvent.click(await screen.findByRole("button", { name: "Make my link" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Confirm your email address first");
  });
});

describe("the hall of fame", () => {
  it("filters by company and opens a story from the keyboard", async () => {
    at("/hall-of-fame");
    const { container } = renderLearn();
    await h1("Found a job? Tell others what helped");
    expect(await violations(container)).toEqual([]);
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Company" }), "Acme");
    const stories = screen.getByRole("region", { name: "Stories" });
    expect(within(stories).getAllByRole("listitem")).toHaveLength(1);
    within(stories).getByRole("button", { name: /Acme/ }).focus();
    await userEvent.keyboard("{Enter}");
    expect(await screen.findByRole("dialog", { name: "Meera K, Acme" })).toHaveTextContent("Two problems a day");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("puts a learner's story up only with their yes to the words shown, and takes it down", async () => {
    at("/hall-of-fame");
    api.routes["PUT /practice/demo/hall-of-fame/s9"] = () => {
      api.routes["GET /practice/demo/hall-of-fame"] = () => ({ body: { ...HALL, mine: [{ ...HALL.mine[0]!, shownName: "A S", status: "shown", consentAt: "2026-12-01T00:00:00Z" }] } });
      return { status: 204, body: null };
    };
    api.routes["DELETE /practice/demo/hall-of-fame/s9"] = () => ({ status: 204, body: null });
    renderLearn();
    const mine = await screen.findByRole("region", { name: "Your stories" });
    await userEvent.click(within(mine).getByRole("button", { name: "Put it here" }));
    const send = within(mine).getByRole("button", { name: "I agree, send it" });
    expect(send).toBeDisabled();
    const name = within(mine).getByRole("textbox", { name: /Name to show/ });
    expect(name).toHaveValue("Aarav Sharma");
    await userEvent.clear(name);
    await userEvent.type(name, "A S");
    await userEvent.click(within(mine).getByRole("checkbox", { name: HALL.consent.text }));
    await userEvent.click(send);
    expect(await screen.findByText("In the hall of fame as A S.")).toBeInTheDocument();
    expect(calls("PUT")[0]!.body).toEqual({ agreed: true, name: "A S", consentVersion: 1 });
    await userEvent.click(screen.getByRole("button", { name: "Take it down" }));
    await waitFor(() => expect(calls("DELETE")).toHaveLength(1));
  });

  it("sends a new story to be read first, and has a place for none", async () => {
    at("/hall-of-fame");
    api.routes["GET /practice/demo/hall-of-fame"] = () => ({ body: { ...HALL, entries: [], mine: [] } });
    api.routes["POST /practice/demo/stories"] = () => ({ status: 201, body: {} });
    renderLearn();
    expect(await screen.findByRole("heading", { name: "No story is up yet" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Write your story" }));
    const form = screen.getByRole("form", { name: "Your story" });
    await userEvent.type(within(form).getByRole("textbox", { name: "Company" }), "Acme");
    await userEvent.type(within(form).getByRole("textbox", { name: "Role" }), "SDE");
    await userEvent.type(within(form).getByRole("textbox", { name: /How you got there/ }), "I solved two problems a day for four months, then revised.");
    await userEvent.click(within(form).getByRole("button", { name: "Send it" }));
    expect(await screen.findByText(/Sent\. Our team reads it first/)).toBeInTheDocument();
    expect(calls("POST").at(-1)!.body).toMatchObject({ company: "Acme", anonymous: false });
  });
});
