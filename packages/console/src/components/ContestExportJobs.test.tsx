import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import { ToastProvider } from "@parikshaa/brand/ui";
import { ConsoleError } from "../api.ts";
import type { ContestApi, ExportJob, ExportKind } from "../contest-api.ts";
import type { Allowed } from "./content-kit.tsx";
import { ContestExportJobs, sizeText } from "./ContestExportJobs.tsx";

/**
 * A contest's ZIPs made in the background, in the console (docs/learn/CONTEST.md §3.3 A9; lane C5b), against a stub of
 * its client: asking for one (ID card photos only with a reason), watching it made, downloading it through its link,
 * the downloads it has left, and deleting it. axe as in BulkUpload.test.tsx.
 */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const job = (fields: Partial<ExportJob>): ExportJob => ({
  id: "job-1",
  contestId: "ct-1",
  kind: "media",
  attemptId: null,
  includeIdPhotos: false,
  part: 1,
  parts: 1,
  state: "ready",
  requestedBy: "u-1",
  requestedAt: "2026-12-21T04:30:00.000Z",
  startedAt: "2026-12-21T04:30:05.000Z",
  finishedAt: "2026-12-21T04:31:00.000Z",
  progress: 100,
  bytes: 1_610_612_736,
  sha256: "a".repeat(64),
  expiresAt: "2026-12-28T04:31:00.000Z",
  downloads: 1,
  maxDownloads: 3,
  error: null,
  ...fields,
});

function api(jobs: ExportJob[], overrides: Partial<Record<keyof ContestApi, unknown>> = {}) {
  return {
    exports: vi.fn(async () => jobs),
    requestExport: vi.fn(async () => job({ id: "job-9", state: "queued", progress: 0, bytes: null, sha256: null, expiresAt: null, downloads: 0 })),
    exportLink: vi.fn(async () => ({ url: "https://exam.test/api/exports/abc.def", expiresAt: "2026-12-21T05:00:00.000Z" })),
    deleteExport: vi.fn(async () => undefined),
    ...overrides,
  } as unknown as ContestApi & Record<"exports" | "requestExport" | "exportLink" | "deleteExport", ReturnType<typeof vi.fn>>;
}

const renderJobs = (a: ContestApi, props: { attemptId?: string; nameOf?: (id: string) => string | undefined; allowed?: Allowed; kinds?: readonly ExportKind[] } = {}) =>
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <ToastProvider>
        <ContestExportJobs api={a} contestId="ct-1" {...props} />
      </ToastProvider>
    </QueryClientProvider>,
  );

