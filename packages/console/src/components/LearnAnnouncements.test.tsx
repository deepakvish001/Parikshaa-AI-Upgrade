import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import type { Announcement, AnnouncementDraft } from "@parikshaa/core/browser";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import { LearnAnnouncements, plainProblem, toLocalInput } from "./LearnAnnouncements.tsx";

/** The console's "Announcements" (migration 0098), against a stub of its client. axe as in BulkUpload.test.tsx. */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const DAY = 86_400_000;
const saved = (id: string, change: Partial<Announcement> = {}): Announcement => ({
  id,
  text: { en: "Contest on Sunday", hg: "", hi: "" },
  link: null,
  startsAt: null,
  endsAt: null,
  audience: "all",
  dismissible: true,
  enabled: true,
  version: 1,
  updatedBy: "Ravi",
  updatedAt: "2026-12-01T00:00:00.000Z",
  createdAt: "2026-12-01T00:00:00.000Z",
  ...change,
});

function stub(start: Announcement[] = []) {
  let items = start;
  return {
    learnAnnouncements: vi.fn(async () => items),
    createLearnAnnouncement: vi.fn(async (draft: AnnouncementDraft) => {
      const made = { ...saved(`a-${items.length + 1}`), ...draft };
      items = [made, ...items];
      return made;
    }),
    saveLearnAnnouncement: vi.fn(async (id: string, draft: AnnouncementDraft, version: number) => {
      const was = items.find((a) => a.id === id)!;
      if (was.version !== version) throw new ConsoleError(409, "stale", [], "changed");
      const next = { ...was, ...draft, version: version + 1 };
      items = items.map((a) => (a.id === id ? next : a));
      return next;
    }),
    deleteLearnAnnouncement: vi.fn(async (id: string) => {
      items = items.filter((a) => a.id !== id);
    }),
    /** Someone else saves it, from another console. */
    elsewhere(id: string, change: Partial<Announcement>) {
      items = items.map((a) => (a.id === id ? { ...a, ...change, version: a.version + 1 } : a));
    },
  };
}

function show(client: ReturnType<typeof stub>, canWrite = true) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <LearnAnnouncements client={client as unknown as ConsoleClient} canWrite={canWrite} />
    </QueryClientProvider>,
  );
}

