import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { application, APP_ID, careers, CODE, COMPANY, fakeApi, found, fresh, refused, renderHire, signInHere, stepsAt, stopClock, violations } from "./testing.tsx";

/** "Find a job": every checked company's open jobs (docs/HIRE-V2.md §10 B48). */

beforeEach(() => {
  fresh();
  stopClock();
});
afterEach(fresh);
const FIND = "GET /hire/public/jobs";
const type = () => userEvent.setup({ delay: null });
const other = found({ company: { name: "Peepal Health", publicId: "PKC-PEEPAL" }, code: "QA22XY", title: "QA engineer", location: "", workMode: "remote", employment: "internship", expMin: 0, expMax: 0, ctc: null, skills: ["SQL"], publishedAt: "2026-12-28T06:00:00.000Z" });
/** Answers by what is asked, and keeps each question. */
function api(answer: (query: URLSearchParams) => { jobs: unknown[]; more: boolean } = () => ({ jobs: [other, found()], more: false }), more: Parameters<typeof fakeApi>[0] = {}) {
  const asked: string[] = [];
  fakeApi({
    [FIND]: (_, url) => {
      asked.push(url.searchParams.toString());
      return { body: answer(url.searchParams) };
    },
    ...more,
  });
  return asked;
}
const robots = () => document.querySelector('meta[name="robots"]');
const shown = async () => (await screen.findAllByRole("heading", { level: 2 })).map((h) => h.textContent);

