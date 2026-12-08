import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { App } from "../App.tsx";
import type { ConsoleClient, Dashboard, WhoAmI } from "../api.ts";

/**
 * The console's Contests section as lane C0b leaves it (docs/learn/CONTEST.md §3.3, §5.1): in the sidebar for
 * whoever may see a contest (contest:read), loaded when opened, and nobody else's.
 */

const who = (role: WhoAmI["role"], permissions: string[]): WhoAmI => ({
  kind: "user",
  id: "u1",
  name: "Asha",
  email: "asha@acme.test",
  role,
  organisation: { id: "acme", name: "Acme" },
  permissions,
  mustEnrol2fa: false,
});

const dashboard: Dashboard = {
  sittings: [],
  activity: [],
  setup: { exams: 0, bankQuestions: 0, scheduled: 0, invited: 0, staff: 1, privacyNotice: true },
};

const client = (me: WhoAmI) =>
  ({
    me: vi.fn(async () => me),
    signOut: vi.fn(async () => undefined),
    listExams: vi.fn(async () => []),
    dashboard: vi.fn(async () => dashboard),
  }) as unknown as ConsoleClient;

function renderApp(c: ConsoleClient) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <App client={c} />
    </QueryClientProvider>,
  );
}

describe("the Contests section", () => {
  it("is in the sidebar for an invigilator, and opens on its own page", async () => {
    renderApp(client(who("invigilator", ["exam:read", "attempt:start", "attempt:read", "attempt:extend", "contest:read"])));
    const nav = await screen.findByRole("navigation", { name: "Account" });
    await userEvent.click(await within(nav).findByRole("button", { name: "Contests" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Contests" })).toBeInTheDocument();
    const section = await screen.findByRole("region", { name: "Contests" });
    expect(within(section).getByText(/Proctored coding contests are being built/)).toBeInTheDocument();
    // The downloads center is its own chunk, loaded with the section.
    expect(await within(section).findByText(/Every download of a contest will be here/)).toBeInTheDocument();
  });

  it("is in the sidebar for a content editor, who sets contests up", async () => {
    renderApp(client(who("content_editor", ["content:read", "content:edit", "contest:read"])));
    const nav = await screen.findByRole("navigation", { name: "Account" });
    expect(await within(nav).findByRole("button", { name: "Contests" })).toBeInTheDocument();
  });

  it("is not there for a recruiter, who runs hiring and has no contest:read", async () => {
    renderApp(client(who("recruiter", ["exam:read", "exam:write", "attempt:start", "attempt:read", "attempt:review", "attempt:extend"])));
    const nav = await screen.findByRole("navigation", { name: "Account" });
    await within(nav).findByRole("button", { name: "Home" });
    expect(within(nav).queryByRole("button", { name: "Contests" })).toBeNull();
  });
});
