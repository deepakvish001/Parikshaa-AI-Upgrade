import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useId, useRef, useState, type ReactNode } from "react";
import { HireError, type Resume as Kept } from "./client.ts";
import { useHire } from "./context.tsx";
import { useFocusAfter } from "./focus.ts";
import { Button, Refused, Tile } from "./kit.tsx";
import { mineKey } from "./queries.ts";
import { day, plural } from "./words.ts";

const MAX_BYTES = 2 * 1024 * 1024;

/** A file as base64. */
const base64 = (file: File): Promise<string> =>
  new Promise((done, fail) => {
    const reader = new FileReader();
    reader.onload = () => done(String(reader.result).replace(/^[^,]*,/, ""));
    reader.onerror = () => fail(new HireError(0, "unreadable", "This file could not be opened. Try choosing it again."));
    reader.readAsDataURL(file);
  });

/** Give the browser a file to save. */
export function save(file: Blob, name: string): void {
  const url = URL.createObjectURL(file);
  const link = Object.assign(document.createElement("a"), { href: url, download: name });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/**
 * The resume on file, and giving another (S1, B5). The server reads the file and says itself when it cannot: a
 * password, no text in it, not a PDF or Word file. `children`: more to do with the one on file.
 */
export function Resume({ resume, used = 0, error, children }: { /** How many applications it went out with. */ readonly used?: number; readonly resume: Kept | null; /** Why the page cannot go on without one. */ readonly error?: string | null; readonly children?: ReactNode }) {
  const { client } = useHire();
  const queries = useQueryClient();
  const input = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const id = useId();
  // Removed: the button that did it goes too.
  useFocusAfter(resume === null, box, "button");
  const [sending, setSending] = useState("");
  const upload = useMutation({
    mutationFn: async (file: File) => {
      setSending(file.name);
      if (file.size > MAX_BYTES) throw new HireError(413, "resume_too_large", "The file is larger than 2 MB. Save a smaller one and try again.");
      return client.saveResume(file.name.slice(0, 200), await base64(file));
    },
    onSuccess: (profile) => queries.setQueryData([...mineKey, "profile"], profile),
  });
  return (
    <div ref={box} className="hj-form" role="group" aria-label="Resume">
      <div className="hj-file">
        <Tile icon="file-text" tone={4} />
        <div className="hj-grow" role="status">
          {upload.isPending ? (
            <>
              <b>{sending}</b>
              <p className="hj-mut">Reading your file…</p>
            </>
          ) : resume === null ? (
            <>
              <b>No resume yet</b>
              <p className="hj-mut">PDF or Word (.docx), up to 2 MB</p>
            </>
          ) : (
            <>
              <b>{resume.name}</b>
              <p className="hj-mut">
                Added {day(resume.at)}
                {used === 0 ? "" : `. Used in ${plural(used, "application")}`}
              </p>
            </>
          )}
        </div>
        <div className="hj-row hj-wrap">
          {children}
          <Button size="s" icon="upload" busy={upload.isPending} aria-describedby={typeof error === "string" ? id : undefined} onClick={() => input.current?.click()}>
            {resume === null ? "Add your resume" : "Use another file"}
          </Button>
        </div>
        {/* Behind the button, which the keyboard and a screen reader use in its place. */}
        <input
          ref={input}
          type="file"
          hidden
          data-testid="resume-file"
          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={(event) => {
            const file = event.target.files?.[0];
            // The same file, mended and chosen again, is a change too.
            event.target.value = "";
            if (file !== undefined) upload.mutate(file);
          }}
        />
      </div>
      {upload.isError ? <Refused error={upload.error} /> : null}
      {typeof error === "string" && !upload.isError ? (
        <p id={id} className="hj-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
