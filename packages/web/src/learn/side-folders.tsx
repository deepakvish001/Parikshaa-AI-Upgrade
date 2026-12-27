import { createContext, useContext, useEffect, useId, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Dialog } from "@parikshaa/brand/ui";
import { ArrowLeft, FolderTree, X } from "lucide-react";
import { useLearn } from "./context.tsx";
import { T } from "./text.ts";
import "./side-folders.css";

/**
 * A page's folders in the place of the side bar's menu (docs/learn/mock-v7, `App.side`): a course's chapters, an aptitude
 * section's topics, a subject's. The page draws `<SideFolders>`; the shell shows it with a way back to the menu, and on a
 * phone it is a button on the page that opens the same folders in a sheet.
 */
export interface FoldersHead {
  readonly title: string;
  /** How much of it is done: "9 of 132 right". */
  readonly sub: string;
  /** What the way back does in place of showing the menu (a course goes on to its sheet). */
  readonly back?: { readonly label: string; readonly go: () => void };
  /** The page shows no folders now: the menu stands, and this is the way to them ("Read with folders"). */
  readonly shut?: boolean;
}

export interface FoldersSlot {
  /** Where the folders are drawn; null while the bar is small, shows its menu, or is not there. */
  readonly host: HTMLElement | null;
  readonly setHead: (head: FoldersHead | null) => void;
  /** There is no side bar to draw them in (a phone, Focus, a bar made small): they open from a button on the page. */
  readonly phone: boolean;
}

export const FoldersContext = createContext<FoldersSlot | null>(null);

/** The folders of the page on show; one at a time. `children` is the tree: links and buttons (none while `shut`). */
export function SideFolders({ title, sub, back, shut = false, children }: FoldersHead & { readonly children?: ReactNode }) {
  const { t } = useLearn();
  const slot = useContext(FoldersContext);
  const id = useId();
  const [open, setOpen] = useState(false);
  const setHead = slot?.setHead;
  const label = back?.label;
  const goBack = back?.go;
  useEffect(() => {
    setHead?.({ title, sub, shut, ...(label === undefined || goBack === undefined ? {} : { back: { label, go: goBack } }) });
  }, [setHead, title, sub, shut, label, goBack]);
  useEffect(() => () => setHead?.(null), [setHead]);
  if (slot === null || shut) return null;
  if (!slot.phone) return slot.host === null ? null : createPortal(children, slot.host);
  return (
    <>
      <button type="button" className="ln-btn sf-open" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <FolderTree aria-hidden="true" />
        <span className="ln-grow">{title}</span>
        <small>{sub}</small>
      </button>
      {open ? (
        <Dialog label={title} onClose={() => setOpen(false)} variant="side" className="sf-sheet">
          <div className="ln-sheet-head">
            <span className="ln-grow">
              <b id={id}>{title}</b> <small className="ln-faint">{sub}</small>
            </span>
            <button type="button" className="ln-icon-btn" onClick={() => setOpen(false)} aria-label={t(T.close)} title={t(T.close)}>
              <X aria-hidden="true" />
            </button>
          </div>
          {/* A link followed inside closes the sheet. */}
          <div className="sf-tree" onClick={(event) => (event.target instanceof Element && event.target.closest("a") !== null ? setOpen(false) : undefined)}>
            {children}
          </div>
        </Dialog>
      ) : null}
    </>
  );
}

/** The side bar's own part: what the folders are of, the way back, and where the page draws them. */
export function FoldersPane({ head, toMenu, setHost }: { readonly head: FoldersHead; readonly toMenu: () => void; readonly setHost: (host: HTMLElement | null) => void }) {
  const back = head.back ?? { label: "Back to the menu", go: toMenu };
  return (
    <nav className="sf-pane" aria-label="Folders">
      <div className="sf-head">
        <button type="button" className="ln-icon-btn" onClick={back.go} aria-label={back.label} title={back.label}>
          <ArrowLeft aria-hidden="true" />
        </button>
        <span className="ln-grow">
          <b>{head.title}</b>
          <small>{head.sub}</small>
        </span>
      </div>
      <div className="sf-tree" ref={setHost} />
    </nav>
  );
}
