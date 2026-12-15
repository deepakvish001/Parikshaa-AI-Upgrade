import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ConsoleError } from "../api.ts";
import type { Contest, ContestApi, Registrations, StaffRegistration } from "../contest-api.ts";
import { ContestDownloads, type DownloadsCan } from "./ContestDownloads.tsx";

/**
 * A contest's downloads center (docs/learn/CONTEST.md §3.3 A9; lane C5a), against a stub of ContestApi: what each file
 * is and who may take it, the copy's warning first, a download saved under the server's name, a refusal said in
 * words, and one candidate's report. axe as in kit.test.tsx: colour contrast and target size need a laid-out page.
 */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const contest = {
  id: "c1",
  slug: "dec-open",
  title: "December Open",
  registrations: { registered: 1_998, checked: 1_900, entered: 1_950, withdrawn: 2, disqualified: 3 },
} as unknown as Contest;

const registration = (id: string, attemptId: string | null, displayName: string): StaffRegistration =>
  ({ id, attemptId, displayName, learnerName: `${displayName} (account)` }) as unknown as StaffRegistration;

function stubApi(options: { readonly file?: (name: string) => Promise<Blob>; readonly pages?: readonly Registrations[] } = {}) {
  const pages = options.pages ?? [
    { registrations: [registration("r1", "a1", "Asha"), registration("r2", null, "Chetan")], total: 2, page: 1, counts: contest.registrations },
  ];
  return {
    file: vi.fn(async (_contestId: string, name: string) => (options.file === undefined ? new Blob(["x"]) : options.file(name))),
    candidateReport: vi.fn(async () => new Blob(["%PDF"])),
    registrations: vi.fn(async (_id: string, o: { page?: number } = {}) => pages[(o.page ?? 1) - 1]!),
    // Lane C5b's ZIPs made in the background, listed under the files (ContestExportJobs).
    exports: vi.fn(async () => []),
  } as unknown as ContestApi & { file: ReturnType<typeof vi.fn>; candidateReport: ReturnType<typeof vi.fn>; registrations: ReturnType<typeof vi.fn> };
}

const ALL: DownloadsCan = { export: "yes", evidence: "yes" };

function show(api: ContestApi, can: DownloadsCan = ALL) {
  const queries = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queries}>
      <ContestDownloads api={api} contest={contest} can={can} />
    </QueryClientProvider>,
  );
}

let saved: string[] = [];
beforeEach(() => {
  saved = [];
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:x");
  vi.spyOn(URL, "revokeObjectURL").mockReturnValue(undefined);
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
    saved.push(this.download);
  });
});
afterEach(() => vi.restoreAllMocks());

