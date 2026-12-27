import { useCallback, useState, type ReactNode } from "react";
import { withQuery } from "./address.ts";
import { useLearn } from "./context.tsx";
import { FolderHead, FolderTree, FP, Crumb, ModeSwitch, useMode, doneWords, type CrumbPart } from "./folder-parts.tsx";
import { allRows, hasFolders, spotOf, tally, toggled, type FolderGroup, type FolderRow, type Spot } from "./folders.ts";
import { SideFolders } from "./side-folders.tsx";

/** What a lesson is read in: a course, a sheet or a whole track, with its folders and its own page. */
export interface ReadIn {
  readonly name: string;
  readonly lang?: string | undefined;
  readonly line?: string | undefined;
  readonly picture: string;
  /** Its page's address. */
  readonly home: string;
  readonly up?: CrumbPart | undefined;
  readonly groups: readonly FolderGroup[];
}

/**
 * The frame a lesson and a chapter are read in: the course's own head, Read or Practise, and its folders in the side bar
 * with this one open (docs/learn/mock-v7, reader.js). The way back in the side bar goes on to the course's sheet, on the
 * folder this is in.
 */
export function LessonFrame({ of, waiting, at, current, children }: { /** Null: not known, or read in none. */ readonly of: ReadIn | null; /** Not known yet: its room is kept, so the text does not move when it comes. */ readonly waiting: boolean; /** The key of its folder. */ readonly at: string | null; readonly current: Pick<FolderRow, "kind" | "slug">; readonly children: ReactNode }) {
  return (
    <div className="fo-page">
      {of !== null ? <Top of={of} at={at} current={current} /> : waiting ? <div className="fo-wait" aria-hidden="true" /> : null}
      {children}
    </div>
  );
}

/** On to the sheet, on this lesson's folder. */
export function usePractise(of: Pick<ReadIn, "home"> | null, at: string | null): () => void {
  const { go } = useLearn();
  const [, setMode] = useMode();
  const home = of?.home;
  return useCallback(() => {
    if (home === undefined) return;
    setMode("practise");
    go(`${home}${withQuery("", { at })}`);
  }, [setMode, go, home, at]);
}

function Top({ of, at, current }: { readonly of: ReadIn; readonly at: string | null; readonly current: Pick<FolderRow, "kind" | "slug"> }) {
  // Which folder is open: this one's, until the learner opens another.
  const [picked, setPicked] = useState<string | null | undefined>(undefined);
  const open = picked === undefined ? at : picked;
  const { home, groups } = of;
  const practise = usePractise(of, at);
  const rows = allRows(groups);
  return (
    <>
      <FolderHead title={of.name} lang={of.lang} line={of.line === undefined ? null : <span data-content lang={of.lang}>{of.line}</span>} picture={of.picture} rows={rows} heading="p" />
      <div className="fo-tools">
        <ModeSwitch mode="read" onMode={(mode) => (mode === "practise" ? practise() : undefined)} />
        <SideFolders title={of.name} sub={doneWords(tally(rows), false)} back={{ label: FP.toPractise, go: practise }}>
          <FolderTree groups={groups} open={open} current={current} onOpen={(key) => setPicked(toggled(groups, open, key))} rowTo={(row) => (row.kind === "lesson" ? row.to : `${home}${withQuery("", { read: row.slug })}`)} />
        </SideFolders>
        <Crumb parts={crumbOf(of, spotOf(groups, at))} />
      </div>
    </>
  );
}

function crumbOf(of: ReadIn, spot: Spot | null): readonly CrumbPart[] {
  return [
    ...(of.up === undefined ? [] : [of.up]),
    { name: of.name, lang: of.lang, to: of.home },
    ...(spot === null ? [] : [{ name: spot.group.name, lang: spot.group.lang, ...(hasFolders(spot.group) ? { to: `${of.home}${withQuery("", { at: spot.group.key })}` } : {}) }]),
    ...(spot?.folder != null && spot.folder.name !== null ? [{ name: spot.folder.name, lang: spot.group.lang }] : []),
  ];
}
