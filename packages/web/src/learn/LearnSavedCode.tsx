import { useId, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Empty } from "@parikshaa/brand/kit";
import { Dialog } from "@parikshaa/brand/ui";
import type { CodeFolder, IdeLanguage, SavedFile } from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import { useSavedCode, useTools } from "./api-tools.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, learnKey, Loading, Offline, SignedOut, useLearnData, useOnline, useSettings, waitingForNetwork } from "./data.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { Placeholder } from "./placeholder.tsx";
import { screenOn } from "./screen-on.ts";
import { fill } from "./text.ts";
import { FolderIcon, PencilIcon, PlusIcon, TrashIcon } from "./tools-icons.tsx";
import "./learn-tools.css";

/**
 * Saved code (TP7): what the learner kept from the IDE, in folders of their own. `saved-code/<folder>` shows one
 * folder. A file opens in the IDE (`ide/<file>`); a folder that is deleted leaves its files here. Theirs alone: no
 * other learner and no staff page reads it.
 */

export const SC = {
  title: "Saved code",
  sub: "Code you kept from the editor, in the order you like.",
  newFolder: "New folder",
  openIde: "Open the editor",
  emptyTitle: "No saved code yet",
  emptyBody: "Write something in the editor and press Save: it is kept here, on every device you sign in on.",
  folders: "Folders",
  all: "All files",
  file: "1 file",
  files: "{n} files",
  folderEmpty: "This folder is empty",
  folderEmptyBody: "Move a file here, or save the next one into it.",
  name: "Name",
  language: "Language",
  folder: "Folder",
  changed: "Changed",
  actions: "Actions",
  none: "No folder",
  rename: "Rename {name}",
  remove: "Delete {name}",
  move: "Folder of {name}",
  removeAsk: "Delete “{name}”? This cannot be undone.",
  removeFolderAsk: "Delete the folder “{name}”? Its files stay, in no folder.",
  renameTitle: "Rename",
  folderName: "Folder name",
  fileName: "File name",
  save: "Save",
  cancel: "Cancel",
  failed: "That did not work. Try again.",
  stale: "This file changed since this page was read. Here it is as it is now.",
} as const;

const LANGUAGES: Readonly<Record<IdeLanguage, string>> = { cpp: "C++", c: "C", java: "Java", python: "Python", javascript: "JavaScript" };
const when = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });

type Naming = { readonly what: "new" } | { readonly what: "folder"; readonly folder: CodeFolder } | { readonly what: "file"; readonly file: SavedFile };

export function SavedCode({ sub }: LanePageProps) {
  const { signedIn } = useLearnData();
  const list = useSavedCode();
  const online = useOnline();
  const settings = useSettings();
  const [naming, setNaming] = useState<Naming | null>(null);
  // Forced on for a look (`?learn_full=1`) while the site has it off.
  if (list.error instanceof ApiError && list.error.code === "off") return <Placeholder id="saved-code" />;
  const ide = screenOn(settings, "ide") ? (
    <ScreenLink to="ide" className="ln-btn ln-btn-pri">
      {SC.openIde}
    </ScreenLink>
  ) : undefined;
  const ready = signedIn && list.data !== undefined;
  return (
    <div className="ln-stack lg-page">
      <header className="lg-head lg-head-row">
        <div className="ln-grow">
          <h1 className="ln-page-h1">{SC.title}</h1>
          <p className="lg-lead">{SC.sub}</p>
        </div>
        {ready ? (
          <button type="button" className="ln-btn" disabled={!online} onClick={() => setNaming({ what: "new" })}>
            <PlusIcon aria-hidden="true" />
            {SC.newFolder}
          </button>
        ) : null}
      </header>
      {!signedIn ? (
        <SignedOut />
      ) : waitingForNetwork(list) ? (
        <Offline waiting />
      ) : list.isError ? (
        <Failed error={list.error} onRetry={() => void list.refetch()} retrying={list.isFetching} />
      ) : list.data === undefined ? (
        <Loading shape="list" />
      ) : (
        <>
          {online ? null : <Offline />}
          {list.data.files.length === 0 && list.data.folders.length === 0 ? (
            <Empty icon={<FolderArt />} title={SC.emptyTitle} body={SC.emptyBody} headingLevel={2} className="lg-empty" {...(ide === undefined ? {} : { action: ide })} />
          ) : (
            <Shelf folders={list.data.folders} files={list.data.files} at={sub} onName={setNaming} />
          )}
        </>
      )}
      {naming === null ? null : <NameDialog naming={naming} onClose={() => setNaming(null)} />}
    </div>
  );
}

