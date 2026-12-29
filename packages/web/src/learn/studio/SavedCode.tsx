import { useState, type FormEvent } from "react";
import type { WebFiles } from "@parikshaa/core/web";
import { useLearn } from "../context.tsx";
import { fill } from "../text.ts";
import { Trash } from "./glyphs.tsx";
import { NAME_MOST, SAVED_MOST, type SavedCode as Version, type useSavedCode } from "./saved.ts";
import { SW } from "./words.ts";

const when = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

/** The tab "Saved code": versions of the project by name, on this device (saved.ts). */
export function SavedCode({ saved, files, onOpen }: { readonly saved: ReturnType<typeof useSavedCode>; readonly files: WebFiles; readonly onOpen: (files: WebFiles) => void }) {
  const { t, notify } = useLearn();
  const [name, setName] = useState("");
  const keep = (event: FormEvent) => {
    event.preventDefault();
    if (name.trim() === "") return;
    const done = saved.keep(name.trim(), files);
    if (done === "kept") setName("");
    notify(done === "kept" ? { tone: "ok", text: t(SW.kept) } : { tone: "error", text: fill(t(done === "full" ? SW.keptFull : SW.keptRefused), { n: SAVED_MOST }) });
  };
  const nameOf = (v: Version) => (v.name === "" ? t(SW.autoKept) : v.name);
  return (
    <div className="sto-page">
      <form className="sto-keep" onSubmit={keep}>
        <input className="ln-input" aria-label={t(SW.versionName)} placeholder={t(SW.versionHint)} value={name} maxLength={NAME_MOST} autoComplete="off" onChange={(event) => setName(event.target.value)} />
        <button type="submit" className="ln-btn ln-btn-sm ln-btn-pri" disabled={name.trim() === ""}>
          {t(SW.keep)}
        </button>
      </form>
      <p className="ln-faint lw-small">{fill(t(SW.savedNote), { n: SAVED_MOST })}</p>
      {saved.list.length === 0 ? (
        <p className="ln-faint">{t(SW.savedNone)}</p>
      ) : (
        <ul className="sto-versions">
          {saved.list.map((v) => (
            <li key={v.id}>
              <span className="sto-version">
                <b data-content>{nameOf(v)}</b>
                <span className="ln-faint lw-small">
                  <time dateTime={new Date(v.at).toISOString()}>{when.format(v.at)}</time> · {fill(t(SW.filesN), { n: Object.keys(v.files).length })}
                </span>
              </span>
              <button type="button" className="ln-btn ln-btn-sm" aria-label={fill(t(SW.openVersionOf), { name: nameOf(v) })} onClick={() => onOpen(v.files)}>
                {t(SW.openVersion)}
              </button>
              <button
                type="button"
                className="ln-icon-btn ln-sm"
                aria-label={fill(t(SW.dropVersion), { name: nameOf(v) })}
                title={fill(t(SW.dropVersion), { name: nameOf(v) })}
                onClick={() => {
                  if (window.confirm(t(SW.dropConfirm))) saved.drop(v.id);
                }}
              >
                <Trash />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
