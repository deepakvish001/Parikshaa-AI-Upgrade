import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { CODE, COMPANY, fakeApi, found, fresh, renderHire, stopClock } from "./testing.tsx";

/** "Find a job", with the job's own page slow to load: a file of its own, as the part is loaded once. */

vi.mock("./HireJob.tsx", async () => {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return { default: () => <h1>The job's page</h1> };
});

beforeEach(() => {
  fresh();
  stopClock();
});
afterEach(fresh);

it("a job opened just after typing stays open: what was typed does not take the reader back to the list", async () => {
  fakeApi({ "GET /hire/public/jobs": () => ({ body: { jobs: [found()], more: false } }) });
  renderHire("/jobs");
  const user = userEvent.setup({ delay: null });
  await user.type(await screen.findByRole("searchbox", { name: "Role, skill, company or city" }), "tarang");
  await user.click(screen.getByRole("link", { name: "Backend engineer" }));
  // Longer than a search waits for the typing to stop, and the job's page is still on its way.
  await new Promise((resolve) => setTimeout(resolve, 500));
  expect(window.location.pathname).toBe(`/jobs/${COMPANY}.${CODE}`);
  expect(await screen.findByRole("heading", { name: "The job's page" })).toBeInTheDocument();
});
