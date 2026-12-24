import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import type { BlogDraft, PublicPage } from "@parikshaa/core/browser";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import { slugOf } from "./BlogEditor.tsx";
import { HallOfFameAdmin } from "./HallOfFameAdmin.tsx";
import type { PracticeCan } from "./Practice.tsx";
import { PublicPagesAdmin } from "./PublicPagesAdmin.tsx";
import { ReferralAdmin } from "./ReferralAdmin.tsx";

/** Lane H's console pages against a stub of the console's client: every request by its method and path. axe as in BulkUpload.test.tsx. */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const none = { en: "" };
const LANDING: PublicPage = {
  seo: { title: none, description: none },
  referral: null,
  sections: [
    { id: "hero", on: true, eyebrow: none, title: { en: "Hello" }, body: none, buttons: [], items: [] },
    { id: "faq", on: false, eyebrow: none, title: none, body: none, buttons: [], items: [] },
  ],
};
const POST: BlogDraft = { slug: "two-pointers", title: { en: "Two pointers" }, summary: { en: "S" }, body: { en: "B" }, tags: ["arrays"], author: "Team", featured: false, seo: { title: none, description: none } };
const row = { id: "p1", slug: "two-pointers", title: POST.title, tags: ["arrays"], featured: false, live: false, changed: false, version: 1, views: 0, publishedAt: null, updatedBy: "Ravi", updatedAt: "2026-12-01T00:00:00Z" };

type Answer = (body: Record<string, unknown>) => unknown;
function setup(ui: "pages" | "hall" | "referral", answers: Record<string, Answer>, can: Partial<PracticeCan> = {}) {
  const asked: { readonly call: string; readonly body: Record<string, unknown> }[] = [];
  const request = vi.fn(async (path: string, init: RequestInit = {}) => {
    const call = `${init.method ?? "GET"} ${path.replace("/practice-admin", "")}`;
    const body = init.body === undefined ? {} : (JSON.parse(init.body as string) as Record<string, unknown>);
    asked.push({ call, body });
    const answer = answers[call];
    if (answer === undefined) throw new ConsoleError(404, "not_found");
    return answer(body);
  });
  const client = { request } as unknown as ConsoleClient;
  const all: PracticeCan = { manage: true, write: true, read: true, readLearners: true, bank: true, content: { read: true, edit: "yes", publish: "yes" }, ...can };
  const Page = ui === "pages" ? PublicPagesAdmin : ui === "hall" ? HallOfFameAdmin : ReferralAdmin;
  const view = render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <Page client={client} can={all} />
    </QueryClientProvider>,
  );
  return { ...view, asked, answers };
}