describe("a contest's ZIPs made in the background", () => {
  it("lists each export and part: what, who asked, its state and progress, size, until when, downloads left", async () => {
    const a = api([
      job({ id: "job-2", state: "running", progress: 45, bytes: null, sha256: null, expiresAt: null, downloads: 0, kind: "everything" }),
      job({ id: "job-1", parts: 2, includeIdPhotos: true }),
      job({ id: "job-1.p2", part: 2, parts: 2, downloads: 3 }),
      job({ id: "job-0", state: "failed", error: "The contest is gone", bytes: null, sha256: null, expiresAt: null, downloads: 0 }),
    ]);
    const { container } = renderJobs(a, { nameOf: (id) => (id === "u-1" ? "Asha Owner" : undefined) });
    const table = await screen.findByRole("table");
    const rows = within(table).getAllByRole("row").slice(1);
    expect(rows).toHaveLength(4);
    expect(within(rows[0]!).getByText("Being made")).toBeInTheDocument();
    expect(within(rows[0]!).getByRole("progressbar")).toHaveAttribute("aria-valuenow", "45");
    expect(within(rows[1]!).getByRole("rowheader")).toHaveTextContent("Photos, with ID cards · part 1 of 2");
    expect(within(rows[1]!).getByText(/by Asha Owner/)).toBeInTheDocument();
    expect(within(rows[1]!).getByText("1.5 GB")).toBeInTheDocument();
    expect(within(rows[1]!).getByText("1 / 3")).toBeInTheDocument();
    expect(within(rows[1]!).getByRole("button", { name: /Download Photos/ })).toBeEnabled();
    // Its three downloads used: the button says so.
    expect(within(rows[2]!).getByRole("button", { name: /Download Photos/ })).toBeDisabled();
    expect(within(rows[2]!).getByText("All downloads used")).toBeInTheDocument();
    expect(within(rows[3]!).getByText("The contest is gone")).toBeInTheDocument();
    expect(screen.getByText(/A downloaded copy is yours to look after: Parikshaa cannot delete it/)).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("asks for photos, and ID cards only with a reason of ten characters", async () => {
    const a = api([]);
    renderJobs(a);
    expect(await screen.findByText("No ZIP asked for yet.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("checkbox", { name: /ID card photos too/ }));
    const make = screen.getByRole("button", { name: "Make the ZIP" });
    await userEvent.type(screen.getByRole("textbox", { name: /Why the ID cards are needed/ }), "audit");
    expect(make).toBeDisabled();
    expect(screen.getByText("At least 10 characters.")).toBeInTheDocument();
    await userEvent.type(screen.getByRole("textbox", { name: /Why the ID cards are needed/ }), " of the top ten");
    await userEvent.click(make);
    await waitFor(() => expect(a.requestExport).toHaveBeenCalledWith("ct-1", { kind: "media", includeIdPhotos: true, idPhotosReason: "audit of the top ten" }));
    expect(await screen.findByText(/The ZIP is being made/)).toBeInTheDocument();

    // A kind that carries no photos asks for no ID cards.
    await userEvent.click(screen.getByRole("radio", { name: /Records \(CSV\)/ }));
    expect(screen.queryByRole("checkbox", { name: /ID card photos too/ })).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Make the ZIP" }));
    await waitFor(() => expect(a.requestExport).toHaveBeenLastCalledWith("ct-1", { kind: "data" }));
  });

  it("says what the server said when it will not make one, and offers that kind no more", async () => {
    let refuse = true;
    const a = api([], {
      requestExport: vi.fn(async () => {
        if (refuse) throw new ConsoleError(409, "export_kind_unavailable", [], "This server makes photo exports (media) only for now.");
        return job({ id: "job-9", state: "queued" });
      }),
    });
    renderJobs(a);
    await userEvent.click(await screen.findByRole("radio", { name: /Everything/ }));
    await userEvent.click(screen.getByRole("button", { name: "Make the ZIP" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("This server makes photo exports (media) only for now.");
    // Everything is now offered disabled, saying why, and Photos is chosen: asked for at once.
    expect(screen.getByRole("radio", { name: /Everything/ })).toBeDisabled();
    expect(screen.getByRole("radio", { name: /Photos/ })).toBeChecked();
    refuse = false;
    await userEvent.click(screen.getByRole("button", { name: "Make the ZIP" }));
    await waitFor(() => expect(a.requestExport).toHaveBeenLastCalledWith("ct-1", { kind: "media" }));
  });

  it("offers only the kinds the server makes, when the page knows them", async () => {
    renderJobs(api([]), { kinds: ["media"] });
    expect(await screen.findByRole("radio", { name: /Photos/ })).toBeEnabled();
    for (const name of [/Everything/, /Code and records/, /Records \(CSV\)/]) expect(screen.getByRole("radio", { name })).toBeDisabled();
    expect(screen.getAllByText("This server does not make it yet.")).toHaveLength(3);
  });

  it("makes one candidate's ZIP from their drawer, and shows only theirs", async () => {
    const a = api([job({ id: "job-1" }), job({ id: "job-2", kind: "candidate", attemptId: "att-7" })]);
    renderJobs(a, { attemptId: "att-7" });
    expect(await screen.findByRole("heading", { name: "This candidate's ZIP" })).toBeInTheDocument();
    expect(within(await screen.findByRole("table")).getAllByRole("row")).toHaveLength(2);
    expect(screen.queryByRole("radio")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Make the ZIP" }));
    await waitFor(() => expect(a.requestExport).toHaveBeenCalledWith("ct-1", { kind: "candidate", attemptId: "att-7" }));
  });

  it("downloads through a fresh link, and deletes an export after asking", async () => {
    const a = api([job({})]);
    const clicked: { href: string; download: boolean }[] = [];
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
      clicked.push({ href: this.href, download: this.hasAttribute("download") });
    });
    renderJobs(a);
    await userEvent.click(await screen.findByRole("button", { name: /Download Photos/ }));
    // As a download: a refusal fails the download, and the console stays on its page.
    await waitFor(() => expect(clicked).toEqual([{ href: "https://exam.test/api/exports/abc.def", download: true }]));
    expect(a.exportLink).toHaveBeenCalledWith("ct-1", "job-1");
    click.mockRestore();

    await userEvent.click(screen.getByRole("button", { name: /Delete Photos/ }));
    const dialog = await screen.findByRole("dialog", { name: "Delete this ZIP?" });
    expect(within(dialog).getByText(/Copies already downloaded stay with whoever downloaded them/)).toBeInTheDocument();
    // Not inside the table, whose cells do not wrap: its words wrap as a dialog's do.
    expect(dialog.closest("table")).toBeNull();
    await userEvent.click(within(dialog).getByRole("button", { name: "Delete" }));
    await waitFor(() => expect(a.deleteExport).toHaveBeenCalledWith("ct-1", "job-1"));
  });

  it("shows when the list cannot be loaded, with the server's reason", async () => {
    const a = api([], {
      exports: vi.fn(async () => {
        throw new ConsoleError(403, "two_factor_required", [], "Turn on two-step sign-in in Account settings to publish");
      }),
    });
    renderJobs(a);
    expect(await screen.findByText("The ZIPs could not be loaded")).toBeInTheDocument();
    expect(screen.getByText(/Turn on two-step sign-in/)).toBeInTheDocument();
  });

  it("says why before asking the server, when the page knows this account may not take evidence", async () => {
    const a = api([job({})]);
    const { container, unmount } = render(
      <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
        <ToastProvider>
          <ContestExportJobs api={a} contestId="ct-1" allowed="two-step" />
        </ToastProvider>
      </QueryClientProvider>,
    );
    expect(screen.getByText("Needs two-step sign-in")).toBeInTheDocument();
    expect(screen.getByText(/Turn on two-step sign-in in Account settings/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Make the ZIP" })).toBeNull();
    expect(screen.queryByRole("table")).toBeNull();
    expect(a.exports).not.toHaveBeenCalled();
    expect(await violations(container)).toEqual([]);
    unmount();

    renderJobs(a, { allowed: "no" });
    expect(screen.getByText("Needs: Reviewer or Owner")).toBeInTheDocument();
    expect(a.exports).not.toHaveBeenCalled();
  });

  it("reads sizes as a person would", () => {
    expect([sizeText(null), sizeText(900), sizeText(2_048), sizeText(5 * 1024 ** 2), sizeText(2 * 1024 ** 3)]).toEqual(["—", "900 B", "2.0 KB", "5.0 MB", "2.0 GB"]);
  });
});