describe("the downloads center", () => {
  it("says first that a copy is the downloader's to keep safe, then every file, what it is and how large it grows", async () => {
    const { container } = show(stubApi());
    expect(screen.getByRole("heading", { level: 2, name: "Downloads" })).toBeInTheDocument();
    expect(screen.getByText("A downloaded copy is yours to keep safe")).toBeInTheDocument();
    expect(screen.getByText(/Parikshaa cannot erase it/)).toBeInTheDocument();
    const records = screen.getByRole("region", { name: "Records" });
    for (const name of [
      "board.csv",
      "board.xlsx",
      "registrations.csv",
      "submissions.csv",
      "similarity.csv",
      "integrity.csv",
      "clarifications.csv",
      "announcements.csv",
    ]) {
      expect(within(records).getByText(name)).toBeInTheDocument();
    }
    expect(within(records).getAllByText("1,950 rows")).toHaveLength(2);
    expect(within(records).getByText("2,003 rows")).toBeInTheDocument();
    const evidence = screen.getByRole("region", { name: "Evidence" });
    for (const name of ["events.csv", "audit.csv", "code.zip", "data.zip"]) expect(within(evidence).getByText(name)).toBeInTheDocument();
    await screen.findByRole("option", { name: "Asha (Asha (account))" });
    expect(await violations(container)).toEqual([]);
  });

  it("puts each file's button under its name, in the first column: the one a phone shows without scrolling the table", () => {
    show(stubApi());
    for (const region of ["Records", "Evidence"]) {
      const rows = within(screen.getByRole("region", { name: region })).getAllByRole("row").slice(1);
      expect(rows.length).toBeGreaterThan(3);
      for (const row of rows) {
        const [first, ...rest] = within(row).getAllByRole("cell");
        expect(within(first!).getByRole("button", { name: /^Download / })).toBeInTheDocument();
        for (const cell of rest) expect(within(cell).queryByRole("button")).toBeNull();
      }
    }
  });

  it("downloads a file under the server's name, and says so", async () => {
    const api = stubApi();
    show(api);
    await userEvent.click(screen.getByRole("button", { name: "Download Code (ZIP)" }));
    await waitFor(() => expect(saved).toEqual(["contest-dec-open-code.zip"]));
    expect(api.file).toHaveBeenCalledWith("c1", "code.zip");
    expect(screen.getByText("Code (ZIP) downloaded.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Download Final board (Excel)" }));
    await waitFor(() => expect(saved).toEqual(["contest-dec-open-code.zip", "contest-dec-open-board.xlsx"]));
  });

  it("says in words why a download was refused: too large for now, still making the last one", async () => {
    const api = stubApi({
      file: async (name) => {
        throw name === "events.csv" ? new ConsoleError(409, "use_export_job", [], "events.csv is too large") : new ConsoleError(429, "export_busy");
      },
    });
    show(api);
    await userEvent.click(screen.getByRole("button", { name: "Download Proctoring events" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Proctoring events could not be downloaded.This is too large to make at once. Ask for it as a background export instead.",
    );
    await userEvent.click(screen.getByRole("button", { name: "Download Audit" }));
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Your last download is still being made."));
    expect(saved).toEqual([]);
  });

  it("locks what a role may not take, saying who may; a content reviewer takes the records only", async () => {
    const api = stubApi();
    const { container } = show(api, { export: "yes", evidence: "no" });
    const evidence = screen.getByRole("region", { name: "Evidence" });
    for (const button of within(evidence).getAllByRole("button")) {
      expect(button).toBeDisabled();
      expect(button).toHaveAccessibleName(/Needs: Reviewer or Owner/);
    }
    expect(
      within(screen.getByRole("region", { name: "Records" }))
        .getAllByRole("button")
        .every((b) => !(b as HTMLButtonElement).disabled),
    ).toBe(true);
    // The candidates are not even read for someone who may not take a report.
    expect(api.registrations).not.toHaveBeenCalled();
    expect(screen.getByRole("combobox", { name: "Candidate" })).toBeDisabled();
    expect(await violations(container)).toEqual([]);
  });

  it("asks for two-step sign-in where the role may but the second factor is missing", () => {
    show(stubApi(), { export: "two-step", evidence: "sign-in-again" });
    for (const button of screen.getAllByRole("button", { name: /^Download / })) {
      expect(button).toBeDisabled();
      expect(button).toHaveAccessibleName(/Needs two-step sign-in/);
    }
  });

  it("makes one candidate's report, from those who entered, reading more of them when asked", async () => {
    const api = stubApi({
      pages: [
        { registrations: [registration("r1", "a1", "Asha"), registration("r2", null, "Chetan")], total: 3, page: 1, counts: contest.registrations },
        { registrations: [registration("r3", "a3", "Émile Zola")], total: 3, page: 2, counts: contest.registrations },
      ],
    });
    show(api);
    const who = await screen.findByRole("combobox", { name: "Candidate" });
    // Chetan never entered: there is nothing to report on.
    expect(within(who).queryByRole("option", { name: /Chetan/ })).toBeNull();
    const button = screen.getByRole("button", { name: "Download report (PDF)" });
    expect(button).toBeDisabled();
    await userEvent.click(await screen.findByRole("button", { name: "Load more candidates" }));
    await screen.findByRole("option", { name: "Émile Zola (Émile Zola (account))" });
    await userEvent.selectOptions(who, "a3");
    await userEvent.click(button);
    await waitFor(() => expect(saved).toEqual(["contest-dec-open-emile-zola-report.pdf"]));
    expect(api.candidateReport).toHaveBeenCalledWith("c1", "a3");
    expect(screen.queryByRole("button", { name: "Load more candidates" })).toBeNull();
  });

  it("says when nobody has entered yet", async () => {
    show(stubApi({ pages: [{ registrations: [registration("r2", null, "Chetan")], total: 1, page: 1, counts: contest.registrations }] }));
    expect(await screen.findByText(/Nobody has entered the contest yet/)).toBeInTheDocument();
  });

  it("without a contest to show, says what will be here", () => {
    render(<ContestDownloads />);
    expect(screen.getByText(/Every download of a contest will be here/)).toBeInTheDocument();
  });
});