describe("Landing and blog", () => {
  const pages = (extra: Record<string, Answer> = {}) =>
    setup("pages", {
      "GET /public/pages": () => ({ rootSite: false, pages: [] }),
      "GET /blog": () => ({ posts: [] }),
      "GET /public/pages/landing": () => ({ id: "landing", draft: LANDING, live: null, version: 0, liveVersion: null, publishedAt: null }),
      "PUT /public/pages/landing": (b) => ({ id: "landing", draft: b["draft"], live: null, version: (b["version"] as number) + 1, liveVersion: null, publishedAt: null }),
      "POST /public/pages/landing/live": (b) => ({ id: "landing", draft: LANDING, live: LANDING, version: b["version"], liveVersion: b["live"] === true ? b["version"] : null, publishedAt: "2026-12-01T00:00:00Z" }),
      "POST /public/preview": (b) => ({ html: `<h1>${(b["draft"] as PublicPage).sections[0]!.title.en}</h1>`, note: b["kind"] === "pricing" ? "No plan is on sale" : null }),
      ...extra,
    });

  it("edits a page as a draft, previews it unsaved, and publishes only what is saved", async () => {
    const { asked, container } = pages();
    await userEvent.click(await screen.findByRole("button", { name: "Open Landing page" }));
    await screen.findByRole("heading", { name: "Landing page" });
    expect(screen.getByRole("button", { name: "Publish" })).toBeDisabled();
    await userEvent.click(screen.getByText("Edit Top"));
    const heading = screen.getAllByRole("textbox", { name: "Heading" })[0]!;
    await userEvent.clear(heading);
    await userEvent.type(heading, "Hi");
    await userEvent.click(screen.getByRole("checkbox", { name: "Show Questions" }));
    await userEvent.click(screen.getByRole("button", { name: "Move Questions up" }));
    // Before the frame is there: axe cannot enter a sandboxed one.
    expect(await violations(container)).toEqual([]);
    await userEvent.click(within(screen.getByRole("region", { name: "Preview" })).getByRole("button", { name: "Show the preview" }));
    const frame = await screen.findByTitle("Preview of the page");
    expect(frame).toHaveAttribute("sandbox", "");
    expect(asked.some((a) => a.call.startsWith("PUT"))).toBe(false);
    expect(asked.find((a) => a.call === "POST /public/preview")!.body).toEqual({ kind: "landing", draft: expect.anything() });
    expect(document.body.textContent).not.toContain("Hinglish");
    await userEvent.click(screen.getByRole("button", { name: "Save draft" }));
    await screen.findByText(/Saved as a draft/);
    const put = asked.find((a) => a.call === "PUT /public/pages/landing")!.body as { draft: PublicPage; version: number };
    expect(put.version).toBe(0);
    expect(put.draft.sections.map((s) => [s.id, s.on])).toEqual([["faq", true], ["hero", true]]);
    expect(put.draft.sections[1]!.title.en).toBe("Hi");
    await userEvent.click(screen.getByRole("button", { name: "Publish" }));
    await screen.findByText(/^Published\. Visitors/);
    expect(asked.find((a) => a.call === "POST /public/pages/landing/live")!.body).toEqual({ live: true, version: 1 });
  });

  it("says beside the preview when visitors see something else for now", async () => {
    pages({ "GET /public/pages/pricing": () => ({ id: "pricing", draft: LANDING, live: null, version: 0, liveVersion: null, publishedAt: null }) });
    await userEvent.click(await screen.findByRole("button", { name: "Open Pricing" }));
    const preview = await screen.findByRole("region", { name: "Preview" });
    expect(within(preview).queryByRole("status")).toBeNull();
    await userEvent.click(within(preview).getByRole("button", { name: "Show the preview" }));
    expect(await within(preview).findByRole("status")).toHaveTextContent("No plan is on sale");
  });

  it("says a lawyer must read a legal page, and shows where the server still found a [to fill]", async () => {
    const saved = (more: object) => ({ id: "terms", draft: { ...LANDING, sections: [{ ...LANDING.sections[0]!, title: { en: "Terms" } }] }, live: null, version: 1, liveVersion: null, publishedAt: null, ...more });
    const { container } = pages({
      "GET /public/pages/terms": () => saved({}),
      "POST /public/pages/terms/live": () => {
        throw new ConsoleError(422, "invalid", [], "hero.body: still has [to fill]; write it, then publish");
      },
    });
    await userEvent.click(await screen.findByRole("button", { name: "Open Terms" }));
    expect(await screen.findByText("A lawyer must read this page before you publish it.")).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Publish" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("hero.body: still has [to fill]");
    expect(screen.getByText("Not published")).toBeInTheDocument();
  });

  it("lists what the server refused, and says so when someone else saved", async () => {
    const { answers } = pages({
      "PUT /public/pages/landing": () => {
        throw new ConsoleError(422, "invalid", [], "hero.title: write something here; faq.items.1.to: a screen");
      },
    });
    await userEvent.click(await screen.findByRole("button", { name: "Open Landing page" }));
    await userEvent.click(await screen.findByRole("button", { name: "Save draft" }));
    expect(within(await screen.findByRole("alert")).getAllByRole("listitem")).toHaveLength(2);
    answers["PUT /public/pages/landing"] = () => {
      throw new ConsoleError(409, "stale", [], "x");
    };
    await userEvent.click(screen.getByRole("button", { name: "Save draft" }));
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Someone else saved this"));
  });

  it("writes a post whose address follows its title, then keeps the address once it was out", async () => {
    expect(slugOf("Two Pointers: when & why?")).toBe("two-pointers-when-why");
    let made = row;
    const { asked } = pages({
      "POST /blog": () => made,
      "GET /blog/p1": () => ({ ...made, draft: POST, everPublished: false }),
      "POST /blog/p1/live": (b) => (made = { ...row, live: b["live"] as boolean }),
    });
    await userEvent.click(await screen.findByRole("button", { name: "New post" }));
    await userEvent.type(screen.getByRole("textbox", { name: "Title" }), "Two pointers");
    expect(screen.getByRole("textbox", { name: /^Address/ })).toHaveValue("two-pointers");
    await userEvent.type(screen.getByRole("textbox", { name: /^Topics/ }), "Arrays, Two pointers");
    await userEvent.click(screen.getByRole("button", { name: "Save draft" }));
    await screen.findByRole("heading", { name: "Two pointers" });
    expect(asked.find((a) => a.call === "POST /blog")!.body).toMatchObject({ draft: { slug: "two-pointers", tags: ["arrays", "two-pointers"] } });
    await userEvent.click(screen.getByRole("button", { name: "Publish" }));
    await screen.findByText(/^Published\. Readers/);
    expect(screen.getByRole("textbox", { name: /^Address/ })).toHaveAttribute("readonly");
  });

  it("keeps publishing from an editor, with who may", async () => {
    setup("pages", { "GET /public/pages": () => ({ rootSite: true, pages: [{ id: "landing", version: 2, liveVersion: 1, updatedBy: "R", updatedAt: "2026-12-01T00:00:00Z", publishedAt: "2026-12-01T00:00:00Z" }] }), "GET /blog": () => ({ posts: [row] }) }, { content: { read: true, edit: "yes", publish: "no" } });
    expect(await screen.findByText("Published, changed since")).toBeInTheDocument();
    expect(await screen.findByRole("button", { name: /^Delete Two pointers\. Needs/ })).toBeDisabled();
  });

  it("lists who asked to be rung, and records a call", async () => {
    let doneAt: string | null = null;
    const { asked, container } = pages({
      "GET /public/pages": () => ({ rootSite: true, callbacks: doneAt === null ? 1 : 0, pages: [] }),
      "GET /callbacks": () => ({ callbacks: [{ id: "c1", name: "Asha", phone: "+919876543210", question: "Which plan?", askedAt: "2026-12-01T06:00:00Z", doneAt, doneBy: doneAt === null ? null : "Ravi" }] }),
      "POST /callbacks/c1/done": () => {
        doneAt = "2026-12-02T06:00:00Z";
        return {};
      },
    });
    await userEvent.click(await screen.findByRole("button", { name: "Callback requests, 1 open" }));
    expect(await screen.findByRole("link", { name: "+919876543210" })).toHaveAttribute("href", "tel:+919876543210");
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Mark done: Asha" }));
    expect(await screen.findByText("Ravi")).toBeInTheDocument();
    expect(asked.some((a) => a.call === "POST /callbacks/c1/done")).toBe(true);
    await userEvent.click(screen.getByRole("button", { name: "Landing and blog" }));
    expect(await screen.findByRole("button", { name: "Callback requests" })).toBeInTheDocument();
  });

  it("offers another try when a list cannot be read", async () => {
    setup("pages", {});
    await waitFor(() => expect(screen.getAllByRole("button", { name: "Try again" })).toHaveLength(2));
  });
});