/** Every change of a page's own, then the list again. */
function useChange<T>(change: (input: T) => Promise<unknown>, done?: () => void) {
  const { site, notify } = useLearn();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: change,
    onSuccess: () => done?.(),
    onError: (error) => notify({ tone: "error", text: error instanceof ApiError && error.code === "stale" ? SC.stale : SC.failed }),
    onSettled: () => queryClient.invalidateQueries({ queryKey: learnKey(site, "saved-code") }),
  });
}

function Shelf({ folders, files, at, onName }: { readonly folders: readonly CodeFolder[]; readonly files: readonly SavedFile[]; readonly at: string | null; readonly onName: (naming: Naming) => void }) {
  const { go } = useLearn();
  const tools = useTools();
  const online = useOnline();
  const id = useId();
  const here = folders.find((f) => f.id === at);
  const shown = here === undefined ? files : files.filter((f) => f.folderId === here.id);
  const move = useChange(({ file, folderId }: { file: SavedFile; folderId: string | null }) => tools.changeFile(file.id, file.version, { folderId }));
  const remove = useChange((file: SavedFile) => tools.removeFile(file.id));
  const removeFolder = useChange((folder: CodeFolder) => tools.removeFolder(folder.id), () => go("saved-code", true));
  const busy = !online || move.isPending || remove.isPending || removeFolder.isPending;
  const count = (n: number) => (n === 1 ? SC.file : fill(SC.files, { n }));
  return (
    <>
      {folders.length === 0 ? null : (
        <nav aria-label={SC.folders}>
          <ul className="lg-folders">
            <li>
              <ScreenLink to="saved-code" className="ln-card lg-folder" current={here === undefined}>
                <FolderIcon aria-hidden="true" />
                <b>{SC.all}</b>
                <span className="ln-faint lg-small">{count(files.length)}</span>
              </ScreenLink>
            </li>
            {folders.map((f) => (
              <li key={f.id}>
                <ScreenLink to={`saved-code/${f.id}`} className="ln-card lg-folder" current={here?.id === f.id}>
                  <FolderIcon aria-hidden="true" />
                  <b>{f.name}</b>
                  <span className="ln-faint lg-small">{count(f.files)}</span>
                </ScreenLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <section aria-labelledby={`${id}-h`} className="ln-card lg-files">
        <div className="lg-files-h">
          <h2 className="ln-h3 ln-grow" id={`${id}-h`}>
            {here?.name ?? SC.all}
          </h2>
          {here === undefined ? null : (
            <>
              <button type="button" className="ln-icon-btn" aria-label={fill(SC.rename, { name: here.name })} title={fill(SC.rename, { name: here.name })} disabled={busy} onClick={() => onName({ what: "folder", folder: here })}>
                <PencilIcon aria-hidden="true" />
              </button>
              <button
                type="button"
                className="ln-icon-btn"
                aria-label={fill(SC.remove, { name: here.name })}
                title={fill(SC.remove, { name: here.name })}
                disabled={busy}
                onClick={() => {
                  if (window.confirm(fill(SC.removeFolderAsk, { name: here.name }))) removeFolder.mutate(here);
                }}
              >
                <TrashIcon aria-hidden="true" />
              </button>
            </>
          )}
        </div>
        {shown.length === 0 ? (
          <Empty title={SC.folderEmpty} body={SC.folderEmptyBody} headingLevel={3} />
        ) : (
          <table className="lg-table">
            <thead>
              <tr>
                <th scope="col">{SC.name}</th>
                <th scope="col">{SC.language}</th>
                <th scope="col">{SC.folder}</th>
                <th scope="col">{SC.changed}</th>
                <th scope="col">
                  <span className="ln-sr">{SC.actions}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {shown.map((f) => (
                <tr key={f.id}>
                  <th scope="row">
                    <ScreenLink to={`ide/${f.id}`} className="lg-file" data-content>
                      {f.title}
                    </ScreenLink>
                  </th>
                  <td data-label={SC.language}>{LANGUAGES[f.language]}</td>
                  <td data-label={SC.folder}>
                    <select className="lg-select" aria-label={fill(SC.move, { name: f.title })} value={f.folderId ?? ""} disabled={busy} onChange={(event) => move.mutate({ file: f, folderId: event.target.value === "" ? null : event.target.value })}>
                      <option value="">{SC.none}</option>
                      {folders.map((x) => (
                        <option key={x.id} value={x.id}>
                          {x.name}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td data-label={SC.changed} className="ln-dated">
                    {when.format(new Date(f.updatedAt))}
                  </td>
                  <td className="lg-go">
                    <span className="lg-dots">
                      <button type="button" className="ln-icon-btn" aria-label={fill(SC.rename, { name: f.title })} title={fill(SC.rename, { name: f.title })} disabled={busy} onClick={() => onName({ what: "file", file: f })}>
                        <PencilIcon aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        className="ln-icon-btn"
                        aria-label={fill(SC.remove, { name: f.title })}
                        title={fill(SC.remove, { name: f.title })}
                        disabled={busy}
                        onClick={() => {
                          if (window.confirm(fill(SC.removeAsk, { name: f.title }))) remove.mutate(f);
                        }}
                      >
                        <TrashIcon aria-hidden="true" />
                      </button>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}

function NameDialog({ naming, onClose }: { readonly naming: Naming; readonly onClose: () => void }) {
  const { site } = useLearn();
  const tools = useTools();
  const queryClient = useQueryClient();
  const [name, setName] = useState(naming.what === "folder" ? naming.folder.name : naming.what === "file" ? naming.file.title : "");
  const save = useMutation({
    mutationFn: async (to: string) => {
      if (naming.what === "new") await tools.addFolder(to);
      else if (naming.what === "folder") await tools.renameFolder(naming.folder.id, to);
      else await tools.changeFile(naming.file.id, naming.file.version, { title: to });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: learnKey(site, "saved-code") });
      onClose();
    },
  });
  const title = naming.what === "new" ? SC.newFolder : SC.renameTitle;
  const said = save.error instanceof ApiError && (save.error.code === "taken" || save.error.code === "limit_reached") && typeof save.error.detail["message"] === "string" ? save.error.detail["message"] : save.error instanceof ApiError && save.error.code === "stale" ? SC.stale : SC.failed;
  return (
    <Dialog label={title} onClose={onClose} className="lg-dialog">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (name.trim() !== "" && !save.isPending) save.mutate(name.trim());
        }}
      >
        <h2 className="ln-h3">{title}</h2>
        <label className="ln-field">
          <span>{naming.what === "file" ? SC.fileName : SC.folderName}</span>
          <input className="ln-input" value={name} maxLength={naming.what === "file" ? 80 : 60} required onChange={(event) => setName(event.target.value)} />
        </label>
        {save.isError ? (
          <p className="ln-notice ln-notice-error" role="alert">
            {said}
          </p>
        ) : null}
        <div className="lg-dialog-acts">
          <button type="button" className="ln-btn" onClick={onClose}>
            {SC.cancel}
          </button>
          <button type="submit" className="ln-btn ln-btn-pri" disabled={name.trim() === "" || save.isPending}>
            {SC.save}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

/** A folder with a sheet of code looking out, in the page's own colours. */
function FolderArt() {
  return (
    <svg className="lg-art lg-art-folder" viewBox="0 0 160 120" focusable="false">
      <path className="lg-art-b" d="M18 30a8 8 0 0 1 8-8h32l12 14h64a8 8 0 0 1 8 8v52a8 8 0 0 1-8 8H26a8 8 0 0 1-8-8z" />
      <rect className="lg-art-a" x="44" y="14" width="72" height="66" rx="6" />
      <path className="lg-art-t" d="m62 34-8 8 8 8M98 34l8 8-8 8" />
      <path className="lg-art-l" d="m84 30-8 26" />
      <path className="lg-art-b" d="M14 58h132l-10 42a6 6 0 0 1-6 4H30a6 6 0 0 1-6-4z" />
    </svg>
  );
}
