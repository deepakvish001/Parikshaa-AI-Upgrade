import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode } from "react";
import { describe, expect, it, vi } from "vitest";
import { ToastProvider } from "@parikshaa/brand/ui";
import type { Dashboard } from "../api.ts";
import type { JobSummary } from "./hire-api.ts";
import { ME, openHiring, summary, violations } from "./hire-fixtures.tsx";
import HireStart from "./HireStart.tsx";

/** A company's first steps on the console's Home. */

const user = userEvent.setup();
const SETUP: Dashboard["setup"] = { exams: 0, bankQuestions: 12, scheduled: 0, invited: 0, staff: 1, privacyNotice: false, kind: "company" };
function start(jobs: readonly JobSummary[], setup: Partial<Dashboard["setup"]> = {}, permissions = [...ME.permissions, "org:manage"], waitingOnEmail: readonly string[] = []) {
  const onGo = vi.fn();
  const onHire = vi.fn();
  const starter = { onLoad: vi.fn<() => void>(), busy: false };
  const client = { request: vi.fn(async () => ({ jobs })) as never, download: vi.fn() };
  const view = render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <ToastProvider>
        <HireStart client={client} me={{ ...ME, permissions, waitingOnEmail }} setup={{ ...SETUP, ...setup }} starter={starter} onGo={onGo} onHire={onHire} />
      </ToastProvider>
    </QueryClientProvider>,
  );
  return { ...view, onGo, onHire, starter };
}
const card = () => screen.findByRole("region", { name: "Hire in four steps" });

describe("a company's first steps in hiring", () => {
  it("begins with who they are, and each button goes to its place", async () => {
    const { onGo, onHire, container } = start([]);
    const c = within(await card());
    expect(c.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["1. Say who you are", "2. Post a job", "3. Share its link", "4. Invite your team"]);
    expect(c.getByText("0 of 4 done. Nobody can apply until you publish a job.")).toBeInTheDocument();
    expect(c.queryByRole("button", { name: "Copy the link" })).not.toBeInTheDocument();
    await user.click(c.getByRole("button", { name: "Write it" }));
    await user.click(c.getByRole("button", { name: "Post a job" }));
    await user.click(c.getByRole("button", { name: "Invite someone" }));
    expect([onGo.mock.calls, onHire.mock.calls]).toEqual([[["privacy"], ["staff"]], [["?hire=new"]]]);
    expect(await violations(container)).toEqual([]);
  });
  it("goes on with a draft, and says when Parikshaa is reading the job", async () => {
    const { onHire, unmount } = start([summary({ id: "d1", status: "draft", publicCode: null, applicants: 0, active: 0 })]);
    await user.click(within(await card()).getByRole("button", { name: "Finish your draft" }));
    expect(onHire).toHaveBeenCalledWith("?hire=d1&page=edit");
    unmount();
    start([summary({ status: "held", publicCode: null, applicants: 0, active: 0 })]);
    expect(within(await card()).getByText("Your job opens once Parikshaa has read it.")).toBeInTheDocument();
  });
  it("copies an open job's link, and ticks the step once someone applies", async () => {
    const { unmount } = start([summary({ applicants: 0, active: 0 })], { privacyNotice: true });
    const write = vi.spyOn(navigator.clipboard, "writeText");
    await user.click(within(await card()).getByRole("button", { name: "Copy the link" }));
    expect(write.mock.calls[0]![0]).toMatch(/\/jobs\/TRNG2345\.ABC234$/);
    unmount();
    start([summary()], { privacyNotice: true });
    expect(within(await card()).getByRole("heading", { name: /3\. Share its link ?\(done\)/ })).toBeInTheDocument();
  });
  it("is gone when all four are done, and offers questions to an empty bank until then", async () => {
    const { container, unmount } = start([summary()], { privacyNotice: true, staff: 2 });
    await vi.waitFor(() => expect(container.querySelector("section")).toBeNull());
    unmount();
    const { starter } = start([], { bankQuestions: 0 });
    await user.click(within(await card()).getByRole("button", { name: "Add starter questions" }));
    expect(starter.onLoad).toHaveBeenCalled();
  });
  it("says that the address comes first, to an owner who has not confirmed it", async () => {
    start([], {}, ["hire:review", "org:manage"], ["hire:manage", "staff:manage"]);
    const c = within(await card());
    expect(c.getAllByText(/^Open the link we sent to nisha@tarang\.example first\./)).toHaveLength(2);
    expect(c.getAllByRole("button").map((b) => b.textContent)).toEqual(["Write it"]);
  });
  it("offers a recruiter only what a recruiter may do", async () => {
    start([], {}, ["hire:review", "hire:manage"]);
    expect(within(await card()).getAllByRole("button").map((b) => b.textContent)).toEqual(["Post a job"]);
  });
});

it("keeps its place when React's development mode opens it twice", async () => {
  const { calls } = openHiring("?hire=jobs", { "GET /hire/jobs": { jobs: [] }, "GET /hire/home": { jobs: [] } }, {}, StrictMode);
  expect(await screen.findByRole("heading", { level: 1, name: "Jobs" })).toBeInTheDocument();
  expect(window.location.search).toBe("?hire=jobs");
  expect(calls.length).toBeGreaterThan(0);
});