describe("Hall of fame", () => {
  it("shows a waiting story with what was agreed, and puts it up", async () => {
    let status = "waiting";
    const entry = () => ({ storyId: "s1", shownName: "Asha V", company: "Acme", role: "SDE", story: "Two a day.", consentVersion: 1, consentAt: "2026-12-01T06:00:00Z", status, position: 0, decidedBy: null });
    const { asked, container } = setup("hall", {
      "GET /hall-of-fame": () => ({ entries: [entry()] }),
      "PUT /hall-of-fame/s1": (b) => {
        status = b["status"] as string;
        return {};
      },
    });
    expect(await screen.findByText(/Shown as Asha V\. Agreed on 1 Dec 2026/)).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Show it" }));
    expect(await screen.findByText("Shown")).toBeInTheDocument();
    expect(asked.find((a) => a.call.startsWith("PUT"))!.body).toEqual({ status: "shown", position: 0, seen: { shownName: "Asha V", consentAt: "2026-12-01T06:00:00Z" } });
  });

  it("says the learner changed it, and shows what they changed it to", async () => {
    let shownName = "Asha V";
    setup("hall", {
      "GET /hall-of-fame": () => ({ entries: [{ storyId: "s1", shownName, company: "Acme", role: "SDE", story: "Two a day.", consentVersion: 1, consentAt: "2026-12-01T06:00:00Z", status: "waiting", position: 0, decidedBy: null }] }),
      "PUT /hall-of-fame/s1": () => {
        shownName = "Another name";
        throw new ConsoleError(409, "stale", [], "The learner changed this since you opened it. Read it again before it goes up");
      },
    });
    await userEvent.click(await screen.findByRole("button", { name: "Show it" }));
    expect(await screen.findByText(/Shown as Another name/)).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("The learner changed this");
  });

  it("is for reading only without the right to write, and says when it is empty", async () => {
    setup("hall", { "GET /hall-of-fame": () => ({ entries: [] }) }, { write: false });
    expect(await screen.findByText("No learner has agreed to show a story yet.")).toBeInTheDocument();
    expect(screen.getByText(/Only an author or an owner/)).toBeInTheDocument();
  });
});

