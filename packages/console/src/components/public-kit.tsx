import { useEffect, useId, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import type { BlogDraft, PublicPage, PublicPageId, PublicText } from "@parikshaa/core/browser";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import { LearnPublicApi } from "../learn-public-api.ts";
import "./learn-public.css";

/** What the page editor and the post editor share: words, the server's findings, the preview and the guard on leaving. */

export const NONE: PublicText = { en: "" };

/** One field of a page's or a post's words, with how much of it is used. */
export function Words({ label, value, max, rows = 1, onChange }: { readonly label: string; readonly value: PublicText; readonly max: number; readonly rows?: number; readonly onChange: (next: PublicText) => void }) {
  const count = useId();
  const props = { "aria-label": label, value: value.en, maxLength: max, "aria-describedby": count, onChange: (e: { target: { value: string } }) => onChange({ en: e.target.value }) };
  return (
    <label>
      {label}
      {rows > 1 ? <textarea rows={rows} {...props} /> : <input type="text" {...props} />}
      <small id={count}>
        {value.en.length} / {max}
      </small>
    </label>
  );
}

/** What the server refused, one line each: it names the place ("hero.title: write something here"). */
export function Refusal({ error, fallback }: { readonly error: unknown; readonly fallback: string }) {
  if (error === null || error === undefined) return null;
  const stale = error instanceof ConsoleError && error.code === "stale";
  const lines = stale ? ["Someone else saved this since you opened it. Copy what you need, go back and open it again."] : error instanceof ConsoleError && error.detail !== undefined ? error.detail.split("; ") : [fallback];
  return (
    <ul className="error" role="alert">
      {lines.map((l) => (
        <li key={l}>{l}</li>
      ))}
    </ul>
  );
}

/** The words on screen as a visitor would see them, saved or not: the server's own page in a frame that runs nothing. */
export function Preview({ client, kind, draft }: { readonly client: ConsoleClient; readonly kind: PublicPageId | "post"; readonly draft: PublicPage | BlogDraft }) {
  const [phone, setPhone] = useState(false);
  const read = useMutation({ mutationFn: () => new LearnPublicApi(client).preview(kind, draft) });
  return (
    <section className="card" aria-label="Preview">
      <div className="bar">
        <strong>Preview</strong>
        <span className="grow" />
        <button type="button" className="secondary" disabled={read.isPending} onClick={() => read.mutate()}>
          {read.data !== undefined ? "Refresh the preview" : "Show the preview"}
        </button>
        <label className="check">
          <input type="checkbox" checked={phone} onChange={(e) => setPhone(e.target.checked)} /> Phone width
        </label>
      </div>
      <Refusal error={read.error} fallback="The preview could not be drawn." />
      {read.data === undefined || read.data.note === null ? null : (
        <p className="notice" role="status">
          {read.data.note}
        </p>
      )}
      {read.data === undefined ? <p className="notice">See the words as they are now, saved or not.</p> : <iframe title="Preview of the page" className={`lh-frame${phone ? " lh-phone" : ""}`} sandbox="" srcDoc={read.data.html} />}
    </section>
  );
}

/** Ask before a reload or a closed tab loses unsaved words. */
export function useUnsaved(dirty: boolean): void {
  useEffect(() => {
    if (!dirty) return;
    const ask = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", ask);
    return () => window.removeEventListener("beforeunload", ask);
  }, [dirty]);
}
export const mayLeave = (dirty: boolean): boolean => !dirty || window.confirm("Leave without saving? What you changed here is lost.");
