import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Archive, Download, Trash2 } from "lucide-react";
import { Dialog, useToast } from "@parikshaa/brand/ui";
import { ConsoleError } from "../api.ts";
import type { ContestApi, ExportJob, ExportKind, ExportState } from "../contest-api.ts";
import type { Allowed } from "./content-kit.tsx";
import { Banner, EmptyState, SkeletonRows } from "./kit.tsx";
import "./ContestExportJobs.css";

/**
 * A contest's ZIPs made in the background (docs/learn/CONTEST.md §3.3 A9, §5.2 #48-#53, §5.12; lane C5b): asked for
 * here, made by the server, and fetched through a link of fifteen minutes that asks again who is downloading. Each is
 * kept seven days and may be downloaded three times; a large one comes in parts, each its own row. ID card photos go
 * in only when asked for apart, with a reason. Owners and reviewers with two-step sign-in (contest:export_evidence);
 * the server says so to anyone else. The downloads centre (ContestDownloads.tsx) shows it below the files made at once;
 * a candidate's drawer shows it for one candidate (`attemptId`). Given what this account may do (`allowed`, as the
 * page knows it), it says why before asking the server anything. A kind this server does not make (`kinds`, from the
 * list's answer, or a refusal it gave) is offered disabled, with the server's reason.
 */

const KIND_WORDS: Record<ExportKind, string> = {
  everything: "Everything",
  code: "Code and records",
  media: "Photos",
  data: "Records (CSV)",
  candidate: "One candidate",
};

const KIND_NOTES: Record<Exclude<ExportKind, "candidate">, string> = {
  everything: "Every table, and for each candidate their report, photos, code and playback.",
  code: "Every submission's code by candidate and problem, how it was typed, and the tables.",
  media: "Webcam, screen, phone and room photos by candidate, with their times. Large: it may come in parts.",
  data: "Every table as CSV: registrations, submissions, events, cases, devices, the audit.",
};

const STATE_WORDS: Record<ExportState, string> = {
  queued: "Waiting",
  running: "Being made",
  ready: "Ready",
  failed: "Failed",
  expired: "Expired",
  revoked: "Deleted",
};

const STATE_TONE: Record<ExportState, string> = {
  queued: "tone-live",
  running: "tone-live",
  ready: "tone-ok",
  failed: "tone-bad",
  expired: "",
  revoked: "",
};

const when = (iso: string) => new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }).format(new Date(iso));

