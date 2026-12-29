/// <reference types="node" />
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ConsoleClient } from "../api.ts";
import { HireApi } from "./hire-api.ts";
import { openHiring, refusal, violations } from "./hire-fixtures.tsx";
import { Ask, Btn, day, daysSince, Field, Find, plural, Switch, wordsOf } from "./hire-kit.tsx";
import { APPLICANT_TABS, pageKey, readRoute, TOP_PAGES, writeRoute, type HireRoute } from "./hire-nav.ts";
import { eventWords, integrityTag, standing } from "./hire-words.ts";

/** What every Hiring page stands on: the client, the addresses, the words, the parts, and the switch between pages. */

afterEach(() => {
  vi.unstubAllGlobals();
  window.history.replaceState(null, "", "/");
});

describe("the client", () => {
  const spec = JSON.parse(readFileSync(join(import.meta.dirname, "../../../../docs/openapi.json"), "utf8")) as { paths: Record<string, Record<string, unknown>> };

  /** Lane L6's own screens call these (live video and recordings), not this client. */
  const ELSEWHERE = /^\/hire\/(interviews\/|recordings\/|applications\/\{applicationId\}\/recordings$)/;

  it("has a call for every /hire route of the server, and no other", async () => {
    const made: string[] = [];
    const note = (method: string, path: string) => {
      made.push(`${method} ${path.split("?")[0]!.replaceAll("%7BphotoId%7D", "{photoId}").replaceAll("%7BattemptId%7D", "{attemptId}").replaceAll("%7BuserId%7D", "{userId}").replaceAll("JOB", "{jobId}").replaceAll("APP", "{applicationId}")}`);
      return Promise.resolve({} as never);
    };
    const api = new HireApi({ request: (path, init = {}) => note(init.method ?? "GET", path), download: (path) => note("GET", path) });
    const names = Object.getOwnPropertyNames(HireApi.prototype).filter((n) => n !== "constructor") as (keyof HireApi)[];
    const jobFirst = new Set<string>(["job", "saveJob", "deleteJob", "closeAndTell", "report", "recording", "setRecording", "pipeline", "move", "reject", "screen", "sendTest", "extendTest", "nudgeTest", "sendAiInterview", "extendAiInterview", "compare", "invite", "importPeople"]);
    const both = new Set<string>(["testAgain", "bookInterview", "cancelInterview", "offerTimes", "didNotCome"]);
    for (const name of names) {
      const call = (api[name] as (...args: unknown[]) => Promise<unknown>).bind(api);
      if (name === "jobStep") for (const step of ["publish", "pause", "close", "duplicate"]) await call("JOB", step);
      else if (name === "finalCheckPhoto") await call("APP", "{photoId}");
      else if (name === "test" || name === "testPhoto") await call("APP", "{attemptId}", "{photoId}");
      else if (name === "takeOffPanel") await call("JOB", "APP", "{userId}");
      else if (both.has(name)) await call("JOB", "APP", {}, "why");
      else await call(jobFirst.has(name) ? "JOB" : "APP", ["a", "b"], 3);
    }
    const served = Object.entries(spec.paths).flatMap(([path, methods]) => (/^\/hire\/(?!public)/.test(path) && !ELSEWHERE.test(path) ? Object.keys(methods).map((m) => `${m.toUpperCase()} ${path}`) : []));
    expect(served.length).toBeGreaterThan(40);
    expect([...new Set(made)].sort()).toEqual([...served].sort());
  });

  it("keeps the server's sentence and its lines when it refuses, though Hire's lines are plain words", async () => {
    vi.stubGlobal("fetch", () => Promise.resolve(new Response(JSON.stringify({ error: "invalid", message: "The job cannot be saved as it is", problems: ["The offer is the last round, and there is one.", "reject_reason"] }), { status: 422 })));
    const refused = await new HireApi(new ConsoleClient("t")).job("x").catch((e: unknown) => e);
    expect(wordsOf(refused)).toBe("The job cannot be saved as it is: The offer is the last round, and there is one.");
  });
});

describe("addresses", () => {
  it("reads back every place it writes", () => {
    const places: HireRoute[] = [
      ...TOP_PAGES.map((page) => ({ page })),
      { page: "job", jobId: "j 1" },
      { page: "job", jobId: "j1", round: "r2" },
      { page: "edit", jobId: "j1" },
      { page: "report", jobId: "j1" },
      { page: "compare", jobId: "j1", ids: ["a", "b"] },
      { page: "applicant", jobId: "j1", applicationId: "a1" },
      ...APPLICANT_TABS.filter((t) => t !== "overview").map((tab) => ({ page: "applicant" as const, jobId: "j1", applicationId: "a1", tab })),
      { page: "case", jobId: "j1", applicationId: "a1" },
    ];
    for (const place of places) expect(readRoute(writeRoute(place))).toEqual(place);
    expect(readRoute("?hire")).toEqual({ page: "home" });
    expect(readRoute("?report=1")).toBeNull();
    expect(pageKey({ page: "job", jobId: "j1", round: "r2" })).toBe(pageKey({ page: "job", jobId: "j1" }));
  });
});