describe("find a job", () => {
  it("shows each job with what its page says, to anyone, as a page search engines may list", async () => {
    api();
    const { container } = renderHire("/jobs?src=naukri");
    expect(await shown()).toEqual(["QA engineer", "Backend engineer"]);
    const cards = [...container.querySelectorAll<HTMLElement>(".hj-card")];
    expect(within(cards[1]!).getByText("Tarang Systems")).toBeInTheDocument();
    expect(within(cards[1]!).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Bengaluru", "Hybrid", "1 to 3 years", "14 to 20 lakh a year"]);
    // Nothing is said of a place or a pay the job does not say.
    expect(within(cards[0]!).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Remote", "Internship, no experience needed"]);
    expect(within(cards[0]!).getByText("Posted yesterday")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Backend engineer" })).toHaveAttribute("href", `/jobs/${COMPANY}.${CODE}?src=naukri`);
    expect(screen.getByRole("status")).toHaveTextContent("2 jobs shown");
    expect(screen.queryByRole("navigation", { name: "More jobs" })).toBeNull();
    expect(screen.getByRole("link", { name: "Find a job" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Sign in" })).toBeInTheDocument();
    expect(document.title).toBe("Find a job · Parikshaa Jobs");
    expect(robots()).toBeNull();
    expect(await violations(container)).toEqual([]);
  });

  it("looks for what is typed once the typing stops, keeps the focus, and puts it in the address", async () => {
    const asked = api((q) => ({ jobs: q.get("q") === "qa pune" ? [] : [found()], more: false }));
    renderHire("/jobs?src=naukri&page=3");
    const box = await screen.findByRole("searchbox", { name: "Role, skill, company or city" });
    await type().type(box, " qa pune ");
    expect(await screen.findByText("No job matches. Try one skill, such as SQL.")).toBeInTheDocument();
    // One question for the words, not one for each letter; and from the first page.
    expect(asked).toEqual(["page=3", "q=qa+pune"]);
    expect(window.location.search).toBe("?src=naukri&q=qa+pune");
    expect(box).toHaveFocus();
    expect(robots()).not.toBeNull();
    await type().click(screen.getByRole("link", { name: "Show every job" }));
    expect(await shown()).toEqual(["Backend engineer"]);
    expect(box).toHaveValue("");
  });

  it("narrows by work mode, place, experience and skills, all of them together", async () => {
    const asked = api();
    const { container } = renderHire("/jobs");
    const user = type();
    await user.click(await screen.findByRole("radio", { name: "Remote" }));
    await waitFor(() => expect(asked.at(-1)).toBe("mode=remote"));
    const more = screen.getByRole("button", { name: "More filters" });
    expect(more).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("textbox", { name: "Place" })).toBeNull();
    await user.click(more);
    await user.selectOptions(screen.getByRole("combobox", { name: "Your experience" }), "None yet");
    await user.type(screen.getByRole("textbox", { name: "Skills the job names" }), "SQL, , React ,SQL{Enter}");
    await user.type(screen.getByRole("textbox", { name: "Place" }), "Pune");
    await waitFor(() => expect(asked.at(-1)).toBe("place=Pune&mode=remote&years=0&skill=SQL&skill=React"));
    expect(screen.getByRole("textbox", { name: "Skills the job names" })).toHaveValue("SQL, React");
    expect(await violations(container)).toEqual([]);
  });

  it("opens as its address says, and asks nothing the server would refuse", async () => {
    const asked = api();
    renderHire("/jobs?q=sql&skills=Go&years=3&mode=anywhere&page=900");
    expect(await screen.findByRole("searchbox")).toHaveValue("sql");
    expect(screen.getByRole("combobox", { name: "Your experience" })).toHaveValue("3");
    expect(screen.getByRole("textbox", { name: "Skills the job names" })).toHaveValue("Go");
    expect(asked).toEqual(["q=sql&years=3&skill=Go"]);
  });

  it("goes from page to page, to the top each time, and back with the browser", async () => {
    const asked = api((q) => (q.get("page") === "2" ? { jobs: [found()], more: false } : { jobs: [other], more: true }));
    renderHire("/jobs?q=engineer");
    const user = type();
    await user.click(await screen.findByRole("link", { name: "Older jobs" }));
    await waitFor(async () => expect(await shown()).toEqual(["Backend engineer"]));
    expect(asked).toEqual(["q=engineer", "q=engineer&page=2"]);
    expect(screen.getByRole("region", { name: "Jobs" })).toHaveFocus();
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
    expect(screen.queryByRole("link", { name: "Older jobs" })).toBeNull();
    expect(screen.getByRole("link", { name: "Newer jobs" })).toHaveAttribute("href", "/jobs?q=engineer");
    act(() => window.history.back());
    await waitFor(async () => expect(await shown()).toEqual(["QA engineer"]));
  });

  it("marks what they applied for, and puts what waits for them first", async () => {
    signInHere();
    api(undefined, { "GET /candidate/applications": () => ({ body: { applications: [application()] } }) });
    const { container } = renderHire("/jobs");
    expect(await screen.findByRole("link", { name: /^Your turn: online test at Tarang Systems/ })).toHaveAttribute("href", `/my/${APP_ID}`);
    const cards = [...container.querySelectorAll<HTMLElement>(".hj-card")];
    expect(cards.map((c) => within(c).queryByText("Applied") !== null)).toEqual([false, true]);
    expect(await violations(container)).toEqual([]);
  });

  it("does not call a withdrawn application applied, nor the same code at another company", async () => {
    signInHere();
    const elsewhere = application({ id: "another-one", company: { name: "Peepal Health", publicId: "PKC-PEEPAL", paused: false }, steps: stepsAt(0), test: null });
    api(undefined, { "GET /candidate/applications": () => ({ body: { applications: [application({ status: "withdrawn", test: null }), elsewhere] } }) });
    renderHire("/jobs");
    await shown();
    await waitFor(() => expect(fetch).toHaveBeenCalledWith(expect.stringContaining("/candidate/applications"), expect.anything()));
    expect(screen.queryByText("Applied")).toBeNull();
  });

  it("says when no company has a job open, when it did not load, and keeps the jobs when only the next question fails", async () => {
    api(() => ({ jobs: [], more: false }));
    const first = renderHire("/jobs");
    expect(await screen.findByText("No company has an open job here right now. Look again later.")).toBeInTheDocument();
    first.unmount();

    let down = true;
    fakeApi({ [FIND]: () => (down ? refused(503, "unavailable", "Jobs are not open here yet") : { body: { jobs: [found()], more: false } }) });
    renderHire("/jobs");
    expect(await screen.findByRole("alert")).toHaveTextContent("Jobs are not open here yet");
    down = false;
    await type().click(screen.getByRole("button", { name: "Try again" }));
    expect(await shown()).toEqual(["Backend engineer"]);
  });
});

describe("the ways to it", () => {
  it("is linked from an empty and a full list of applications, and from a careers page", async () => {
    signInHere();
    let mine: unknown[] = [];
    fakeApi({ "GET /candidate/applications": () => ({ body: { applications: mine } }), [`GET /hire/public/careers/${COMPANY}`]: () => ({ body: careers() }) });
    const main = async () => within(await screen.findByRole("main"));
    const empty = renderHire("/my");
    expect(await (await main()).findByRole("link", { name: "Find a job" })).toHaveAttribute("href", "/jobs");
    empty.unmount();
    mine = [application()];
    const full = renderHire("/my");
    expect(await (await main()).findByRole("link", { name: "Find a job" })).toHaveAttribute("href", "/jobs");
    full.unmount();
    renderHire(`/careers/${COMPANY}`);
    expect(await screen.findByRole("link", { name: "Jobs at other companies" })).toHaveAttribute("href", "/jobs");
  });
});
