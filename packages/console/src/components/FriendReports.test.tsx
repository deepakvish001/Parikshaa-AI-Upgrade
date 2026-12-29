import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import type { FriendReport } from "@parikshaa/core/browser";
import type { ConsoleClient } from "../api.ts";
import { FriendReports } from "./FriendReports.tsx";

/** Reported messages between friends: what waits, stopping its writer, and letting them write again (api learn-friends-routes.ts). */
const AT = "/practice-admin/friend-reports";
const REPORT: FriendReport = {
  id: "r1",
  reason: "rude",
  text: "Something <b>rude</b>",
  sentAt: "2026-12-29T09:00:00.000Z",
  reportedAt: "2026-12-29T10:00:00.000Z",
  against: { id: "l-1", name: "Asha Rao", stopped: false },
  reporter: { id: "l-2", name: "Bala Iyer" },
  decision: null,
  decidedBy: null,
};

function show(first: FriendReport[]) {
  let reports = first;
  const sent: string[] = [];
  const request = async (path: string, init: RequestInit = {}) => {
    if ((init.method ?? "GET") !== "GET") {
      sent.push(`${path.slice(AT.length)} ${String(init.body ?? "")}`.trim());
      const stopped = path.includes("/decide");
      reports = reports.map((r) => ({ ...r, ...(stopped ? { decision: "stopped" as const, decidedBy: "Meera" } : {}), against: { ...r.against!, stopped } }));
      return null;
    }
    return { reports: reports.filter((r) => (r.decision === null) === path.endsWith("open=1")) };
  };
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <FriendReports client={{ request } as unknown as ConsoleClient} />
    </QueryClientProvider>,
  );
  return sent;
}

it("shows the reported message as typed; stops its writer, and lets them write again", async () => {
  const sent = show([REPORT]);
  expect(await screen.findByText("Something <b>rude</b>")).toBeVisible();
  expect(screen.getByText(/reported by Bala Iyer/)).toBeVisible();
  await userEvent.click(screen.getByRole("button", { name: "Stop Asha Rao from writing" }));
  expect(await screen.findByText(/Nothing waits/)).toBeVisible();
  await userEvent.click(screen.getByRole("tab", { name: "Decided" }));
  expect(await screen.findByText("Its writer was stopped by Meera")).toBeVisible();
  await userEvent.click(screen.getByRole("button", { name: "Let Asha Rao write again" }));
  expect(sent).toEqual(['/r1/decide {"decision":"stopped"}', "/allow/l-1"]);
});

it("a deleted account can no longer be stopped", async () => {
  show([{ ...REPORT, against: null, reporter: null }]);
  expect(await screen.findByRole("button", { name: "It is fine" })).toBeVisible();
  expect(screen.queryByRole("button", { name: /^Stop/ })).toBeNull();
});