describe("Announcements", () => {
  it("starts empty, and writes one in English only (owner, 16 Dec 2026)", async () => {
    const client = stub();
    show(client);
    expect(await screen.findByText(/No announcements yet/)).toBeInTheDocument();
    await userEvent.click(screen.getAllByRole("button", { name: "New announcement" })[0]!);
    const form = screen.getByRole("form", { name: "New announcement" });
    expect(within(form).getByRole("button", { name: "Save announcement" })).toBeDisabled();
    // Nothing is called wrong before the author has done anything; leaving a field empty says so, in a sentence.
    expect(within(form).queryByRole("alert")).toBeNull();
    // One field of words, in English: no Hinglish or Hindi field, and nothing flagged as missing.
    expect(within(form).getAllByRole("textbox")).toHaveLength(1);
    expect(within(form).queryByText(/Hinglish|Hindi|Missing/)).toBeNull();
    await userEvent.click(within(form).getByLabelText("Words"));
    await userEvent.tab();
    expect(within(form).getByRole("alert")).toHaveTextContent("Write the words in English.");
    expect(within(form).getByRole("alert")).not.toHaveTextContent("text.en");

    await userEvent.type(within(form).getByLabelText("Words"), "Contest on Sunday at 8");
    expect(within(form).getByText("22 / 240 characters")).toBeInTheDocument();
    await userEvent.selectOptions(within(form).getByLabelText("Shown to"), "signed_in");
    await userEvent.click(within(form).getByLabelText(/Learners can close it/));
    await userEvent.type(within(form).getByLabelText("Shown until (empty: no end)"), "2026-12-20T20:00");
    await userEvent.click(within(form).getByRole("button", { name: "Save announcement" }));

    await waitFor(() => expect(client.createLearnAnnouncement).toHaveBeenCalledTimes(1));
    expect(client.createLearnAnnouncement.mock.calls[0]![0]).toEqual({
      text: { en: "Contest on Sunday at 8", hg: "", hi: "" },
      link: null,
      startsAt: null,
      endsAt: new Date("2026-12-20T20:00").toISOString(),
      audience: "signed_in",
      dismissible: false,
      enabled: true,
    });
    expect(await screen.findByText("Saved. Learners see it within a minute.")).toBeInTheDocument();
    const row = screen.getByRole("row", { name: /Contest on Sunday at 8/ });
    expect(within(row).queryByText(/Missing|All three/)).toBeNull();
    expect(within(row).getByText(/Signed-in learners, can't be closed/)).toBeInTheDocument();
  });

  it("shows where each stands, changes one from the version read, and says when someone saved first", async () => {
    const now = Date.now();
    const client = stub([
      saved("live"),
      saved("soon", { text: { en: "Next week", hg: "", hi: "" }, startsAt: new Date(now + DAY).toISOString() }),
      saved("over", { text: { en: "Last week", hg: "", hi: "" }, endsAt: new Date(now - DAY).toISOString() }),
      saved("off", { text: { en: "Parked", hg: "", hi: "" }, enabled: false }),
    ]);
    const { container } = show(client);
    expect(await screen.findByText("1 live")).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    expect(within(screen.getByRole("row", { name: /Contest on Sunday/ })).getByText("Live")).toBeInTheDocument();
    expect(within(screen.getByRole("row", { name: /Next week/ })).getByText("Scheduled")).toBeInTheDocument();
    expect(within(screen.getByRole("row", { name: /Last week/ })).getByText("Ended")).toBeInTheDocument();
    expect(within(screen.getByRole("row", { name: /Parked/ })).getByText("Off")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: 'Change "Parked"' }));
    const form = screen.getByRole("form", { name: "Change announcement" });
    await userEvent.click(within(form).getByLabelText(/^On/));
    await userEvent.click(within(form).getByLabelText("With a link"));
    expect(await violations(container)).toEqual([]);
    await userEvent.type(within(form).getByLabelText(/Link address/), "/practice/nit/contests");
    await userEvent.type(within(form).getByLabelText("Link words"), "Open");
    await userEvent.click(within(form).getByRole("button", { name: "Save announcement" }));
    await waitFor(() => expect(client.saveLearnAnnouncement).toHaveBeenCalledTimes(1));
    const [id, draft, version] = client.saveLearnAnnouncement.mock.calls[0]!;
    expect([id, version, draft.enabled, draft.link]).toEqual(["off", 1, true, { href: "/practice/nit/contests", label: { en: "Open", hg: "", hi: "" } }]);

    // Someone else saved in between.
    client.saveLearnAnnouncement.mockRejectedValueOnce(new ConsoleError(409, "stale", [], "changed"));
    await userEvent.click(await screen.findByRole("button", { name: 'Change "Next week"' }));
    await userEvent.click(screen.getByRole("button", { name: "Save announcement" }));
    expect(await screen.findByText(/Someone else saved this announcement/)).toBeInTheDocument();
  });

  it("after someone else saved, loads their version into the form so the next save goes through; Cancel and reopen does too", async () => {
    const client = stub([saved("a", { text: { en: "Old words", hg: "", hi: "" } })]);
    show(client);
    await userEvent.click(await screen.findByRole("button", { name: 'Change "Old words"' }));
    client.elsewhere("a", { text: { en: "Their words", hg: "", hi: "" } });
    let form = screen.getByRole("form", { name: "Change announcement" });
    await userEvent.type(within(form).getByLabelText("Words"), " now");
    await userEvent.click(within(form).getByRole("button", { name: "Save announcement" }));
    expect(await screen.findByText(/Their version is now in the form/)).toBeInTheDocument();
    await waitFor(() => expect(within(form).getByLabelText("Words")).toHaveValue("Their words"));
    await userEvent.type(within(form).getByLabelText("Words"), " now");
    await userEvent.click(within(form).getByRole("button", { name: "Save announcement" }));
    expect(await screen.findByText("Saved. Learners see it within a minute.")).toBeInTheDocument();
    expect(client.saveLearnAnnouncement.mock.calls.map((c) => c[2])).toEqual([1, 2]);

    // Stale again, then Cancel and open it afresh: the list was read again, so the save goes through.
    await userEvent.click(screen.getByRole("button", { name: 'Change "Their words now"' }));
    client.elsewhere("a", { enabled: false });
    form = screen.getByRole("form", { name: "Change announcement" });
    await userEvent.click(within(form).getByRole("button", { name: "Save announcement" }));
    expect(await screen.findByText(/Someone else saved this announcement/)).toBeInTheDocument();
    await userEvent.click(within(form).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(client.learnAnnouncements.mock.calls.length).toBeGreaterThanOrEqual(5));
    await userEvent.click(await screen.findByRole("button", { name: 'Change "Their words now"' }));
    await userEvent.click(screen.getByRole("button", { name: "Save announcement" }));
    expect(await screen.findByText("Saved. Learners see it within a minute.")).toBeInTheDocument();
    expect(client.saveLearnAnnouncement.mock.calls.at(-1)![2]).toBe(4);
  });

  it("drops the Hinglish and Hindi of one saved before the rule on its next save, and shows neither", async () => {
    const client = stub([saved("old", { text: { en: "Contest on Sunday", hg: "Sunday ko contest", hi: "रविवार को contest" }, link: { href: "/x", label: { en: "Open", hg: "Kholo", hi: "खोलें" } } })]);
    const { container } = show(client);
    await screen.findByText("1 live");
    expect(container.textContent).not.toMatch(/Sunday ko|[\u0900-\u097F]/);
    await userEvent.click(screen.getByRole("button", { name: 'Change "Contest on Sunday"' }));
    const form = screen.getByRole("form", { name: "Change announcement" });
    expect(container.textContent).not.toMatch(/Sunday ko|Kholo|[\u0900-\u097F]/);
    await userEvent.click(within(form).getByRole("button", { name: "Save announcement" }));
    await waitFor(() => expect(client.saveLearnAnnouncement).toHaveBeenCalledTimes(1));
    const draft = client.saveLearnAnnouncement.mock.calls[0]![1];
    expect([draft.text, draft.link]).toEqual([{ en: "Contest on Sunday", hg: "", hi: "" }, { href: "/x", label: { en: "Open", hg: "", hi: "" } }]);
  });

  it("says each problem as a plain sentence", () => {
    expect(plainProblem("text.en: English is required")).toBe("Write the words in English.");
    expect(plainProblem("text.en: words in English")).toBe("Write the words in English.");
    expect(plainProblem("link.label.en: at most 40 characters")).toBe("The link's words can be at most 40 characters.");
    expect(plainProblem("text.en: one line of plain text")).toBe("The words must be one line of plain text.");
    expect(plainProblem("link.href: an address on this site (/…) or https://…")).toBe("The link address must start with / (a page on this site) or with https://.");
    expect(plainProblem("endsAt: after it starts")).toBe("The end must be after the start.");
  });

  it("deletes after asking", async () => {
    const client = stub([saved("a")]);
    show(client);
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(true);
    await userEvent.click(await screen.findByRole("button", { name: 'Delete "Contest on Sunday"' }));
    expect(confirm).toHaveBeenCalled();
    await waitFor(() => expect(client.deleteLearnAnnouncement).toHaveBeenCalledWith("a"));
    expect(await screen.findByText(/No announcements yet/)).toBeInTheDocument();
    confirm.mockRestore();
  });

  it("is read only without exam:write, and says so; a failed read can be tried again", async () => {
    const client = stub([saved("a")]);
    show(client, false);
    expect(await screen.findByText("Only an author or an owner can write announcements.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "New announcement" })).toBeNull();
    expect(screen.queryByRole("button", { name: /Change/ })).toBeNull();

    const failing = stub();
    failing.learnAnnouncements.mockRejectedValueOnce(new ConsoleError(500, "boom", [], "down"));
    show(failing);
    await userEvent.click(await screen.findByRole("button", { name: "Try again" }));
    expect(await screen.findAllByText(/No announcements yet/)).not.toHaveLength(0);
  });

  it("shows a time in the browser's own zone for the date field", () => {
    expect(toLocalInput(null)).toBe("");
    expect(toLocalInput(new Date(2026, 11, 20, 8, 5).toISOString())).toBe("2026-12-20T08:05");
  });
});
