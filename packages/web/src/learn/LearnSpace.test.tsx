import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CHECK, fakeApi, LISTS, renderLearn, SESSION, type FakeApi } from "./fake-api.tsx";
import { SPACE_COMPANIES, SPACE_COMPANY, SPACE_EXPERIENCE, SPACE_EXPERIENCES, SPACE_LIST, SPACE_LIST_ROUTES, SPACE_LISTS, SPACE_OPEN, SPACE_POSTS, SPACE_PROFILE } from "./fixtures-space.ts";
import { PROFILE_SECTION_IDS } from "@parikshaa/core";
import { ruleWords } from "./LearnLists.tsx";
import { plain } from "./space-parts.tsx";
import { doneOn, heatTotals, shade } from "./profile-heat.tsx";

/** Lane D's pages (TP4): lists and smart lists, companies, interview experiences, my posts, the profile, and the home card. */

let api: FakeApi;
const at = (path: string) => window.history.replaceState(null, "", `/practice/demo${path}`);
const S = "/practice/demo/space";
const wait = { timeout: 5000 };
const heading = (name: string | RegExp) => screen.findByRole("heading", { level: 1, name }, wait);
const sent = (method: string, path: string) => api.calls.filter((c) => c.method === method && c.path === path).map((c) => c.body);