/** A size as a person reads it. */
export function sizeText(bytes: number | null): string {
  if (bytes === null) return "—";
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${value < 10 ? value.toFixed(1) : Math.round(value)} ${units[unit]}`;
}

const reasonOf = (error: unknown, fallback: string) => (error instanceof ConsoleError && error.detail !== undefined ? error.detail : fallback);

/** Why this account may not make or fetch these ZIPs, and what to do about it; null when it may. */
function refusal(allowed: Allowed): { readonly title: string; readonly body: string } | null {
  switch (allowed) {
    case "yes":
      return null;
    case "two-step":
      return { title: "Needs two-step sign-in", body: "These ZIPs hold photos and other evidence. Turn on two-step sign-in in Account settings to ask for or download one." };
    case "sign-in-again":
      return { title: "Needs two-step sign-in", body: "This sign-in did not use your authenticator app. Sign out and sign in again with a code to ask for or download one." };
    case "email":
      return { title: "Needs a confirmed email address", body: "Open the link we sent to your address, then come back." };
    case "no":
      return { title: "Needs: Reviewer or Owner", body: "These ZIPs hold photos and other evidence, so only a reviewer or the owner, with two-step sign-in, may make or download them." };
  }
}

/**
 * Open a link the browser saves as a file. As a download (same site): a refusal (link out of time, role or second
 * factor gone, downloads spent, too quick) is a failed download, never the console's page swapped for the answer.
 */
function save(url: string): void {
  const a = document.createElement("a");
  a.href = url;
  a.download = "";
  a.rel = "noopener noreferrer";
  document.body.append(a);
  a.click();
  a.remove();
}

export function ContestExportJobs({
  api,
  contestId,
  attemptId,
  nameOf,
  allowed = "yes",
  kinds,
}: {
  api: ContestApi;
  contestId: string;
  /** One candidate's attempt: the form makes their ZIP only, and the list shows theirs. */
  attemptId?: string;
  /** A member of staff's name by their id, for "Asked by"; their id when absent. */
  nameOf?: (userId: string) => string | undefined;
  /** What this account may do with contest:export_evidence, as the page knows it; the server checks again. */
  allowed?: Allowed;
  /** The kinds this server makes (GET …/exports answers `kinds`); every kind when absent, until the server refuses one. */
  kinds?: readonly ExportKind[];
}) {
  const queryClient = useQueryClient();
  const key = ["contest-exports", contestId];
  const refused = refusal(allowed);
  const [deleting, setDeleting] = useState<ExportJob | null>(null);
  const jobs = useQuery({
    queryKey: key,
    queryFn: () => api.exports(contestId),
    enabled: refused === null,
    // While one is being made, look again every few seconds.
    refetchInterval: (query) => ((query.state.data ?? []).some((j) => j.state === "queued" || j.state === "running") ? 3_000 : false),
  });
  const shown = (jobs.data ?? []).filter((job) => attemptId === undefined || job.attemptId === attemptId);
  const refresh = () => void queryClient.invalidateQueries({ queryKey: key });

  return (
    <section className="card export-jobs" aria-labelledby={`export-jobs-${contestId}`}>
      <div className="bar">
        <h2 className="card-title" id={`export-jobs-${contestId}`}>
          {attemptId === undefined ? "ZIPs made in the background" : "This candidate's ZIP"}
        </h2>
      </div>
      <p className="notice">
        A downloaded copy is yours to look after: Parikshaa cannot delete it. When a candidate&apos;s data is erased, delete your copies too. Each ZIP is kept
        seven days and may be downloaded three times, each through a link of fifteen minutes.
      </p>
      {refused !== null ? (
        <Banner tone="warning" title={refused.title}>
          {refused.body}
        </Banner>
      ) : (
        <ExportForm api={api} contestId={contestId} attemptId={attemptId} kinds={kinds} onAsked={refresh} />
      )}
      {refused !== null ? null : jobs.isPending ? (
        <SkeletonRows rows={2} columns={6} label="Loading the ZIPs…" />
      ) : jobs.isError ? (
        <Banner tone="danger" title="The ZIPs could not be loaded" action={<button type="button" onClick={() => void jobs.refetch()}>Try again</button>}>
          {reasonOf(jobs.error, "Try again in a moment.")}
        </Banner>
      ) : shown.length === 0 ? (
        <EmptyState icon={Archive} compact>
          No ZIP asked for yet.
        </EmptyState>
      ) : (
        <div className="export-jobs-scroll" tabIndex={0} role="region" aria-label="ZIPs asked for">
          <table className="export-jobs-table">
            <thead>
              <tr>
                <th scope="col">What</th>
                <th scope="col">Asked</th>
                <th scope="col">State</th>
                <th scope="col">Size</th>
                <th scope="col">Kept until</th>
                <th scope="col">Downloads</th>
                <th scope="col">
                  <span className="visually-hidden">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {shown.map((job) => (
                <ExportRow key={job.id} api={api} contestId={contestId} job={job} nameOf={nameOf} onChange={refresh} onDelete={setDeleting} />
              ))}
            </tbody>
          </table>
        </div>
      )}
      {deleting === null ? null : <DeleteDialog api={api} contestId={contestId} job={deleting} onClose={() => setDeleting(null)} onDeleted={refresh} />}
    </section>
  );
}

/** Asked before an export goes: outside the table, so its text wraps as a dialog's does. */
function DeleteDialog({ api, contestId, job, onClose, onDeleted }: { api: ContestApi; contestId: string; job: ExportJob; onClose: () => void; onDeleted: () => void }) {
  const toast = useToast();
  const remove = useMutation({
    mutationFn: () => api.deleteExport(contestId, job.id),
    onSuccess: () => {
      onClose();
      toast("Deleted, with every part of it", "success");
      onDeleted();
    },
  });
  return (
    <Dialog label="Delete this ZIP?" onClose={onClose}>
      <h2>Delete this ZIP?</h2>
      <p>Its file goes from storage, with every part of it, and its links stop working. Copies already downloaded stay with whoever downloaded them.</p>
      {remove.error === null ? null : (
        <p className="error" role="alert">
          {reasonOf(remove.error, "It could not be deleted. Try again.")}
        </p>
      )}
      <div className="row">
        <button type="button" className="danger" disabled={remove.isPending} onClick={() => remove.mutate()}>
          Delete
        </button>
        <button type="button" className="secondary" onClick={onClose}>
          Keep it
        </button>
      </div>
    </Dialog>
  );
}

function ExportForm({
  api,
  contestId,
  attemptId,
  kinds,
  onAsked,
}: {
  api: ContestApi;
  contestId: string;
  attemptId: string | undefined;
  kinds: readonly ExportKind[] | undefined;
  onAsked: () => void;
}) {
  const toast = useToast();
  const [kind, setKind] = useState<Exclude<ExportKind, "candidate">>("media");
  // Kinds the server said it does not make, with its words: offered disabled from then on.
  const [notMade, setNotMade] = useState<Partial<Record<ExportKind, string>>>({});
  const whyNot = (k: ExportKind): string | undefined => notMade[k] ?? (kinds === undefined || kinds.includes(k) ? undefined : "This server does not make it yet.");
  const [idPhotos, setIdPhotos] = useState(false);
  const [reason, setReason] = useState("");
  const carriesPhotos = attemptId !== undefined || kind === "everything" || kind === "media";
  const withIds = idPhotos && carriesPhotos;
  const ask = useMutation({
    mutationFn: () =>
      api.requestExport(contestId, {
        kind: attemptId === undefined ? kind : "candidate",
        ...(attemptId === undefined ? {} : { attemptId }),
        ...(withIds ? { includeIdPhotos: true, idPhotosReason: reason.trim() } : {}),
      }),
    onSuccess: () => {
      toast("The ZIP is being made: it appears below when ready", "success");
      setIdPhotos(false);
      setReason("");
      onAsked();
    },
    onError: (error) => {
      if (error instanceof ConsoleError && error.code === "export_kind_unavailable") {
        const asked = attemptId === undefined ? kind : "candidate";
        setNotMade((was) => ({ ...was, [asked]: reasonOf(error, "This server does not make it yet.") }));
        if (asked !== "media") setKind("media");
      }
    },
  });
  const unavailable = whyNot(attemptId === undefined ? kind : "candidate");
  const valid = (!withIds || reason.trim().length >= 10) && unavailable === undefined;
  return (
    <form
      className="export-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (valid) ask.mutate();
      }}
    >
      {attemptId === undefined ? (
        <fieldset className="export-kinds">
          <legend>What to put in</legend>
          {(Object.keys(KIND_NOTES) as Exclude<ExportKind, "candidate">[]).map((k) => (
            <label key={k} className="export-kind">
              <input type="radio" name={`export-kind-${contestId}`} value={k} checked={kind === k} disabled={whyNot(k) !== undefined} onChange={() => setKind(k)} />
              <span>
                <strong>{KIND_WORDS[k]}</strong>
                <span className="notice small">{whyNot(k) ?? KIND_NOTES[k]}</span>
              </span>
            </label>
          ))}
        </fieldset>
      ) : (
        <p className="notice">{unavailable ?? "Their report, photos, events, code and playback, in one ZIP."}</p>
      )}
      {carriesPhotos ? (
        <div className="export-ids">
          <label className="inline">
            <input type="checkbox" checked={idPhotos} onChange={(e) => setIdPhotos(e.target.checked)} /> ID card photos too
          </label>
          {idPhotos ? (
            <label>
              Why the ID cards are needed (kept with the export and in the audit log)
              <textarea rows={2} value={reason} maxLength={300} onChange={(e) => setReason(e.target.value)} placeholder="For example: the university asked for the identity record of the top 10." />
              {reason.trim().length > 0 && reason.trim().length < 10 ? <span className="notice small">At least 10 characters.</span> : null}
            </label>
          ) : null}
        </div>
      ) : null}
      {ask.error === null ? null : (
        <p className="error" role="alert">
          {reasonOf(ask.error, "The ZIP could not be asked for. Try again.")}
        </p>
      )}
      <div className="row">
        <button type="submit" disabled={!valid || ask.isPending}>
          <Archive aria-hidden="true" />
          {ask.isPending ? "Asking…" : "Make the ZIP"}
        </button>
      </div>
    </form>
  );
}

function ExportRow({
  api,
  contestId,
  job,
  nameOf,
  onChange,
  onDelete,
}: {
  api: ContestApi;
  contestId: string;
  job: ExportJob;
  nameOf: ((userId: string) => string | undefined) | undefined;
  onChange: () => void;
  onDelete: (job: ExportJob) => void;
}) {
  const toast = useToast();
  const fetchIt = useMutation({
    mutationFn: () => api.exportLink(contestId, job.id),
    onSuccess: ({ url }) => {
      save(url);
      toast("Downloading: the link works for fifteen minutes", "success");
      window.setTimeout(onChange, 1_500);
    },
    onError: (error) => toast(reasonOf(error, "The download could not start. Try again."), "error"),
  });
  const left = job.maxDownloads - job.downloads;
  const what = `${KIND_WORDS[job.kind]}${job.includeIdPhotos ? ", with ID cards" : ""}${job.parts !== null && job.parts > 1 ? ` · part ${job.part} of ${job.parts}` : ""}`;
  const live = job.state === "queued" || job.state === "running" || job.state === "ready" || job.state === "failed";
  return (
    <tr data-state={job.state}>
      <th scope="row">{what}</th>
      <td>
        {when(job.requestedAt)}
        <span className="notice small"> by {nameOf?.(job.requestedBy) ?? job.requestedBy}</span>
      </td>
      <td>
        <span className={`pill ${STATE_TONE[job.state]}`}>{STATE_WORDS[job.state]}</span>
        {job.state === "running" ? (
          <span className="export-progress">
            <span className="bar-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={job.progress} aria-label={`${what}: ${job.progress}% made`}>
              <span className="bar-fill" style={{ width: `${job.progress}%` }} />
            </span>{" "}
            {job.progress}%
          </span>
        ) : null}
        {job.state === "failed" && job.error !== null ? <span className="notice small export-error">{job.error}</span> : null}
      </td>
      <td>{sizeText(job.bytes)}</td>
      <td>{job.expiresAt === null ? "—" : when(job.expiresAt)}</td>
      <td>
        {job.downloads} / {job.maxDownloads}
      </td>
      <td className="export-actions">
        {job.state === "ready" ? (
          <button type="button" className="secondary" disabled={left <= 0 || fetchIt.isPending} onClick={() => fetchIt.mutate()} aria-label={`Download ${what}`}>
            <Download aria-hidden="true" />
            {left <= 0 ? "All downloads used" : "Download"}
          </button>
        ) : null}
        {live ? (
          <button type="button" className="icon" onClick={() => onDelete(job)} aria-label={`Delete ${what}`}>
            <Trash2 aria-hidden="true" />
          </button>
        ) : null}
        {job.state === "ready" && job.sha256 !== null ? (
          <details className="export-hash">
            <summary>SHA-256</summary>
            <code>{job.sha256}</code>
          </details>
        ) : null}
      </td>
    </tr>
  );
}