describe("words", () => {
  it("says who is waited for", () => {
    const at = (status: "active" | "hired", current: { status: "invited" | "done" | "pending" | "expired"; score: null } | null) => ({ status, current });
    expect(standing(at("active", null), "screen")[0]).toBe("Waiting for you");
    expect(standing(at("active", { status: "invited", score: null }), "assessment")[0]).toBe("With candidate");
    expect(standing(at("active", { status: "done", score: null }), "assessment")[0]).toBe("Waiting for you");
    expect(standing(at("active", { status: "expired", score: null }), "assessment")[0]).toBe("Time ran out");
    expect(standing(at("active", { status: "invited", score: null }), "offer")[0]).toBe("Offer sent");
    expect(standing(at("hired", null), "offer")[0]).toBe("Hired");
    expect(integrityTag({ level: "high", verdict: "genuine" })[0]).toBe("Cleared");
    expect(integrityTag({ level: "high", verdict: null })[0]).toBe("Look at it");
    expect(eventWords("moved", "Online test")[0]).toBe("Moved to online test");
  });

  it("has words for every kind of step the timeline keeps", () => {
    const sql = readFileSync(join(import.meta.dirname, "../../../store/migrations/0130_hire_offers.sql"), "utf8");
    const kinds = [...sql.slice(sql.indexOf("CHECK (kind IN"), sql.indexOf("));")).matchAll(/'(\w+)'/g)].map((m) => m[1]!);
    expect(kinds.length).toBeGreaterThan(25);
    const plain = (kind: string) => kind.charAt(0).toUpperCase() + kind.slice(1).replace(/_/g, " ");
    // One without words of its own reads as its name; only these may, their name being the words.
    const same = ["applied", "hired", "joined", "mail_sent", "offer_sent", "offer_withdrawn", "did_not_join", "test_sent"];
    expect(kinds.filter((k) => eventWords(k, "x")[0] === plain(k) && !same.includes(k))).toEqual([]);
  });

  it("counts days by India's calendar", () => {
    const now = Date.parse("2026-12-29T19:00:00Z"); // 30 Dec, half past midnight in India
    expect(daysSince("2026-12-29T18:00:00Z", now)).toBe(1);
    expect(daysSince("2026-12-29T18:40:00Z", now)).toBe(0);
    expect(day("2026-12-29T19:00:00Z", now)).toBe("30 Dec");
    expect(day("2027-01-03", now)).toMatch(/3 Jan 2027/);
    expect([plural(1, "seat"), plural(2, "seat"), plural(120000, "seat")]).toEqual(["1 seat", "2 seats", "1,20,000 seats"]);
  });
});

describe("the parts", () => {
  it("names each field, reads its hint with it, and sends a dialog's form by Enter", async () => {
    const sent = vi.fn();
    const closed = vi.fn();
    render(
      <Ask title="Invite one person" onClose={closed} onSubmit={sent} foot={<Btn type="submit">Invite</Btn>}>
        <Field label="Email" hint="Where the link goes" defaultValue="" />
      </Ask>,
    );
    const box = screen.getByRole("dialog", { name: "Invite one person" });
    expect(within(box).getByLabelText("Email")).toHaveAccessibleDescription("Where the link goes");
    await userEvent.type(within(box).getByLabelText("Email"), "a@b.in{Enter}");
    expect(sent).toHaveBeenCalledOnce();
    expect(await violations()).toEqual([]);
    await userEvent.keyboard("{Escape}");
    expect(closed).toHaveBeenCalled();
  });

  it("turns a switch by keyboard, and says a search once, after the last key", async () => {
    const find = vi.fn();
    function Both() {
      const [on, set] = useState(false);
      return (
        <>
          <Switch label="Close when full" on={on} onSet={set} />
          <Find label="Find a name" value="" onFind={find} />
        </>
      );
    }
    render(<Both />);
    screen.getByRole("switch", { name: "Close when full" }).focus();
    await userEvent.keyboard(" ");
    expect(screen.getByRole("switch")).toBeChecked();
    await userEvent.type(screen.getByRole("searchbox", { name: "Find a name" }), "dev");
    await waitFor(() => expect(find).toHaveBeenCalled());
    expect(find.mock.calls).toEqual([["dev"]]);
  });
});

describe("the switch between pages", () => {
  it("opens the home, puts its address in the bar, and takes it out when Hiring closes", async () => {
    window.history.replaceState(null, "", "/console/");
    const { unmount } = openHiring("", { "GET /hire/jobs": { jobs: [] }, "GET /interviews": [] });
    expect(await screen.findByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(window.location.search).toBe("?hire=home");
    unmount();
    expect(window.location.search).toBe("");
  });

  it("says the server's own sentence when it refuses, and asks again", async () => {
    let refused = true;
    openHiring("?hire=jobs", { "GET /hire/jobs": () => (refused ? refusal(403, "forbidden", "Your role cannot see hiring") : { jobs: [] }) });
    expect(await screen.findByRole("alert")).toHaveTextContent("Your role cannot see hiring");
    refused = false;
    await act(() => userEvent.click(screen.getByRole("button", { name: "Try again" })));
    await waitFor(() => expect(screen.queryByRole("alert")).not.toBeInTheDocument());
  });
});
