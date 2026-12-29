import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { App } from "../App.tsx";

/** The exam page as the door opens it: a strict test's token must bring its watching with it (lane L5), never the plain page alone. */

vi.mock("../strict/StrictTest.tsx", () => ({ default: ({ token }: { token: string }) => <p>Watched: {token.length}</p> }));

const token = (body: object) => `eyJ.${btoa(JSON.stringify(body))}.x`;
const open = (opened: string) => render(<QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>{<App opened={opened} onExpired={() => undefined} />}</QueryClientProvider>);
beforeEach(() => void vi.stubGlobal("fetch", vi.fn(async () => new Response("{}", { status: 500 }))));
afterEach(() => {
  vi.unstubAllGlobals();
  window.history.replaceState(null, "", "/");
});

it("watches a strict test, and keeps its token out of the tab's storage", async () => {
  open(token({ strict: true }));
  expect(await screen.findByText(/^Watched: /)).toBeVisible();
  expect(fetch).not.toHaveBeenCalled();
  expect(JSON.stringify({ ...sessionStorage })).not.toContain("eyJ");
});

it("opens an ordinary one as ever, whatever the address says", async () => {
  window.history.replaceState(null, "", "/my/app-1/test?token=another");
  const opened = token({});
  open(opened);
  await vi.waitFor(() => expect(fetch).toHaveBeenCalledWith("/api/attempts/me", expect.objectContaining({ headers: { authorization: `Bearer ${opened}` } })));
  expect(screen.queryByText(/^Watched: /)).toBeNull();
});

it("opens the practice test from its address, with nothing asked of the server", async () => {
  window.history.replaceState(null, "", "/?demo");
  render(<QueryClientProvider client={new QueryClient()}>{<App />}</QueryClientProvider>);
  expect(await screen.findByText("Practice test — nothing is recorded")).toBeVisible();
  expect(fetch).not.toHaveBeenCalled();
});
