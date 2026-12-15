import { useCallback, useEffect, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Download, FileText, KeyRound, LockKeyhole, Mail } from "lucide-react";
import { ConsoleError } from "../api.ts";
import type { Contest, ContestApi, ContestFile, StaffRegistration } from "../contest-api.ts";
import type { Allowed } from "./content-kit.tsx";
import { ContestExportJobs } from "./ContestExportJobs.tsx";
import { Banner, EmptyState } from "./kit.tsx";

/**
 * A contest's downloads center, the files made at once (docs/learn/CONTEST.md §3.3 A9, §5.2 #40-#47, #88; lane C5a):
 * every record and every piece of evidence, each with what it is, how large it grows and who may take it, and one
 * candidate's report. The ZIP with photos is made in the background (lane C5b adds its jobs here).
 *
 * A downloaded copy leaves Parikshaa: the page says so first. Each download is audited on the server.
 *
 * Its own chunk, loaded when opened (§6.8): it imports nothing that another lazy chunk shares (the content pages' Gate,
 * the query hooks), so opening it costs this chunk alone.
 */

/** Who may take what (§5.1): the records need contest:export, the evidence contest:export_evidence; both two-step. */
export interface DownloadsCan {
  readonly export: Allowed;
  readonly evidence: Allowed;
}

export interface ContestDownloadsProps {
  readonly api: ContestApi;
  readonly contest: Contest;
  readonly can: DownloadsCan;
}

/** The roles that may, as a locked button says them. */
const NEEDS = { export: "Content reviewer, Reviewer or Owner", evidence: "Reviewer or Owner" } as const;
const TWO_STEP = "Needs two-step sign-in";
const CONFIRMED_EMAIL = "Needs a confirmed email address";
const waitsOnTwoStep = (may: Allowed): boolean => may === "two-step" || may === "sign-in-again";

/**
 * A download's button, as the console's Gate is (DESIGN-SYSTEM §1): it works when the account may; otherwise it stays
 * where it is, switched off, with a key and "Needs two-step sign-in" (the role may, the second factor is missing), a
 * letter (the address waits) or a lock and the roles that may. The reason is part of the button's name.
 */