async function clean(container: Element) {
  const result = await axe.run(container, { rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"] });
  expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes[0]?.html ?? ""}`)).toEqual([]);
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  api = fakeApi();
  Object.assign(api.routes, SPACE_LIST_ROUTES);
});
afterEach(() => vi.unstubAllGlobals());

const PROBLEMS = [
  { slug: "graph-walk", title: "Graph walk", difficulty: "easy", tags: ["graphs"], kind: "code", standing: null },
  { slug: "pair-sum", title: "Pair sum", difficulty: "easy", tags: ["arrays"], kind: "code", standing: "solved" },
  { slug: "big-o", title: "Big O walk", difficulty: "easy", tags: ["theory"], kind: "mcq", standing: null },
];

describe("My lists", () => {
  it("shows ordinary and smart lists apart, with how much is solved", async () => {
    at("/lists");
    const { container } = renderLearn();
    await heading("My lists");
    const list = await screen.findByRole("list", { name: "Your lists" }, wait);
    expect(within(list).getAllByRole("link")).toHaveLength(3);
    expect(within(list).getByRole("link", { name: /Bookmarks/ })).toHaveTextContent("1 of 2 solved, and 1 quiz question");
    await userEvent.click(screen.getByRole("radio", { name: "Smart" }));
    expect(within(list).getAllByRole("link")).toHaveLength(1);
    await clean(container);
  });

  it("counts no solved problems where a list has none", async () => {
    const quiz = { ...SPACE_LISTS.lists[0]!, id: "q1", name: "Theory", problems: 0, solved: 0, quizzes: 2 };
    api.routes[`GET ${S}/lists`] = () => ({ body: { ...SPACE_LISTS, lists: [quiz, { ...quiz, id: "e1", name: "Later", quizzes: 0 }] } });
    at("/lists");
    const { unmount } = renderLearn();
    const card = await screen.findByRole("link", { name: /Theory/ }, wait);
    expect(card).toHaveTextContent("2 quiz questions");
    expect(card).not.toHaveTextContent("solved");
    expect(card.querySelector(".lds-bar")).toBeNull();
    expect(screen.getByRole("link", { name: /Later/ })).toHaveTextContent("Empty");
    unmount();
    api.routes[`GET ${S}/lists/b1`] = () => ({ body: { ...SPACE_LIST, problems: [] } });
    at("/lists/b1");
    renderLearn();
    expect(await screen.findByRole("table", { name: "Quiz questions in Bookmarks" }, wait)).toBeVisible();
    expect(screen.queryByText(/ solved$/)).toBeNull();
    expect(screen.queryByText("Nothing in this list yet")).toBeNull();
  });

  it("starts with a picture, why it is empty and what to do; smart lists only while they are on", async () => {
    api.routes[`GET ${S}/lists`] = () => ({ body: { ...SPACE_LISTS, recipes: null, lists: [{ ...SPACE_LISTS.lists[0], problems: 0, solved: 0, at: null }] } });
    at("/lists");
    renderLearn();
    expect(await screen.findByRole("heading", { name: "No lists yet" }, wait)).toBeVisible();
    expect(screen.getByRole("button", { name: "New list" })).toBeVisible();
    expect(screen.queryByRole("button", { name: "Smart list" })).toBeNull();
  });

  it("makes a list and goes to it; says what the API says when a name is taken", async () => {
    api.routes[`POST ${S}/lists`] = () => ({ status: 409, body: { error: "slug_taken", message: "You have a list by this name" } });
    at("/lists");
    renderLearn();
    await userEvent.click(await screen.findByRole("button", { name: "New list" }, wait));
    const dialog = screen.getByRole("dialog", { name: "New list" });
    await userEvent.type(within(dialog).getByRole("textbox", { name: "Name" }), "Acme test");
    await userEvent.click(within(dialog).getByRole("button", { name: "Make the list" }));
    expect(await within(dialog).findByRole("alert")).toHaveTextContent("You have a list by this name");
    api.routes[`POST ${S}/lists`] = () => ({ status: 201, body: { id: "b1", name: "Bookmarks" } });
    await userEvent.click(within(dialog).getByRole("button", { name: "Make the list" }));
    await waitFor(() => expect(window.location.pathname).toBe("/practice/demo/lists/b1"));
    expect(sent("POST", `${S}/lists`)[1]).toEqual({ name: "Acme test", note: "", rule: null });
  });

  it("starts a smart list from a recipe, says what it holds, and keeps the rule", async () => {
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: PROBLEMS } });
    api.routes[`POST ${S}/lists/preview`] = () => ({ body: { total: 2, problems: SPACE_LIST.problems } });
    api.routes[`POST ${S}/lists`] = () => ({ status: 201, body: { id: "b1", name: "x" } });
    at("/lists");
    renderLearn();
    await userEvent.click(await screen.findByRole("button", { name: "Smart list" }, wait));
    const dialog = screen.getByRole("dialog", { name: "New smart list" });
    await userEvent.click(within(dialog).getByRole("button", { name: /Tried, not solved/ }));
    expect(within(dialog).getByRole("textbox", { name: "Name" })).toHaveValue("Tried, not solved");
    await userEvent.click(within(dialog).getByRole("checkbox", { name: "Easy" }));
    await waitFor(() => expect(within(dialog).getByRole("status")).toHaveTextContent("Holds 2 now: Pair sum, LRU cache."), wait);
    // A quiz question's topic is not offered: problems are code problems.
    expect(within(within(dialog).getByRole("combobox", { name: "Topic" })).queryByRole("option", { name: "theory" })).toBeNull();
    await clean(dialog);
    await userEvent.click(within(dialog).getByRole("button", { name: "Make the list" }));
    await waitFor(() => expect(sent("POST", `${S}/lists`)).toHaveLength(1));
    expect(sent("POST", `${S}/lists`)[0]).toMatchObject({ name: "Tried, not solved", rule: { status: "tried", levels: ["easy"], order: "longest_ago" } });
    expect(ruleWords({ status: "tried", levels: [], topics: ["graphs"], company: "acme", window: "30", daysAgo: 7, order: "usual", limit: 5 })).toBe("Tried, not solved · graphs · asked by acme in 30 days · 7+ days ago · up to 5");
  });

  it("opens a list: its problems, one taken out, more added", async () => {
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: PROBLEMS } });
    api.routes["DELETE /practice/demo/lists/Bookmarks/lru-cache"] = () => ({ body: { ok: true } });
    api.routes["PUT /practice/demo/lists/Bookmarks/graph-walk"] = () => ({ body: { ok: true } });
    at("/lists/b1");
    const { container } = renderLearn();
    await heading("Bookmarks");
    // Bookmarks stays.
    expect(screen.queryByRole("button", { name: "Delete" })).toBeNull();
    const table = screen.getByRole("table", { name: "Bookmarks" });
    expect(within(table).getByRole("row", { name: /Pair sum/ })).toHaveTextContent("Solved");
    await clean(container);
    await userEvent.click(within(table).getByRole("button", { name: "Take LRU cache out" }));
    await waitFor(() => expect(sent("DELETE", "/practice/demo/lists/Bookmarks/lru-cache")).toHaveLength(1));
    await userEvent.click(screen.getByRole("button", { name: "Add problems" }));
    const dialog = screen.getByRole("dialog", { name: "Add problems" });
    await userEvent.type(within(dialog).getByRole("searchbox"), "walk");
    await waitFor(() => expect(within(dialog).getAllByRole("listitem")).toHaveLength(1));
    await userEvent.click(within(dialog).getByRole("button", { name: "Add Graph walk" }));
    await waitFor(() => expect(sent("PUT", "/practice/demo/lists/Bookmarks/graph-walk")).toHaveLength(1));
  });
});

describe("what a list holds apart from problems", () => {
  it("names quiz questions as such, and says how many more a company's lock keeps back", async () => {
    api.routes[`GET ${S}/lists/b1`] = () => ({ body: { ...SPACE_LIST, locked: 7 } });
    at("/lists/b1");
    const { container } = renderLearn();
    await heading("Bookmarks");
    expect(within(screen.getByRole("table", { name: "Bookmarks" })).queryByRole("link", { name: "Big O walk" })).toBeNull();
    expect(within(screen.getByRole("table", { name: "Quiz questions in Bookmarks" })).getByRole("link", { name: "Big O walk" })).toBeVisible();
    expect(screen.getByText("7 more problems with company access.")).toBeVisible();
    await clean(container);
  });
});

describe("My lists while staff have the screen off (the preview)", () => {
  it("is the older page, which keeps the list chosen on it after a change", async () => {
    api.routes[`GET ${S}/lists`] = () => ({ status: 403, body: { error: "off", message: "This is not open on this site" } });
    at("/lists");
    renderLearn();
    const lists = await screen.findByRole("list", { name: "Your lists" }, wait);
    const own = within(lists).getAllByRole("button")[1]!;
    await userEvent.click(own);
    const [first] = LISTS[1]!.problems;
    api.routes[`DELETE /practice/demo/lists/${LISTS[1]!.name}/${first!.slug}`] = () => ({ body: { ok: true } });
    const asked = () => api.calls.filter((c) => c.path === `${S}/lists`).length;
    const before = asked();
    await userEvent.click(screen.getByRole("button", { name: new RegExp(`^Take ${first!.title} out`) }));
    await waitFor(() => expect(asked()).toBeGreaterThan(before));
    await waitFor(() => expect(within(screen.getByRole("list", { name: "Your lists" })).getAllByRole("button")[1]).toHaveAttribute("aria-pressed", "true"));
  });
});

describe("Companies", () => {
  it("orders them by the window chosen, and finds one by region and name", async () => {
    at("/companies");
    const { container } = renderLearn();
    await heading(SPACE_COMPANIES.title);
    const names = () => within(screen.getByRole("list", { name: "Companies" })).getAllByRole("link").map((l) => l.textContent);
    expect(names()[0]).toContain("5 problems");
    await userEvent.click(screen.getByRole("radio", { name: "30 days" }));
    expect(names()[0]).toContain("Beta");
    await userEvent.click(screen.getByRole("radio", { name: "Global" }));
    expect(names()).toHaveLength(1);
    await userEvent.type(screen.getByRole("searchbox", { name: "Search companies" }), "zzz");
    expect(screen.getByRole("heading", { name: "No company by that name" })).toBeVisible();
    await clean(container);
  });

  it("opens one on staff's window, asks again for another, and aims for it", async () => {
    api.routes["PUT /practice/demo/companies/acme/target"] = () => ({ body: { ok: true } });
    const asked: (string | null)[] = [];
    api.routes[`GET ${S}/companies/acme`] = (url) => {
      asked.push(url.searchParams.get("window"));
      return { body: { ...SPACE_COMPANY, window: url.searchParams.get("window") ?? "90" } };
    };
    at("/companies/acme");
    const { container } = renderLearn();
    await heading("Acme");
    const table = screen.getByRole("table", { name: "What Acme was reported asking" });
    expect(within(table).getByRole("row", { name: /Pair sum/ })).toHaveTextContent("3×");
    expect(screen.getByRole("link", { name: /Acme, SDE intern/ })).toHaveAttribute("href", "/practice/demo/experiences/e-1");
    await clean(container);
    await userEvent.click(screen.getByRole("radio", { name: /60 days/ }));
    await waitFor(() => expect(asked).toEqual([null, "60"]));
    // A list is made of the window shown, and opens.
    api.routes[`POST ${S}/companies/acme/list`] = () => ({ body: { id: "b1", name: "Acme", added: 1, problems: 2 } });
    await userEvent.click(screen.getByRole("button", { name: "Aim for it" }));
    await waitFor(() => expect(sent("PUT", "/practice/demo/companies/acme/target")).toEqual([{ on: true }]));
    expect(screen.getByRole("link", { name: "See all" })).toHaveAttribute("href", "/practice/demo/experiences?company=acme");
    await userEvent.click(screen.getByRole("button", { name: "Save as a list" }));
    await waitFor(() => expect(window.location.pathname).toBe("/practice/demo/lists/b1"));
    expect(sent("POST", `${S}/companies/acme/list`)).toEqual([{ window: "60" }]);
  });

  it("says so when there is no such company, when the page is off, and when it fails", async () => {
    at("/companies/nobody");
    const { unmount } = renderLearn();
    expect(await screen.findByRole("heading", { name: "No such company" }, wait)).toBeVisible();
    unmount();
    api.routes[`GET ${S}/companies`] = () => ({ status: 403, body: { error: "off", message: "This is not open on this site" } });
    at("/companies");
    const off = renderLearn();
    expect(await screen.findByRole("heading", { name: "Not open on this site" }, wait)).toBeVisible();
    off.unmount();
    api.routes[`GET ${S}/companies`] = () => ({ status: 500, body: { error: "internal" } });
    renderLearn();
    expect(await screen.findByRole("button", { name: /try again/i }, wait)).toBeVisible();
  });
});

describe("Interview experiences", () => {
  it("asks the API for what is filtered, a page at a time", async () => {
    const asked: string[] = [];
    api.routes[`GET ${S}/experiences`] = (url) => {
      asked.push(url.search);
      return { body: { ...SPACE_EXPERIENCES, counts: { experiences: 120, companies: 60 } } };
    };
    at("/experiences");
    const { container } = renderLearn();
    await heading("Interview experiences");
    expect(await screen.findByText(/120 write-ups about 60 companies/, {}, wait)).toBeVisible();
    await clean(container);
    await userEvent.click(screen.getByRole("button", { name: "Next page" }));
    await waitFor(() => expect(asked.at(-1)).toContain("page=1"));
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Result" }), "offer");
    await waitFor(() => expect(asked.at(-1)).toContain("verdict=offer"));
    // A new filter starts from the first page.
    expect(asked.at(-1)).toContain("page=0");
    await userEvent.type(screen.getByRole("searchbox"), "sde");
    await waitFor(() => expect(asked.at(-1)).toContain("q=sde"), wait);
  });

  it("opens one round by round, with its problems; helpful and flagged once signed in", async () => {
    api.routes["PUT /practice/demo/experiences/e-1/vote"] = () => ({ status: 204, body: null });
    api.routes["POST /practice/demo/experiences/e-1/flag"] = () => ({ body: { flagged: true, held: false } });
    at("/experiences/e-1");
    const { container } = renderLearn();
    await heading("Acme, SDE intern");
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual(expect.arrayContaining(["Coding", "HR", "Advice for the next person"]));
    expect(screen.getByRole("link", { name: "Pair sum" })).toHaveAttribute("href", "/practice/demo/problems/pair-sum");
    await clean(container);
    await userEvent.click(screen.getByRole("button", { name: "Helpful, 4" }));
    await waitFor(() => expect(sent("PUT", "/practice/demo/experiences/e-1/vote")).toHaveLength(1));
    await userEvent.click(screen.getByRole("button", { name: "Something is wrong here" }));
    const dialog = screen.getByRole("dialog", { name: "Tell us what is wrong" });
    await userEvent.click(within(dialog).getByRole("radio", { name: "It is about another company" }));
    await userEvent.click(within(dialog).getByRole("button", { name: "Send" }));
    await waitFor(() => expect(sent("POST", "/practice/demo/experiences/e-1/flag")).toEqual([{ reason: "wrong_company", note: "" }]));
  });

  it("one's own says where it stands, and cannot be voted for", async () => {
    api.routes[`GET ${S}/experiences/e-1`] = () => ({ body: { ...SPACE_EXPERIENCE, mine: true, status: "pending" } });
    at("/experiences/e-1");
    renderLearn();
    await heading("Acme, SDE intern");
    expect(screen.getByText(/Our team is reading it/)).toBeVisible();
    expect(screen.queryByRole("button", { name: /Helpful/ })).toBeNull();
  });

  it("is written with a draft kept, without a name unless chosen, and sent", async () => {
    api.routes["GET /practice/demo/companies"] = () => ({ body: { companies: [{ slug: "acme", name: "Acme", problems: 1, experiences: 0 }] } });
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: PROBLEMS } });
    api.routes["POST /practice/demo/experiences"] = () => ({ status: 201, body: { id: "e-1" } });
    at("/experiences/new");
    const { container } = renderLearn();
    await heading("Write about your interview");
    await userEvent.selectOptions(await screen.findByRole("combobox", { name: "Company" }), await screen.findByRole("option", { name: "Acme" }));
    await userEvent.type(screen.getByRole("textbox", { name: "Role" }), "SDE");
    const month = screen.getByLabelText("Month of the interview");
    await userEvent.type(month, "2026-09");
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Kind of round" }), "Coding");
    expect(screen.getByRole("button", { name: "Send to our team" })).toBeDisabled();
    await userEvent.type(screen.getByRole("textbox", { name: "What was asked" }), "Graphs");
    await userEvent.type(screen.getByRole("searchbox", { name: /Problems on this site/ }), "walk");
    await userEvent.click(await screen.findByRole("button", { name: "Link Graph walk" }));
    expect(screen.getByRole("checkbox", { name: "Show my name on it" })).not.toBeChecked();
    await clean(container);
    await waitFor(() => expect(sent("PUT", `${S}/experiences/draft`).at(-1)).toMatchObject({ body: { company: "acme", rounds: [{ problemSlugs: ["graph-walk"] }] } }), wait);
    await userEvent.click(screen.getByRole("button", { name: "Send to our team" }));
    await waitFor(() => expect(window.location.pathname).toBe("/practice/demo/experiences/e-1"));
    expect(sent("POST", "/practice/demo/experiences")[0]).toMatchObject({ company: "acme", role: "SDE", interviewed: "2026-09", anonymous: true, rounds: [{ kind: "Coding", asked: "Graphs", problemSlugs: ["graph-walk"] }] });
    // The draft is gone once sent.
    expect(sent("PUT", `${S}/experiences/draft`).at(-1)).toEqual({ body: null });
  }, 20_000);

  it("opens on the company in the address, keeps it there, and starts one's own about it", async () => {
    api.routes["GET /practice/demo/companies"] = () => ({ body: { companies: [{ slug: "acme", name: "Acme", problems: 1, experiences: 0 }] } });
    const asked: string[] = [];
    api.routes[`GET ${S}/experiences`] = (url) => {
      asked.push(url.search);
      return { body: SPACE_EXPERIENCES };
    };
    at("/experiences?company=acme");
    renderLearn();
    const company = await screen.findByRole("combobox", { name: "Company" }, wait);
    expect(company).toHaveValue("acme");
    expect(asked[0]).toContain("company=acme");
    // Below the floor, no count is said of the site; a filter says what it found.
    expect(within(company).getByRole("option", { name: "Acme" })).toBeInTheDocument();
    expect(screen.getByText("13 write-ups")).toBeVisible();
    await userEvent.selectOptions(company, "");
    expect(window.location.search).toBe("");
    await waitFor(() => expect(screen.queryByText("13 write-ups")).toBeNull());
    await userEvent.selectOptions(company, "acme");
    expect(window.location.search).toBe("?company=acme");
    await userEvent.click(screen.getByRole("link", { name: "Write about yours" }));
    await heading("Write about your interview");
    expect(await screen.findByRole("option", { name: "Acme" }, wait)).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: "Company" })).toHaveValue("acme");
  });

  it("keeps the last words when the form is left at once, and opens on them again", async () => {
    const kept = () => (sent("PUT", `${S}/experiences/draft`).at(-1) as { body: unknown } | undefined)?.body;
    at("/experiences/new");
    renderLearn();
    await userEvent.type(await screen.findByRole("textbox", { name: "Role" }, wait), "Backend intern");
    await userEvent.click(screen.getByRole("link", { name: "All write-ups" }));
    await userEvent.click(await screen.findByRole("link", { name: "Write about yours" }, wait));
    expect(await screen.findByRole("textbox", { name: "Role" }, wait)).toHaveValue("Backend intern");
    await waitFor(() => expect(kept()).toMatchObject({ role: "Backend intern" }));
    await userEvent.type(screen.getByRole("textbox", { name: /Advice/ }), "x");
    await waitFor(() => expect(kept()).toMatchObject({ role: "Backend intern", tips: "x" }), wait);
  }, 20_000);

  it("not sent: keeps the last words first, and says they are safe only when they are", async () => {
    api.routes["GET /practice/demo/companies"] = () => ({ body: { companies: [{ slug: "acme", name: "Acme", problems: 1, experiences: 0 }] } });
    api.routes[`GET ${S}/experiences/draft`] = () => ({ body: { body: { company: "acme", role: "SDE", interviewed: "2026-09", verdict: "offer", rounds: [{ kind: "Coding", asked: "First", problemSlugs: [] }], tips: "", anonymous: true }, updatedAt: "2026-10-27T10:00:00Z" } });
    api.routes["POST /practice/demo/experiences"] = () => ({ status: 503, body: { error: "unavailable" } });
    const kept = () => sent("PUT", `${S}/experiences/draft`).at(-1);
    at("/experiences/new");
    renderLearn();
    await userEvent.type(await screen.findByRole("textbox", { name: "What was asked" }, wait), " and more");
    await userEvent.click(screen.getByRole("button", { name: "Send to our team" }));
    expect(await screen.findByRole("alert", {}, wait)).toHaveTextContent("Your draft is safe");
    expect(kept()).toMatchObject({ body: { rounds: [{ asked: "First and more" }] } });
    api.routes[`PUT ${S}/experiences/draft`] = () => ({ status: 503, body: { error: "unavailable" } });
    await userEvent.type(screen.getByRole("textbox", { name: "What was asked" }), "!");
    await userEvent.click(screen.getByRole("button", { name: "Send to our team" }));
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Your words stay on this page"), wait);
  }, 20_000);

  it("says what is not saved, and offers Reload, when the host checks the browser first", async () => {
    api.routes[`PUT ${S}/experiences/draft`] = () => CHECK;
    at("/experiences/new");
    renderLearn();
    await userEvent.type(await screen.findByRole("textbox", { name: /Advice/ }, wait), "Sleep well");
    expect(await screen.findByRole("alert", {}, wait)).toHaveTextContent("What you wrote last is not saved yet: copy it");
    expect(screen.getByRole("button", { name: "Reload" })).toBeVisible();
    expect(screen.getByRole("textbox", { name: /Advice/ })).toHaveValue("Sleep well");
  }, 20_000);

  it("asks a visitor to sign in before they write", async () => {
    localStorage.clear();
    at("/experiences/new");
    renderLearn();
    expect(await screen.findByRole("heading", { name: "Sign in to write about your interview" }, wait)).toBeVisible();
  });
});

describe("My posts", () => {
  it("says where each stands; only what is not published can be deleted, and a name comes off", async () => {
    api.routes[`DELETE ${S}/posts/experience/e-9`] = () => ({ status: 204, body: null });
    api.routes[`POST ${S}/posts/experience/e-9/unname`] = () => ({ status: 204, body: null });
    at("/posts");
    const { container } = renderLearn();
    await heading("My posts");
    expect((await screen.findAllByRole("tab", {}, wait)).map((t) => t.textContent)).toEqual(["All, 3", "Write-ups, 2", "Solutions, 1"]);
    expect(screen.getAllByRole("button", { name: /^Delete/ })).toHaveLength(1);
    expect(screen.getAllByRole("button", { name: /Take my name off/ })).toHaveLength(1);
    await clean(container);
    await userEvent.click(screen.getByRole("button", { name: /Take my name off/ }));
    await userEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Take it off" }));
    await waitFor(() => expect(sent("POST", `${S}/posts/experience/e-9/unname`)).toHaveLength(1));
    await userEvent.click(screen.getByRole("button", { name: "Delete Acme, SDE intern" }));
    await userEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Delete it" }));
    await waitFor(() => expect(sent("DELETE", `${S}/posts/experience/e-9`)).toHaveLength(1));
  });

  it("is empty with one next step", async () => {
    api.routes[`GET ${S}/posts`] = () => ({ body: { ...SPACE_POSTS, posts: [], counts: { experience: 0, solution: 0, comment: 0, story: 0 } } });
    at("/posts");
    renderLearn();
    expect(await screen.findByRole("heading", { name: "You have not posted anything yet" }, wait)).toBeVisible();
    expect(screen.getByRole("link", { name: "Write about an interview" })).toHaveAttribute("href", "/practice/demo/experiences/new");
  });
});

describe("the profile", () => {
  it("opens with every part a server may list, those it adds of its own too", async () => {
    api.routes[`GET ${S}/profile`] = () => ({ body: { ...SPACE_PROFILE, sections: PROFILE_SECTION_IDS } });
    at("/profile");
    const { unmount } = renderLearn();
    await heading(SPACE_PROFILE.name);
    unmount();
    // From what Today says is left to set up: straight to writing it.
    at("/profile?edit=about");
    renderLearn();
    expect(await screen.findByRole("dialog", { name: "Edit profile" }, wait)).toBeInTheDocument();
  });

  it("shows the badges Achievements gave, and no such section to others when there is none", async () => {
    at("/profile");
    const { unmount } = renderLearn();
    const badges = await screen.findByRole("region", { name: "Badges" });
    expect(within(badges).getAllByRole("listitem").map((li) => li.textContent)).toEqual(SPACE_PROFILE.badges.map((b) => b.title));
    unmount();
    api.routes[`GET ${S}/profiles/aarav`] = () => ({ body: { ...SPACE_OPEN, badges: [] } });
    at("/profile/aarav");
    renderLearn(undefined, { features: ["publicProfile"] });
    expect(await screen.findByRole("region", { name: "Skills" })).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Badges" })).toBeNull();
  });

  it("shows the year with its contests in words, what was solved, and a way to fill each part; no share while the site keeps it off", async () => {
    at("/profile");
    const { container } = renderLearn();
    await heading("Aarav Sharma");
    expect(screen.getByRole("img", { name: "6 things done on 4 days in the last year; at most 3 days in a row." })).toBeInTheDocument();
    const what = screen.getByRole("combobox", { name: "What to show" });
    await userEvent.selectOptions(what, "Contests");
    expect(screen.getByRole("img", { name: /^1 contest taken on 1 day / })).toBeInTheDocument();
    await userEvent.selectOptions(what, "Everything");
    expect(screen.queryByRole("button", { name: "Share" })).toBeNull();
    expect(screen.getByText(/Only you can see this page/)).toBeVisible();
    expect(screen.getByRole("button", { name: "Add a project" })).toBeVisible();
    // Skills and links stand at the left under the badges; work, projects and studies beside them; what is empty is in one card.
    const left = screen.getByRole("region", { name: "Badges" }).parentElement;
    expect(screen.getByRole("region", { name: "Skills" }).parentElement).toBe(left);
    expect(screen.getByRole("region", { name: "Work" }).parentElement).not.toBe(left);
    expect(screen.queryByRole("region", { name: "Projects" })).toBeNull();
    expect(within(screen.getByRole("region", { name: "Fill in the rest" })).getByRole("button", { name: "Add a project" })).toBeVisible();
    await userEvent.click(screen.getByRole("button", { name: "Show all 7" }));
    expect(screen.getByText("greedy")).toBeVisible();
    await clean(container);
  });

  it("says the streak as the API counts it, days off and all, whatever is shown; the longest run of what is shown has its own name", async () => {
    at("/profile");
    renderLearn();
    await heading("Aarav Sharma");
    const card = screen.getByRole("region", { name: "Aarav Sharma" });
    expect(within(card).getByText("12 day streak, longest 14")).toBeInTheDocument();
    expect(screen.getByText("4 active days, longest run 3 days")).toBeInTheDocument();
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "What to show" }), "Problems");
    expect(within(card).getByText("12 day streak, longest 14")).toBeInTheDocument();
    expect(screen.getByText("3 active days, longest run 2 days")).toBeInTheDocument();
  });

  it("shows a past year from the drop-down, and offers another try when it does not load", async () => {
    at("/profile");
    const { container } = renderLearn();
    await heading("Aarav Sharma");
    const year = screen.getByRole("combobox", { name: "Year" });
    expect(within(year).getAllByRole("option").map((o) => o.textContent)).toEqual(["Last 12 months", "2026", "2025"]);
    expect(sent("GET", `${S}/profile/activity`)).toEqual([]);
    await userEvent.selectOptions(year, "2025");
    expect(await screen.findByRole("heading", { name: "5 things done in 2025" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "5 things done on 2 days in 2025; at most 2 days in a row." })).toBeInTheDocument();
    await clean(container);
    api.routes[`GET ${S}/profile/activity`] = () => ({ status: 500, body: { error: "internal" } });
    await userEvent.selectOptions(year, "2026");
    expect(await screen.findByText(/That year could not load\./, {}, wait)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Try again" })).toBeInTheDocument();
    await userEvent.selectOptions(year, "Last 12 months");
    expect(screen.getByRole("heading", { name: "6 things done in the last year" })).toBeInTheDocument();
  });

  it("saves a part with the rest of what was written", async () => {
    api.routes[`PUT ${S}/profile`] = () => ({ body: SPACE_PROFILE.body });
    at("/profile");
    renderLearn();
    await userEvent.click(await screen.findByRole("button", { name: "Add a project" }, wait));
    const dialog = await screen.findByRole("dialog", { name: "Projects" });
    await userEvent.type(within(dialog).getByRole("textbox", { name: "Name" }), "Bus tracker");
    await userEvent.type(within(dialog).getByRole("textbox", { name: /Made with/ }), "React, Go");
    await clean(dialog);
    await userEvent.click(within(dialog).getByRole("button", { name: "Save" }));
    await waitFor(() => expect(sent("PUT", `${S}/profile`)).toEqual([{ ...SPACE_PROFILE.body, projects: [{ title: "Bus tracker", what: "", link: "", tech: ["React", "Go"] }] }]));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("opens to others only with a username and the learner's word, keeping back what they say first; and closes", async () => {
    let open = { ...SPACE_PROFILE.open, allowed: true };
    api.routes[`GET ${S}/profile`] = () => ({ body: { ...SPACE_PROFILE, open } });
    api.routes[`PUT ${S}/profile`] = () => ({ body: SPACE_PROFILE.body });
    api.routes[`PUT ${S}/profile/open`] = () => {
      open = open.on ? { ...open, on: false } : { ...open, on: true, username: "aarav" };
      return { body: open };
    };
    at("/profile");
    renderLearn();
    await userEvent.click(await screen.findByRole("button", { name: "Share" }, wait));
    const dialog = await screen.findByRole("dialog", { name: "Share your profile" });
    const go = within(dialog).getByRole("button", { name: "Open to others" });
    await userEvent.type(within(dialog).getByRole("textbox"), "aarav");
    expect(go).toBeDisabled();
    await userEvent.click(within(dialog).getByRole("checkbox", { name: "Work" }));
    await userEvent.click(within(dialog).getByRole("checkbox", { name: "I am 18 or older" }));
    await clean(dialog);
    await userEvent.click(go);
    await waitFor(() => expect(sent("PUT", `${S}/profile/open`)).toEqual([{ on: true, username: "aarav", adult: true }]));
    expect(sent("PUT", `${S}/profile`)[0]).toMatchObject({ keptBack: ["work"] });
    await userEvent.click(await screen.findByRole("button", { name: "Sharing" }, wait));
    await userEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Close to others" }));
    await waitFor(() => expect(sent("PUT", `${S}/profile/open`).at(-1)).toEqual({ on: false }));
  });

  it("says why it stays private for one who told a contest they are under 18, and offers no sharing", async () => {
    api.routes[`GET ${S}/profile`] = () => ({ body: { ...SPACE_PROFILE, open: { ...SPACE_PROFILE.open, allowed: true, under18: true } } });
    at("/profile");
    renderLearn();
    expect(await screen.findByText(/You told a contest that you are under 18/, {}, wait)).toBeVisible();
    expect(screen.queryByRole("button", { name: "Share" })).toBeNull();
  });

  it("another learner's shows what they show and nothing to edit, and asks search engines to pass", async () => {
    localStorage.clear();
    api.routes[`GET ${S}/profiles/aarav`] = () => ({ body: SPACE_OPEN });
    at("/profile/aarav");
    const { container, unmount } = renderLearn();
    await heading("Aarav Sharma");
    expect(screen.getByText(/@aarav/)).toBeVisible();
    expect(document.head.querySelector('meta[name="robots"][content="noindex"]')).not.toBeNull();
    // An empty part, and the year they kept back, are not mentioned.
    for (const name of ["Projects", "Solved", "Fill in the rest"]) expect(screen.queryByRole("heading", { name })).toBeNull();
    expect(screen.queryByRole("combobox", { name: "Year" })).toBeNull();
    expect(within(container.querySelector<HTMLElement>(".lpr-page")!).queryByRole("button", { name: /edit|add/i })).toBeNull();
    await clean(container);
    unmount();
    expect(document.head.querySelector('meta[name="robots"][content="noindex"]')).toBeNull();
    at("/profile/nobody");
    renderLearn();
    expect(await screen.findByRole("heading", { name: "No such profile" }, wait)).toBeVisible();
  });

  it("reads a write-up's start as plain words", () => {
    expect(plain("## Coding\nOne on **two pointers**, `n` up to [10](https://x.example)\n```cpp\nint a;\n```")).toBe("Coding One on two pointers, n up to 10");
  });

  it("shades and adds up days", () => {
    expect([0, 1, 3, 6, 20].map(shade)).toEqual([0, 1, 2, 3, 4]);
    const d = SPACE_PROFILE.days;
    expect(doneOn(d[1]!, "all")).toBe(2);
    expect(heatTotals(d, "problems", "2026-10-01")).toEqual({ done: 3, active: 2, best: 2 });
  });
});

describe("the home page's card", () => {
  it("names the latest write-ups, says a count only when the API gives one, and is not there when staff turn it off", async () => {
    at("/aaj");
    const { unmount } = renderLearn();
    const card = await screen.findByRole("region", { name: "Interview experiences" }, wait);
    expect(card).toHaveTextContent("120 write-ups");
    expect(card).not.toHaveTextContent(/compan/);
    expect(within(card).getByRole("link", { name: /Acme, SDE intern/ })).toHaveAttribute("href", "/practice/demo/experiences/e-1");
    unmount();
    api.routes[`GET ${S}/experiences/card`] = () => ({ body: { card: false, title: "x", counts: { experiences: null, companies: null }, latest: [] } });
    renderLearn();
    await waitFor(() => expect(api.calls.filter((c) => c.path === `${S}/experiences/card`)).toHaveLength(2), wait);
    expect(screen.queryByRole("region", { name: "x" })).toBeNull();
  });
});
