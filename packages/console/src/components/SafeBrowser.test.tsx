import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastProvider } from "@parikshaa/brand/ui";
import { describe, expect, it, vi } from "vitest";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import { SafeBrowserCard } from "./SafeBrowser.tsx";

const mount = (client: Partial<ConsoleClient>, canConfigure = true) =>
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <ToastProvider>
        <SafeBrowserCard client={client as ConsoleClient} examId="e1" canConfigure={canConfigure} />
      </ToastProvider>
    </QueryClientProvider>,
  );

describe("Safe Exam Browser for an exam", () => {
  it("is turned on and off, and says what it does not do", async () => {
    const setSafeBrowser = vi.fn(async (_: string, required: boolean) => ({ required, problem: null }));
    mount({ safeBrowser: async () => ({ required: false, problem: null }), setSafeBrowser });
    await userEvent.click(await screen.findByRole("button", { name: "Open it only there" }));
    expect(setSafeBrowser).toHaveBeenCalledWith("e1", true);
    expect(await screen.findByText("Needed: the test opens nowhere else")).toBeInTheDocument();
    expect(screen.getByText(/does not see another device, or another person in the room, and we do not say that it finds every hidden window/)).toBeInTheDocument();
  });

  it("says why it cannot be turned on, and is only shown to who may not change it", async () => {
    const { unmount } = mount({ safeBrowser: async () => ({ required: false, problem: "Someone is sitting this test now" }) });
    expect(await screen.findByText("Someone is sitting this test now.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open it only there" })).toBeDisabled();
    unmount();
    mount({ safeBrowser: async () => ({ required: true, problem: null }) }, false);
    expect(await screen.findByText(/Needed/)).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("shows the server's reason when it refuses", async () => {
    mount({ safeBrowser: async () => ({ required: false, problem: null }), setSafeBrowser: async () => Promise.reject(new ConsoleError(409, "invalid_state", [], "Someone began a moment ago")) });
    await userEvent.click(await screen.findByRole("button", { name: "Open it only there" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Someone began a moment ago");
  });
});
