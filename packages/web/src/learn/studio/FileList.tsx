import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { isProjectPath, SERVER_FILES, WEB_LIMITS, webFileKind, type WebFiles, type WebRuns, type WebSetup } from "@parikshaa/core/web";
import { useLearn } from "../context.tsx";
import { Lock } from "../icons.tsx";
import type { Tri } from "../screens.ts";
import { fill } from "../text.ts";
import { Page, Pencil, Plus, Trash } from "./glyphs.tsx";
import { SW } from "./words.ts";

/** How many files a project that runs so may have. */
export const filesMost = (runs?: WebRuns): number => (runs === undefined ? WEB_LIMITS.files : SERVER_FILES);

/** Why `name` cannot be a file here; null when it can. `was`: the file being renamed. */
export function nameProblem(name: string, files: WebFiles, was?: string, runs?: WebRuns): Tri | null {
  if (!isProjectPath(name, runs)) return runs === undefined ? SW.badName : runs === "next" ? SW.badNameNext : SW.badNameRuns;
  if (name !== was && Object.hasOwn(files, name)) return SW.taken;
  return was === undefined && Object.keys(files).length >= filesMost(runs) ? SW.tooMany : null;
}

/** What may be renamed or deleted: never the page that opens, nor a file of the problem's own that is read only. */
export const mayChange = (setup: WebSetup, path: string): boolean => setup.allowNew && path !== setup.entry && setup.files.find((f) => f.path === path)?.readOnly !== true;

const MARK = { html: "<>", css: "#", js: "JS", jsx: "JSX", ts: "TS", tsx: "TSX", json: "{}", svg: "◇", txt: "¶" } as const;
export function KindMark({ path }: { readonly path: string }) {
  const kind = webFileKind(path);
  return (
    <span className={`sto-kind sto-kind-${kind}`} aria-hidden="true">
      {path.endsWith(".py") ? "PY" : MARK[kind]}
    </span>
  );
}

/** The folder a file is in, with its slash; "" for none. */
const folderOf = (path: string): string => path.slice(0, path.lastIndexOf("/") + 1);
/** The files in their own order, but each folder's together, and a new folder beside the others under the same top one. */
export function inFolders(paths: readonly string[]): readonly string[] {
  const top = (folder: string): string => folder.slice(0, folder.indexOf("/") + 1);
  const folders: string[] = [];
  for (const folder of paths.map(folderOf)) {
    if (folders.includes(folder)) continue;
    const beside = folder === "" ? -1 : folders.map(top).lastIndexOf(top(folder));
    folders.splice(beside === -1 ? folders.length : beside + 1, 0, folder);
  }
  return folders.flatMap((folder) => paths.filter((p) => folderOf(p) === folder));
}

