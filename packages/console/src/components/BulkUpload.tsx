import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FileStack } from "lucide-react";
import { base64Of, type ConsoleClient } from "../api.ts";
import { DropZone, EmptyState, SkeletonRows } from "./kit.tsx";
import { NEEDS, type ContentCan } from "./content-kit.tsx";
import { failure, megabytes, plural, UploadReport, when } from "./content-shared.tsx";
import "./BulkUpload.css";

// Where an item stands: content-shared.tsx's, said again here for today's imports.
export { standingOf } from "./content-shared.tsx";

/**
 * The bulk content upload (tracker plan row 141, part B): a bundle of DSA,
 * SQL, MCQ, lesson, project or system design items (docs/content/
 * CONTENT-FORMAT.md) in; each item checked by machine and kept as a draft;
 * a reviewer reads the report and publishes. Learn shows nothing until then.
 *
 * Uploading needs `content:edit`; publishing `content:publish` and two-step
 * sign-in; the reports `content:read` (P06, F4 §3.8).
 */

/** The server's limit on a bundle file (BUNDLE_LIMITS.fileBytes). */
export const BUNDLE_MAX_BYTES = 20 * 1024 * 1024;

export function BulkUpload({ client, can, pollMs = 2000 }: { client: ConsoleClient; can: ContentCan; pollMs?: number }) {
  const queryClient = useQueryClient();
  const [file, setFile] = useState<File | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const history = useQuery({
    queryKey: ["content", "uploads"],
    queryFn: () => client.contentUploads(),
    // An upload still on the runner: its counts move.
    refetchInterval: (query) => (query.state.data?.some((u) => u.state === "checking") === true ? pollMs : false),
  });
  const send = useMutation({
    mutationFn: async (chosen: File) => client.uploadContent(chosen.name, await base64Of(chosen)),
    onSuccess: (upload) => {
      setFile(null);
      queryClient.setQueryData(["content", "upload", upload.id], upload);
      setOpen(upload.id);
      void queryClient.invalidateQueries({ queryKey: ["content", "uploads"] });
    },
  });
  const tooBig = file !== null && file.size > BUNDLE_MAX_BYTES;
  const uploads = history.data ?? [];

  return (
    <>
      <section className="card prep-card" aria-label="Bulk upload">
        <div className="bar">
          <strong>Bulk upload</strong>
        </div>
        <p className="notice">
          A bundle of lessons and problems written to the content format (docs/content): DSA, SQL, MCQ, lessons, projects and system design. Each item is checked by machine, its
          format and rules at once, then its programs on the code runner. An item that passes is kept as a draft; learners see it only once a reviewer publishes it here.
        </p>
        {can.edit === "yes" ? (
          <>
            <DropZone
              label="Choose a bundle"
              name="Content bundle (JSON or ZIP)"
              accept=".json,.zip,application/json,application/zip"
              chosen={file === null ? null : `${file.name} (${megabytes(file.size)})`}
              hint="One JSON file, or a ZIP of a folder with manifest.json at its root. 20 MB at most."
              onFile={(chosen) => {
                send.reset();
                setFile(chosen);
              }}
              disabled={send.isPending ? "Uploading…" : undefined}
            />
            {tooBig ? (
              <p className="error" role="alert">
                {file.name} is {megabytes(file.size)}; a bundle may be 20 MB at most. Split it into two bundles.
              </p>
            ) : null}
            <div className="row">
              <button type="button" disabled={file === null || tooBig || send.isPending} onClick={() => file !== null && send.mutate(file)}>
                {send.isPending ? "Uploading…" : "Upload and check"}
              </button>
            </div>
            {send.isError ? (
              <p className="error" role="alert">
                {failure(send.error, "That bundle could not be uploaded. Try again.")}
              </p>
            ) : null}
          </>
        ) : (
          <p className="notice">You can read the reports here. Uploading needs: {NEEDS.edit}; publishing needs: {NEEDS.publish}.</p>
        )}
      </section>

      {open === null ? null : <UploadReport key={open} client={client} id={open} publish={can.publish} pollMs={pollMs} />}

      <section className="card prep-card" aria-label="Uploads">
        <div className="bar">
          <strong>Uploads</strong>
        </div>
        {history.isPending ? (
          <SkeletonRows rows={3} columns={5} label="Loading the uploads…" />
        ) : history.isError ? (
          <p className="error" role="alert">
            {failure(history.error, "The uploads could not be loaded.")}
          </p>
        ) : uploads.length === 0 ? (
          <EmptyState icon={FileStack} compact>
            No bundles uploaded yet. Each upload and its report stays here.
          </EmptyState>
        ) : (
          <div className="scroll">
            <table className="content-uploads">
              <thead>
                <tr>
                  <th scope="col">Bundle</th>
                  <th scope="col">Uploaded</th>
                  <th scope="col">Items</th>
                  <th scope="col">Live on Learn</th>
                </tr>
              </thead>
              <tbody>
                {uploads.map((u) => (
                  <tr key={u.id} aria-current={u.id === open ? "true" : undefined}>
                    <td>
                      <button type="button" className="link" onClick={() => setOpen(u.id)}>
                        {u.title}
                      </button>
                      <div className="notice">
                        {u.bundleId}, version {u.bundleVersion}
                      </div>
                    </td>
                    <td>
                      {when(u.createdAt)}
                      <div className="notice">by {u.createdBy.name}</div>
                    </td>
                    <td>
                      {u.state === "checking" ? (
                        <span className="pill live">Checking</span>
                      ) : (
                        <>
                          {u.counts.passed} passed, {u.counts.failed} failed
                          {u.counts.skipped > 0 ? `, ${u.counts.skipped} skipped` : ""}
                        </>
                      )}
                      <div className="notice">of {plural(u.counts.total, "item")}</div>
                    </td>
                    <td className="num">{u.published}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
