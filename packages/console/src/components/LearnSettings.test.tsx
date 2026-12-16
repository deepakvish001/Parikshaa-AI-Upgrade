import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DEFAULT_LEARN_CONFIG, type LearnConfig } from "@parikshaa/core/browser";
import { ConsoleError, type ConsoleClient, type LearnSettingsView } from "../api.ts";
import { LearnSettings } from "./LearnSettings.tsx";

/** The console's "Learn settings" (migration 0097), against a stub of its client. */

function stub(start: LearnSettingsView = { config: DEFAULT_LEARN_CONFIG, version: 0, updatedAt: null, updatedBy: null }) {
  let view = start;
  return {
    learnSettings: vi.fn(async () => view),
    saveLearnSettings: vi.fn(async (config: LearnConfig, version: number) => {
      if (version !== view.version) throw new ConsoleError(409, "stale", [], "changed");
      return (view = { config, version: version + 1, updatedAt: "2026-12-15T10:00:00.000Z", updatedBy: "Ravi Kumar" });
    }),
  };
}

function show(client: ReturnType<typeof stub>, canManage = true) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <LearnSettings client={client as unknown as ConsoleClient} canManage={canManage} />
    </QueryClientProvider>,
  );
}

describe("Learn settings", () => {
  it("starts from the launch default, and saves a screen turned on, one marked Soon, the order and the rules", async () => {
    const client = stub();
    show(client);
    expect(await screen.findByText(/Never saved: Learn shows its launch default/)).toBeInTheDocument();
    expect(screen.getByText("3 shown")).toBeInTheDocument();
    expect(screen.getByLabelText("Today (Aaj): shown")).toHaveValue("on");
    expect(screen.getByLabelText("My plan: shown")).toHaveValue("off");
    expect(screen.getByRole("button", { name: "Save Learn settings" })).toBeDisabled();

    await userEvent.selectOptions(screen.getByLabelText("My plan: shown"), "on");
    await userEvent.selectOptions(screen.getByLabelText("DSA sheet: shown"), "soon");
    await userEvent.click(screen.getByLabelText("Revision: needs sign-in"));
    await userEvent.click(screen.getByRole("button", { name: "Move My plan up" }));
    const freezes = screen.getByLabelText("Days off a month that keep the streak");
    await userEvent.clear(freezes);
    await userEvent.type(freezes, "3");
    await userEvent.click(screen.getByRole("button", { name: "Save Learn settings" }));

    await waitFor(() => expect(client.saveLearnSettings).toHaveBeenCalledTimes(1));
    const [config, version] = client.saveLearnSettings.mock.calls[0]!;
    expect(version).toBe(0);
    expect(config.screens.slice(0, 2).map((s) => s.id)).toEqual(["plan", "aaj"]);
    expect(config.screens.find((s) => s.id === "plan")).toEqual({ id: "plan", state: "on", signIn: false });
    expect(config.screens.find((s) => s.id === "sheet")?.state).toBe("soon");
    expect(config.screens.find((s) => s.id === "revision")?.signIn).toBe(true);
    expect(config.freezesPerMonth).toBe(3);
    expect(config.coins).toEqual(DEFAULT_LEARN_CONFIG.coins);
    expect(await screen.findByText("Saved. Learners see it within a minute.")).toBeInTheDocument();
    expect(screen.getByText(/Last saved by Ravi Kumar/)).toBeInTheDocument();
  });

  it("will not save a setting with nothing on or a number out of bounds, and says why", async () => {
    show(stub());
    await screen.findByText("3 shown");
    for (const name of ["Today (Aaj)", "Courses", "Contests"]) await userEvent.selectOptions(screen.getByLabelText(`${name}: shown`), "off");
    const cap = screen.getByLabelText("Most in a day (milestones aside)");
    await userEvent.clear(cap);
    const alert = screen.getByRole("alert");
    expect(within(alert).getByText("screens: at least one screen is on")).toBeInTheDocument();
    expect(within(alert).getByText(/coins.dailyCap/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Save Learn settings" })).toBeDisabled();
  });

  it("says so when someone else saved in between", async () => {
    const client = stub();
    client.saveLearnSettings.mockRejectedValueOnce(new ConsoleError(409, "stale", [], "changed"));
    show(client);
    await screen.findByText("3 shown");
    await userEvent.selectOptions(screen.getByLabelText("My plan: shown"), "on");
    await userEvent.click(screen.getByRole("button", { name: "Save Learn settings" }));
    expect(await screen.findByText(/Someone else saved these settings since you opened them/)).toBeInTheDocument();
  });

  it("is read-only for anyone but an owner", async () => {
    show(stub(), false);
    expect(await screen.findByText("Only an owner can change Learn's settings.")).toBeInTheDocument();
    expect(screen.getByLabelText("My plan: shown")).toBeDisabled();
    expect(screen.getByRole("button", { name: "Save Learn settings" })).toBeDisabled();
  });
});