describe("Referral", () => {
  it("records a due reward as paid with how, and never offers it for one still waiting", async () => {
    let state = "due";
    const reward = (orderId: string, s: string) => ({ orderId, learner: "Asha", amountPaise: 10_000, state: s, earnedAt: "2026-12-01T00:00:00Z", dueAt: "2026-12-16T00:00:00Z", note: "", decidedBy: null });
    const { asked, container } = setup("referral", {
      "GET /referral": () => ({ codes: [{ learnerId: "l1", learner: "Asha", code: "INV-ABCD2345", createdAt: "2026-12-01T00:00:00Z", stoppedAt: null, friends: 2 }], rewards: [reward("o1", state), reward("o2", "pending")] }),
      "PUT /referral/rewards/o1": () => {
        state = "paid";
        return {};
      },
      "PUT /referral/codes/l1": () => ({}),
    });
    expect(await screen.findByText("1 to pay, ₹100")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /^Record as paid/ })).toHaveLength(1);
    await userEvent.click(screen.getByRole("button", { name: "Record as paid: Asha, ₹100" }));
    const form = screen.getByRole("form", { name: "Record a payment" });
    expect(within(form).getByRole("button", { name: "Record it as paid" })).toBeDisabled();
    await userEvent.type(within(form).getByRole("textbox", { name: /How it was paid/ }), "UPI ref 1");
    expect(await violations(container)).toEqual([]);
    await userEvent.click(within(form).getByRole("button", { name: "Record it as paid" }));
    expect(await screen.findByText("0 to pay, ₹0")).toBeInTheDocument();
    expect(asked.find((a) => a.call === "PUT /referral/rewards/o1")!.body).toEqual({ state: "paid", note: "UPI ref 1" });
    await userEvent.click(screen.getByRole("button", { name: "Stop: INV-ABCD2345" }));
    await waitFor(() => expect(asked.at(-2)!.body).toEqual({ stopped: true }));
  });
});