function Gated({
  allowed,
  needs,
  children,
  className,
  ...button
}: { readonly allowed: Allowed; readonly needs: string; readonly children: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>) {
  if (allowed === "yes") {
    return (
      <button type="button" className={className} {...button}>
        {children}
      </button>
    );
  }
  const why = waitsOnTwoStep(allowed) ? TWO_STEP : allowed === "email" ? CONFIRMED_EMAIL : `Needs: ${needs}`;
  const title =
    allowed === "two-step"
      ? `${TWO_STEP}: turn it on in Account settings`
      : allowed === "sign-in-again"
        ? `${TWO_STEP}: sign in again with a code from your authenticator app`
        : allowed === "email"
          ? `${CONFIRMED_EMAIL}: open the link we sent to it`
          : why;
  const label = button["aria-label"];
  const Icon = waitsOnTwoStep(allowed) ? KeyRound : allowed === "email" ? Mail : LockKeyhole;
  return (
    <button
      type="button"
      className={[className, "gated", waitsOnTwoStep(allowed) ? "two-step" : null].filter((c) => c !== undefined && c !== null && c !== "").join(" ")}
      disabled
      title={title}
      {...(label === undefined ? {} : { "aria-label": `${label}. ${why}` })}
    >
      <Icon aria-hidden="true" />
      {children}
      {label === undefined ? <span className="visually-hidden">. {why}</span> : null}
    </button>
  );
}

interface FileRow {
  readonly file: ContestFile;
  readonly title: string;
  readonly what: string;
  /** How large it grows. */
  readonly size: (contest: Contest) => string;
}

const people = (contest: Contest): number => contest.registrations.registered + contest.registrations.withdrawn + contest.registrations.disqualified;
const rows = (n: number) => `${n.toLocaleString("en-IN")} ${n === 1 ? "row" : "rows"}`;

const RECORDS: readonly FileRow[] = [
  {
    file: "board.csv",
    title: "Final board (CSV)",
    what: "Unfrozen: rank, names, totals, a column for each problem, who was set aside and why.",
    size: (c) => rows(c.registrations.entered),
  },
  { file: "board.xlsx", title: "Final board (Excel)", what: "The same board as a workbook.", size: (c) => rows(c.registrations.entered) },
  {
    file: "registrations.csv",
    title: "Registrations",
    what: "Each registration with its system check, state and any disqualification.",
    size: (c) => rows(people(c)),
  },
  {
    file: "submissions.csv",
    title: "Submissions",
    what: "Every submission: verdict, each test's letter and time, judge time. Not the code.",
    size: () => "A row per submission",
  },
  { file: "similarity.csv", title: "Similarity pairs", what: "Each pair found, how alike, and who decided what.", size: () => "A row per pair" },
  { file: "integrity.csv", title: "Integrity cases", what: "Each case's way: decided, countersigned, told, appealed, final.", size: () => "A row per case" },
  {
    file: "clarifications.csv",
    title: "Questions and answers",
    what: "Every question a candidate asked, the answer, and who gave it.",
    size: () => "A row per question",
  },
  { file: "announcements.csv", title: "Announcements", what: "Everything said to everyone, and by whom.", size: () => "A row per announcement" },
];

const EVIDENCE: readonly FileRow[] = [
  {
    file: "events.csv",
    title: "Proctoring events",
    what: "Every event the page, the phone or the server observed, at the server's time.",
    size: () => "Up to 200,000 rows or 32 MB",
  },
  { file: "audit.csv", title: "Audit", what: "Every staff action on the contest, its exam and its attempts.", size: () => "A row per action" },
  {
    file: "code.zip",
    title: "Code (ZIP)",
    what: "Each submission's program by candidate and problem, how it was typed, and the records.",
    size: () => "Up to 200 MB",
  },
  { file: "data.zip", title: "All records (ZIP)", what: "Every table, the addresses and browsers as they were among them.", size: () => "Up to 200 MB" },
];

/** What a failed download should say, in the server's words where they help. */
function failureOf(error: unknown): string {
  if (error instanceof ConsoleError) {
    if (error.code === "use_export_job") return "This is too large to make at once. Ask for it as a background export instead.";
    if (error.code === "export_busy") return "Your last download is still being made. Wait for it, then try again.";
    if (error.code === "not_built") return error.detail ?? "This download is not ready on this server yet.";
    if (error.code === "two_factor_required") return "Downloads need two-step sign-in. Turn it on in Account settings, then sign in again.";
    if (error.detail !== undefined) return error.detail;
  }
  return "The download failed. Your connection may have dropped: try again.";
}

function save(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

/** A display name as the server slugs it for a file name: letters without accents, digits and dashes. */
const slugOf = (text: string): string =>
  text
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 30) || "candidate";

/** The file's name as the server gives it: contest-<slug>-<name>.<ext>. */
const fileName = (contest: Contest, file: ContestFile): string => `contest-${contest.slug}-${file}`;

/**
 * The downloads center. Without a contest to show (the section's placeholder, before lane C4 gives it one), it says
 * what will be here.
 */
export function ContestDownloads(props: Partial<ContestDownloadsProps>) {
  const { api, contest, can } = props;
  if (api === undefined || contest === undefined || can === undefined) {
    return (
      <EmptyState icon={Download} compact>
        Every download of a contest will be here: the board, registrations, submissions, cases, each candidate&apos;s report and the evidence.
      </EmptyState>
    );
  }
  return <Center api={api} contest={contest} can={can} />;
}

function Center({ api, contest, can }: ContestDownloadsProps) {
  const [failure, setFailure] = useState<{ readonly title: string; readonly message: string } | null>(null);
  const [done, setDone] = useState("");
  const [busy, setBusy] = useState<ContestFile | null>(null);

  const take = async (row: FileRow) => {
    setFailure(null);
    setDone("");
    setBusy(row.file);
    try {
      save(await api.file(contest.id, row.file), fileName(contest, row.file));
      setDone(`${row.title} downloaded.`);
    } catch (error) {
      setFailure({ title: `${row.title} could not be downloaded.`, message: failureOf(error) });
    } finally {
      setBusy(null);
    }
  };

  // Each file's button sits under its name, in the first column: on a phone the table scrolls sideways inside its box,
  // and the first column is the one in view, so the page's one action (or why it is locked) never needs a scroll.
  const table = (label: string, list: readonly FileRow[], allowed: Allowed, needs: string) => (
    <div className="scroll" tabIndex={0} role="region" aria-label={label}>
      <table>
        <thead>
          <tr>
            <th scope="col">File</th>
            <th scope="col">What is in it</th>
            <th scope="col">Size</th>
          </tr>
        </thead>
        <tbody>
          {list.map((row) => (
            <tr key={row.file}>
              <td>
                <strong>{row.title}</strong>
                <div className="notice small mono">{row.file}</div>
                <div className="row">
                  <Gated
                    allowed={allowed}
                    needs={needs}
                    className="secondary"
                    disabled={busy !== null}
                    aria-label={`Download ${row.title}`}
                    onClick={() => void take(row)}
                  >
                    <Download aria-hidden="true" />
                    {busy === row.file ? "Making…" : "Download"}
                  </Gated>
                </div>
              </td>
              <td>{row.what}</td>
              <td className="notice small">{row.size(contest)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <section aria-labelledby="ct-downloads-title" className="ct-downloads">
      <h2 id="ct-downloads-title">Downloads</h2>
      <Banner tone="warning" title="A downloaded copy is yours to keep safe">
        Parikshaa cannot erase it. When a candidate&apos;s data is erased, erase it from your copies too. Every download is recorded in the audit.
      </Banner>
      {failure === null ? null : (
        <Banner tone="danger" title={failure.title}>
          {failure.message}
        </Banner>
      )}
      <p className="visually-hidden" role="status">
        {done}
      </p>
      <h3>Records</h3>
      <p className="notice small">Needs: {NEEDS.export}, with two-step sign-in. Times are in IST, and every cell is safe to open in a spreadsheet.</p>
      {table("Records", RECORDS, can.export, NEEDS.export)}
      <h3>Evidence</h3>
      <p className="notice small">Needs: {NEEDS.evidence}, with two-step sign-in. What proctoring recorded are observations for a person to weigh.</p>
      {table("Evidence", EVIDENCE, can.evidence, NEEDS.evidence)}
      <CandidateReport api={api} contest={contest} allowed={can.evidence} />
      <p className="notice small">Photos (webcam, screen, phone, room) come in a ZIP made in the background, as do files too large for these.</p>
      <ContestExportJobs api={api} contestId={contest.id} allowed={can.evidence} />
    </section>
  );
}

/** Those who entered, read a page of registrations at a time; nothing is read for someone who may not take a report. */
function useEntered(api: ContestApi, contestId: string, may: boolean) {
  const [state, setState] = useState<{
    readonly entered: readonly StaffRegistration[];
    readonly read: number;
    readonly total: number | null;
    readonly page: number;
    readonly loading: boolean;
    readonly error: unknown;
  }>({ entered: [], read: 0, total: null, page: 0, loading: false, error: null });

  const load = useCallback(
    async (page: number) => {
      setState((s) => ({ ...s, loading: true, error: null }));
      try {
        const got = await api.registrations(contestId, { page });
        // The first page starts the list afresh (a second mount in development reads it again).
        setState((s) => ({
          entered: [...(page === 1 ? [] : s.entered), ...got.registrations.filter((r) => r.attemptId !== null)],
          read: (page === 1 ? 0 : s.read) + got.registrations.length,
          total: got.registrations.length === 0 ? s.read : got.total,
          page,
          loading: false,
          error: null,
        }));
      } catch (error) {
        setState((s) => ({ ...s, loading: false, error }));
      }
    },
    [api, contestId],
  );

  useEffect(() => {
    if (may) void load(1);
  }, [may, load]);

  const more = state.total !== null && state.read < state.total;
  return { ...state, more, loadMore: () => void load(state.page + 1) };
}

/** One candidate's report: chosen from those who entered. */
function CandidateReport({ api, contest, allowed }: { api: ContestApi; contest: Contest; allowed: Allowed }) {
  const [chosen, setChosen] = useState("");
  const [making, setMaking] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const may = allowed === "yes";
  const list = useEntered(api, contest.id, may);

  const report = async () => {
    setFailure(null);
    setMaking(true);
    try {
      const who = list.entered.find((r) => r.attemptId === chosen);
      save(await api.candidateReport(contest.id, chosen), `contest-${contest.slug}-${slugOf(who?.displayName ?? "")}-report.pdf`);
    } catch (error) {
      setFailure(failureOf(error));
    } finally {
      setMaking(false);
    }
  };

  const loaded = list.total !== null;
  return (
    <>
      <h3>One candidate&apos;s report</h3>
      <p className="notice small">
        A PDF: the identity photos beside the account&apos;s name, the record of the attempt, the address and browser as they were, photos with their times,
        every event, every submission with its code, similarity pairs and cases. Needs: {NEEDS.evidence}.
      </p>
      {failure === null ? null : (
        <Banner tone="danger" title="The report could not be made.">
          {failure}
        </Banner>
      )}
      {list.error === null ? null : (
        <Banner tone="danger" title="The candidates could not be loaded.">
          {failureOf(list.error)}
        </Banner>
      )}
      {may && loaded && list.entered.length === 0 && !list.more ? (
        <EmptyState icon={FileText} compact>
          Nobody has entered the contest yet: a report is made once a candidate has.
        </EmptyState>
      ) : (
        <div className="field">
          <label htmlFor="ct-report-who">Candidate</label>
          <select id="ct-report-who" value={chosen} disabled={!may || !loaded} onChange={(e) => setChosen(e.target.value)}>
            <option value="">{may && !loaded ? "Loading candidates…" : "Choose a candidate"}</option>
            {list.entered.map((r) => (
              <option key={r.id} value={r.attemptId ?? ""}>
                {r.displayName} ({r.learnerName})
              </option>
            ))}
          </select>
          {list.more ? (
            <button type="button" className="quiet" disabled={list.loading} onClick={list.loadMore}>
              {list.loading ? "Loading…" : "Load more candidates"}
            </button>
          ) : null}
          <Gated allowed={allowed} needs={NEEDS.evidence} className="secondary" disabled={chosen === "" || making} onClick={() => void report()}>
            <FileText aria-hidden="true" />
            {making ? "Making the report…" : "Download report (PDF)"}
          </Gated>
        </div>
      )}
    </>
  );
}