export function FileList({
  setup,
  files,
  active,
  onOpen,
  onAdd,
  onRename,
  onDelete,
}: {
  readonly setup: WebSetup;
  readonly files: WebFiles;
  readonly active: string | null;
  readonly onOpen: (path: string) => void;
  readonly onAdd: (path: string) => void;
  readonly onRename: (from: string, to: string) => void;
  readonly onDelete: (path: string) => void;
}) {
  const { t } = useLearn();
  /** The file being renamed; "" for a new one; null for neither. */
  const [naming, setNaming] = useState<string | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const done = (path: string | null) => {
    setNaming(null);
    if (path !== null) setTimeout(() => [...(list.current?.querySelectorAll<HTMLButtonElement>(".sto-file-open") ?? [])].find((b) => b.dataset["path"] === path)?.focus(), 0);
  };
  return (
    <nav className="sto-files" aria-label={t(SW.files)}>
      <div className="sto-files-h">
        <span>{t(SW.files)}</span>
        {setup.allowNew ? (
          <button type="button" className="ln-icon-btn ln-sm" aria-label={t(SW.newFile)} title={t(SW.newFile)} onClick={() => setNaming("")}>
            <Plus />
          </button>
        ) : null}
      </div>
      <ul ref={list} data-content>
        {/* First, beside its button: at the end of a long list its words and buttons would be out of sight. */}
        {naming === "" ? (
          <li>
            <NameForm
              start=""
              files={files}
              runs={setup.runs}
              onDone={(name) => {
                if (name !== null) onAdd(name);
                done(name);
              }}
            />
          </li>
        ) : null}
        {inFolders(Object.keys(files)).flatMap((path, at, all) => {
          const folder = folderOf(path);
          // Said to a screen reader in each file's own name.
          const heads = folder !== "" && (at === 0 || folderOf(all[at - 1]!) !== folder) ? [<li key={`${folder}${at}`} className="sto-folder" aria-hidden="true">{folder}</li>] : [];
          const own = setup.files.find((f) => f.path === path);
          if (naming === path) {
            return [
              ...heads,
              <li key={path}>
                <NameForm
                  start={path}
                  files={files}
                  runs={setup.runs}
                  onDone={(name) => {
                    if (name !== null && name !== path) onRename(path, name);
                    done(name ?? path);
                  }}
                />
              </li>,
            ];
          }
          return [
            ...heads,
            <li key={path} className={`sto-file${path === active ? " sto-on" : ""}${folder === "" ? "" : " sto-in"}`}>
              <button type="button" className="sto-file-open" data-path={path} aria-current={path === active ? "true" : undefined} onClick={() => onOpen(path)} title={path}>
                <KindMark path={path} />
                <span className="sto-file-n">
                  {folder === "" ? null : <span className="ln-sr">{folder}</span>}
                  {path.slice(folder.length)}
                </span>
                {path === setup.entry ? (
                  <span className="sto-file-tag" title={t(setup.runs === undefined ? SW.entry : SW.entryRuns)}>
                    <Page />
                    <span className="ln-sr">{t(setup.runs === undefined ? SW.entry : SW.entryRuns)}</span>
                  </span>
                ) : null}
                {own?.readOnly === true ? (
                  <span className="sto-file-tag" title={t(SW.readOnly)}>
                    <Lock />
                    <span className="ln-sr">{t(SW.readOnly)}</span>
                  </span>
                ) : null}
              </button>
              {mayChange(setup, path) ? (
                <span className="sto-file-acts">
                  <button type="button" aria-label={fill(t(SW.renameFile), { file: path })} title={t(SW.rename)} onClick={() => setNaming(path)}>
                    <Pencil />
                  </button>
                  <button
                    type="button"
                    aria-label={fill(t(SW.deleteFile), { file: path })}
                    title={fill(t(SW.deleteFile), { file: path })}
                    onClick={() => {
                      if (window.confirm(fill(t(SW.deleteConfirm), { file: path }))) {
                        onDelete(path);
                        done(setup.entry);
                      }
                    }}
                  >
                    <Trash />
                  </button>
                </span>
              ) : null}
            </li>,
          ];
        })}
      </ul>
    </nav>
  );
}

function NameForm({ start, files, runs, onDone }: { readonly start: string; readonly files: WebFiles; readonly runs: WebRuns | undefined; readonly onDone: (name: string | null) => void }) {
  const { t } = useLearn();
  const id = useId();
  const [name, setName] = useState(start);
  const [wrong, setWrong] = useState<Tri | null>(null);
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => {
    field.current?.focus();
    // The name without its ending, as an editor does it.
    if (start !== "") field.current?.setSelectionRange(start.lastIndexOf("/") + 1, start.lastIndexOf("."));
  }, [start]);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    // As an import or an address has it: `./lib/a.js`, `/lib/a.js`.
    const to = name.trim().replace(/^\.?\//, "");
    const why = nameProblem(to, files, start === "" ? undefined : start, runs);
    setWrong(why);
    if (why === null) onDone(to);
    else field.current?.focus();
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    onDone(null);
  };
  return (
    <form className="sto-name" onSubmit={submit} onKeyDown={onKey}>
      <input
        ref={field}
        className="ln-input"
        aria-label={start === "" ? t(SW.fileName) : fill(t(SW.renameFile), { file: start })}
        placeholder={runs === undefined ? "about.html" : runs === "next" ? "app/about/page.tsx" : "routes/orders.js"}
        value={name}
        maxLength={120}
        spellCheck={false}
        autoCapitalize="none"
        autoComplete="off"
        aria-invalid={wrong !== null}
        aria-describedby={wrong !== null ? `${id}-why` : runs === undefined ? undefined : `${id}-how`}
        onChange={(event) => {
          setName(event.target.value);
          setWrong(null);
        }}
      />
      {wrong === null ? (
        runs === undefined ? null : (
          <p id={`${id}-how`} className="ln-faint">
            {t(SW.folderNote)}
          </p>
        )
      ) : (
        <p id={`${id}-why`} role="alert">
          {fill(t(wrong), { n: filesMost(runs) })}
        </p>
      )}
      <span className="sto-name-acts">
        <button type="submit" className="ln-btn ln-btn-sm ln-btn-pri">
          {t(start === "" ? SW.add : SW.rename)}
        </button>
        <button type="button" className="ln-btn ln-btn-sm ln-btn-ghost" onClick={() => onDone(null)}>
          {t(SW.cancel)}
        </button>
      </span>
    </form>
  );
}
