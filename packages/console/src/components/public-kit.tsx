import { useEffect, useId, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import type { BlogDraft, PublicPage, PublicPageId, PublicText } from "@parikshaa/core/browser";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import { LearnPublicApi } from "../learn-public-api.ts";
import "./learn-public.css";

/** What the page editor and the post editor share: words in two languages, the server's findings, the preview and the guard on leaving. */

export const NONE: PublicText = { en: "", hg: "" };

/** Words in English and Hinglish, side by side; Hinglish may wait, and then the English shows. */
export function Pair({ label, value, max, rows = 1, onChange }: { readonly label: string; readonly value: PublicText; readonly max: number; readonly rows?: number; readonly onChange: (next: PublicText) => void }) {
  const count = useId();
  const field = (lang: "en" | "hg", name: string) => {
    const props = { "aria-label": `${label}, ${name}`, value: value[lang], maxLength: max, "aria-describedby": `${count}-${lang}`, onChange: (e: { target: { value: string } }) => onChange({ ...value, [lang]: e.target.value }) };
    return (
      <label>
        {label}, {name}
        {rows > 1 ? <textarea rows={rows} {...props} /> : <input type="text" {...props} />}
        <small id={`${count}-${lang}`}>
          {value[lang].length} / {max}
        </small>
      </label>
    );
  };
  return (
    <div className="lh-pair">
      {field("en", "English")}
      {field("hg", "Hinglish")}
    </div>
  );
}

/** What the server refused, one line each: it names the place ("hero.title.en: English is required"). */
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
  const [lang, setLang] = useState<"en" | "hg">("en");
  const [phone, setPhone] = useState(false);
  const read = useMutation({ mutationFn: (as: "en" | "hg") => new LearnPublicApi(client).preview(kind, draft, as) });
  const show = (as: "en" | "hg") => {
    setLang(as);
    read.mutate(as);
  };
  return (
    <section className="card" aria-label="Preview">
      <div className="bar">
        <strong>Preview</strong>
        <span className="grow" />
        <button type="button" className="secondary" disabled={read.isPending} onClick={() => show("en")}>
          {read.data !== undefined && lang === "en" ? "Refresh English" : "English"}
        </button>
        <button type="button" className="secondary" disabled={read.isPending} onClick={() => show("hg")}>
          {read.data !== undefined && lang === "hg" ? "Refresh Hinglish" : "Hinglish"}
        </button>
        <label className="check">
          <input type="checkbox" checked={phone} onChange={(e) => setPhone(e.target.checked)} /> Phone width
        </label>
      </div>
      <Refusal error={read.error} fallback="The preview could not be drawn." />
      {read.data === undefined ? <p className="notice">See the words as they are now, saved or not.</p> : <iframe title={`Preview, ${lang === "en" ? "English" : "Hinglish"}`} className={`lh-frame${phone ? " lh-phone" : ""}`} sandbox="" srcDoc={read.data} />}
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
