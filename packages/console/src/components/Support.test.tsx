import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import type { ReactElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import type { DeskReport, DeskThread, HelpArticle, HelpBrief, HelpCategory, Outage } from "../learn-support-api.ts";
import type { Allowed } from "./content-kit.tsx";
import { HelpAdmin, slugOf } from "./HelpAdmin.tsx";
import type { PracticeCan } from "./Practice.tsx";
import { SupportQueue } from "./SupportQueue.tsx";

/** The desk's pages (lane E): the queue of reports, the status notice and the help pages. */

type Answer = unknown | ((body: unknown, url: URL) => unknown);
function stub(routes: Record<string, Answer>) {
  const calls: { readonly key: string; readonly url: URL; readonly body: unknown }[] = [];
  const request = vi.fn(async (path: string, init: RequestInit = {}) => {
    const url = new URL(path, "http://x");
    const key = `${init.method ?? "GET"} ${url.pathname.replace("/practice-admin", "")}`;
    const body = typeof init.body === "string" ? JSON.parse(init.body) : undefined;
    calls.push({ key, url, body });
    if (!(key in routes)) throw new ConsoleError(404, "not_found");
    const answer = routes[key];
    return typeof answer === "function" ? (answer as (b: unknown, u: URL) => unknown)(body, url) : answer;
  });
  return { client: { request } as unknown as ConsoleClient, calls, of: (key: string) => calls.filter((c) => c.key === key) };
}
const can = (support: Allowed): PracticeCan => ({ manage: false, write: false, read: false, readLearners: false, bank: false, desk: { moderate: "no", fulfil: "no", support } }) as unknown as PracticeCan;
const show = (ui: ReactElement) => render(<QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>{ui}</QueryClientProvider>);
async function serious(container: Element) {
  const result = await axe.run(container, { rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"] });
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id);
}
afterEach(() => vi.restoreAllMocks());

const REPORT: DeskReport = {
  id: "r1",
  kind: "problem",
  ref: { id: "p1", slug: "two-sum", title: "Two Sum" },
  topic: "tests",
  body: "Test 4 is wrong",
  status: "open",
  createdAt: "2026-12-22T06:00:00.000Z",
  updatedAt: "2026-12-22T06:00:00.000Z",
  learner: { id: "l1", name: "Asha", email: "asha@example.com" },
  device: "Chrome on Windows",
  assigned: null,
  version: 1,
  waiting: true,
  same: 2,
};
const COUNTS = { open: 1, in_progress: 0, fixed: 3, closed: 0 };
const OUTAGE: Outage = { id: "o1", level: "down", title: "Code does not run", body: "We are on it.", startedAt: "2026-12-23T05:00:00.000Z", fixedAt: null, version: 1, updatedBy: "Ravi", updatedAt: "2026-12-23T05:00:00.000Z" };
const queue = { counts: COUNTS, reports: [REPORT], next: null };

describe("the queue of reports", () => {
  it("opens a report, answers it, notes something for the desk and moves it on", async () => {
    let thread: DeskThread = { report: REPORT, messages: [] };
    const s = stub({
      "GET /outages": { outages: [] },
      "GET /reports": queue,
      "GET /reports/r1": () => thread,
      "POST /reports/r1/messages": (body: unknown) => {
        const { body: text, internal } = body as { body: string; internal: boolean };
        thread = { report: { ...REPORT, status: "in_progress", assigned: { id: "s1", name: "Ravi" }, version: 2 }, messages: [...thread.messages, { id: `m${thread.messages.length}`, author: "staff", body: text, at: "2026-12-23T06:00:00.000Z", internal, staffName: "Ravi" }] };
        return thread;
      },
      "PATCH /reports/r1": (body: unknown) => {
        thread = { ...thread, report: { ...thread.report, status: (body as { status: "fixed" }).status, version: 3 } };
        return thread;
      },
    });
    const { container } = show(<SupportQueue client={s.client} can={can("yes")} />);
    await userEvent.click(await screen.findByRole("button", { name: "Two Sum" }));
    const one = await screen.findByRole("region", { name: "Two Sum" });
    expect(within(one).getByText("Asha (asha@example.com)")).toBeInTheDocument();
    expect(await serious(container)).toEqual([]);
    await userEvent.type(within(one).getByRole("textbox", { name: "Reply to the learner" }), "Thank you, fixing it");
    await userEvent.click(within(one).getByRole("button", { name: "Send reply" }));
    expect(await within(one).findByText("Thank you, fixing it")).toBeInTheDocument();
    await userEvent.click(within(one).getByRole("checkbox", { name: /Only for the desk/ }));
    await userEvent.type(within(one).getByRole("textbox", { name: "Note for the desk" }), "Ask the author");
    await userEvent.click(within(one).getByRole("button", { name: "Save note" }));
    expect(await within(one).findByText("Only the desk sees this")).toBeInTheDocument();
    expect(s.of("POST /reports/r1/messages").map((c) => c.body)).toEqual([
      { body: "Thank you, fixing it", internal: false },
      { body: "Ask the author", internal: true },
    ]);
    await userEvent.selectOptions(within(one).getByRole("combobox", { name: "Standing" }), "Fixed");
    await waitFor(() => expect(s.of("PATCH /reports/r1")[0]?.body).toEqual({ status: "fixed", version: 2 }));
    // The others on the same problem.
    await userEvent.click(within(one).getByRole("button", { name: "Show them" }));
    await waitFor(() => expect(s.of("GET /reports").at(-1)!.url.searchParams.get("ref")).toBe("p1"));
  });

  it("filters, searches, pages, and says when nothing waits", async () => {
    const s = stub({ "GET /outages": { outages: [] }, "GET /reports": (_: unknown, url: URL) => (url.searchParams.get("mine") === "true" ? { counts: COUNTS, reports: [], next: null } : url.searchParams.get("after") === null ? { ...queue, next: "x~r1" } : { ...queue, reports: [{ ...REPORT, id: "r2", ref: null, kind: "other" }] }) });
    show(<SupportQueue client={s.client} can={can("yes")} />);
    await userEvent.click(await screen.findByRole("button", { name: "Show more" }));
    expect(await screen.findByRole("button", { name: "General" })).toBeInTheDocument();
    expect(s.of("GET /reports").at(-1)!.url.searchParams.get("after")).toBe("x~r1");
    await userEvent.type(screen.getByRole("searchbox", { name: "Search" }), "asha{Enter}");
    await waitFor(() => expect(s.of("GET /reports").at(-1)!.url.searchParams.get("q")).toBe("asha"));
    await userEvent.click(screen.getByRole("checkbox", { name: "Taken by me" }));
    expect(await screen.findByText("No report matches.")).toBeInTheDocument();
  });

  it("asks for two-step sign-in, or says whose page it is, without asking the server", async () => {
    const s = stub({});
    const first = show(<SupportQueue client={s.client} can={can("two-step")} />);
    expect(screen.getByText(/Turn on two-step sign-in/)).toBeInTheDocument();
    first.unmount();
    show(<HelpAdmin client={s.client} can={can("no")} />);
    expect(screen.getByText(/Only the owner and the Support role/)).toBeInTheDocument();
    expect(s.calls).toEqual([]);
  });
});

describe("the status notice", () => {
  it("is written, then marked fixed; a stale save shows the newest", async () => {
    let outages: Outage[] = [];
    const s = stub({
      "GET /reports": { ...queue, reports: [] },
      "GET /outages": () => ({ outages }),
      "POST /outages": () => {
        outages = [OUTAGE];
        return OUTAGE;
      },
      "PUT /outages/o1": (body: unknown) => {
        if ((body as { version: number }).version === 1 && outages[0]!.version === 2) throw new ConsoleError(409, "stale");
        outages = [{ ...OUTAGE, version: 2, fixedAt: "2026-12-23T06:00:00.000Z" }];
        return outages[0];
      },
    });
    const { container } = show(<SupportQueue client={s.client} can={can("yes")} />);
    expect(await screen.findByText("All well")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Say something is wrong" }));
    await userEvent.type(screen.getByRole("textbox", { name: /What is wrong/ }), "Code does not run");
    await userEvent.click(screen.getByRole("button", { name: "Show it" }));
    await userEvent.click(await screen.findByRole("button", { name: 'Mark fixed: "Code does not run"' }));
    expect(await screen.findByText("Past notices (1)")).toBeInTheDocument();
    expect(s.of("PUT /outages/o1")[0]!.body).toEqual({ level: "down", title: "Code does not run", body: "We are on it.", fixed: true, version: 1 });
    expect(await serious(container)).toEqual([]);
  });
});

const CATEGORY: HelpCategory = { id: "c1", slug: "running-code", title: { en: "Running code", hg: "Code chalana" }, icon: "code", position: 1, version: 1 };
const PAGE: HelpArticle = { id: "a1", slug: "time-limit", categoryId: "c1", kind: "fix", title: { en: "Time limit", hg: "Samay seema" }, body: { en: "Too **slow**.", hg: "Bahut dheema." }, keywords: "TLE", position: 1, published: false, version: 1, updatedBy: "Ravi", updatedAt: "2026-12-22T06:00:00.000Z" };
const brief = ({ body: _, ...rest }: HelpArticle): HelpBrief => rest;

describe("the help pages", () => {
  it("start from the starter pages", async () => {
    let help: unknown = { categories: [], articles: [] };
    const s = stub({
      "GET /help": () => help,
      "POST /help/starter": () => {
        help = { categories: [CATEGORY], articles: [brief(PAGE)] };
        return { added: 1 };
      },
    });
    show(<HelpAdmin client={s.client} can={can("yes")} />);
    await userEvent.click(await screen.findByRole("button", { name: "Add starter pages" }));
    expect(await screen.findByText(/1 starter pages added as drafts/)).toBeInTheDocument();
    expect(await screen.findByRole("rowheader", { name: "Time limit" })).toBeInTheDocument();
  });

  it("change a page with a preview, keeping a Hinglish text stored before, and publish one from the list", async () => {
    const s = stub({ "GET /help": { categories: [CATEGORY], articles: [brief(PAGE)] }, "GET /help/articles/a1": PAGE, "PUT /help/articles/a1": (body: unknown) => ({ ...PAGE, ...(body as object) }) });
    const { container } = show(<HelpAdmin client={s.client} can={can("yes")} />);
    await userEvent.click(await screen.findByRole("button", { name: 'Publish "Time limit"' }));
    await waitFor(() => expect(s.of("PUT /help/articles/a1")[0]?.body).toMatchObject({ published: true, version: 1, body: PAGE.body }));
    expect(s.of("PUT /help/articles/a1")[0]!.body).not.toHaveProperty("updatedAt");
    await userEvent.click(await screen.findByRole("button", { name: 'Change "Time limit"' }));
    const preview = await screen.findByRole("region", { name: "How learners see it" });
    expect(within(preview).getByText("slow").tagName).toBe("STRONG");
    expect(screen.queryByRole("button", { name: "Hinglish" })).toBeNull();
    await userEvent.type(screen.getByRole("textbox", { name: "Question or title" }), " exceeded");
    expect(await serious(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Save page" }));
    await waitFor(() => expect(s.of("PUT /help/articles/a1")[1]?.body).toMatchObject({ title: { en: "Time limit exceeded", hg: PAGE.title.hg }, body: PAGE.body, published: false }));
    expect(await screen.findByText("Page saved as a draft.")).toBeInTheDocument();
  });

  it("makes a page's address from its title, and says when it is taken", async () => {
    const s = stub({
      "GET /help": { categories: [CATEGORY], articles: [] },
      "POST /help/articles": () => {
        throw new ConsoleError(409, "slug_taken", [], "Another page already has this address");
      },
    });
    show(<HelpAdmin client={s.client} can={can("yes")} />);
    await userEvent.click(await screen.findByRole("button", { name: 'New page in "Running code"' }));
    await userEvent.type(screen.getByRole("textbox", { name: "Question or title" }), "Why is it slow?");
    await userEvent.type(screen.getByRole("textbox", { name: /^Answer/ }), "Because.");
    await userEvent.click(screen.getByRole("button", { name: "Save page" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Another page already has this address");
    expect(s.of("POST /help/articles")[0]!.body).toMatchObject({ slug: "why-is-it-slow", categoryId: "c1", version: 0 });
    expect(slugOf("  C++ & Java: \"fast\"? ")).toBe("c-java-fast");
  });
});
