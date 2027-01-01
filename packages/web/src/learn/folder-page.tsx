import { useCallback, useId, type ReactNode } from "react";
import { ArrowRight, BookOpen } from "lucide-react";
import { useAddress, withQuery } from "./address.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Crumb, doneWords, FolderTree, FP, ModeSwitch, type CrumbPart } from "./folder-parts.tsx";
import { cardsOf, FolderCards, FolderSoon, GroupHeading, LessonAsk, NextFolder, ProblemRead, sizeWords, type FolderCard } from "./folder-read.tsx";
import { FolderSheet, type FolderSheetProps } from "./folder-sheet.tsx";
import { allRows, folderTone, hasFolders, spotOf, spotOfRow, tally, toggled, type Folder, type FolderRow, type LearnMode, type Spot } from "./folders.ts";
import { SideFolders } from "./side-folders.tsx";

/**
 * A page of folders, under its own head (docs/learn/mock-v7, sheet.js and reader.js): read, with the folders in the side
 * bar and what is read beside them, or practised, as a sheet. A course, a study plan, an aptitude section and a core
 * subject are all this page.
 */
export interface FolderPageProps extends Omit<FolderSheetProps, "lead" | "folderTo"> {
  /** What the folders are of, in the side bar and first in the crumb. */
  readonly name: string;
  readonly lang?: string | undefined;
  /** The screen this is under, first in the crumb. */
  readonly up?: CrumbPart;
  /** The page's own address, without what this keeps in it (`?at=`, `?read=`). */
  readonly here: string;
  readonly mode: LearnMode;
  readonly onMode: (mode: LearnMode) => void;
  /** The cards are small, with an icon, and stand under their group's name (topics of questions). */
  readonly icon?: (card: FolderCard) => ReactNode;
  /** How a folder's rows are read, where that is not a problem at a time. */
  readonly reader?: (spot: Spot, folder: Folder, foot: { readonly next: ReactNode; readonly practise: () => void }) => ReactNode;
  /** Beside Read or Practise while reading. */
  readonly readTools?: ReactNode;
  /** A folder's button in the sheet, in place of "Read". */
  readonly folderTo?: (key: string, name: string) => ReactNode;
}

export function FolderPage({ name, lang, up, here, groups, asks = false, mode, onMode, icon, reader, readTools, folderTo, ...sheet }: FolderPageProps) {
  const [query, setQuery] = useAddress();
  const { go } = useLearn();
  const reading = query.get("read");
  const row = reading === null ? undefined : allRows(groups).find((r) => r.slug === reading && r.kind !== "lesson");
  const byRow = row === undefined ? null : spotOfRow(groups, (r) => r === row);
  const spot = byRow ?? spotOf(groups, query.get("at"));
  const openKey = spot === null ? null : spot.folder !== null && hasFolders(spot.group) ? spot.folder.key : spot.group.key;

  const switchTo = useCallback(
    (next: LearnMode) => {
      onMode(next);
      // The folder that is open stays open; one whose lesson is a page of its own is read there.
      const lesson = next === "read" ? spot?.folder?.to : undefined;
      if (lesson !== undefined) go(lesson);
      else setQuery({ read: null, at: openKey, q: null, show: null, level: null, saved: null });
    },
    [onMode, go, setQuery, spot?.folder?.to, openKey],
  );
  const toOther = useCallback(() => switchTo(mode === "read" ? "practise" : "read"), [switchTo, mode]);
  const at = (key: string) => `${here}${withQuery("", { at: key })}`;
  const rowTo = (r: FolderRow) => (r.kind === "lesson" ? r.to : `${here}${withQuery("", { read: r.slug })}`);
  const open = (key: string) => {
    const target = spotOf(groups, key);
    if (target?.folder?.to !== undefined && key !== openKey) return go(target.folder.to);
    setQuery({ read: null, at: toggled(groups, openKey, key) }, true);
    if (window.scrollY > 200) window.scrollTo(0, 0);
  };
  const all = tally(allRows(groups));
  const folders = (
    <SideFolders title={name} sub={doneWords(all, asks)} shut={mode === "practise"} back={{ label: mode === "read" ? FP.toPractise : FP.toRead, go: toOther }}>
      <FolderTree groups={groups} open={openKey} current={row ?? null} onOpen={open} rowTo={rowTo} />
    </SideFolders>
  );
  const seg = <ModeSwitch mode={mode} onMode={switchTo} />;
  if (mode === "practise") {
    return (
      <>
        {folders}
        <FolderSheet groups={groups} asks={asks} lead={seg} folderTo={folderTo ?? ((key, folderName) => <ReadFolder to={() => spotOf(groups, key)?.folder?.to} at={at(key)} name={folderName} onMode={onMode} />)} {...sheet} />
      </>
    );
  }
  const crumb: readonly CrumbPart[] = [
    ...(up === undefined ? [] : [up]),
    { name, lang, ...(spot === null ? {} : { go: () => setQuery({ at: null, read: null }, true) }) },
    ...(spot === null ? [] : [{ name: spot.group.name, lang: spot.group.lang, ...(spot.folder !== null && hasFolders(spot.group) ? { go: () => setQuery({ at: spot.group.key, read: null }, true) } : {}) }]),
    ...(spot?.folder != null && spot.folder.name !== null ? [{ name: spot.folder.name, lang: spot.group.lang }] : []),
  ];
  return (
    <>
      <div className="fo-tools">
        {seg}
        {folders}
        <Crumb parts={crumb} />
        {readTools}
      </div>
      <View groups={groups} spot={spot} row={row} icon={icon} reader={reader} onOpen={open} at={at} rowTo={rowTo} practise={() => switchTo("practise")} />
    </>
  );
}

/** "Read" at a folder's end in the sheet: its lesson, else the folder with its statements. */
function ReadFolder({ to, at, name, onMode }: { readonly to: () => string | undefined; readonly at: string; readonly name: string; readonly onMode: (mode: LearnMode) => void }) {
  return (
    <ScreenLink to={to() ?? at} className="ln-btn ln-btn-sm" label={`${FP.read}: ${name}`} onFollow={() => onMode("read")}>
      <BookOpen aria-hidden="true" />
      {FP.read}
    </ScreenLink>
  );
}

function View({
  groups,
  spot,
  row,
  icon,
  reader,
  onOpen,
  at,
  rowTo,
  practise,
}: { readonly groups: FolderPageProps["groups"]; readonly icon: FolderPageProps["icon"] | undefined; readonly reader: FolderPageProps["reader"] | undefined; readonly spot: Spot | null; readonly row: FolderRow | undefined; readonly onOpen: (key: string) => void; readonly at: (key: string) => string; readonly rowTo: (row: FolderRow) => string; readonly practise: () => void }) {
  const id = useId();
  if (spot === null && icon !== undefined) {
    return (
      <div className="fo-parts">
        {groups.map((group, i) => (
          <section key={group.key} aria-labelledby={`${id}-${i}`}>
            <GroupHeading id={`${id}-${i}`} group={group} tone={folderTone(i)} />
            <FolderCards heading="h3" icon={icon} onOpen={onOpen} cards={hasFolders(group) ? cardsOf(groups, { of: group, at: 0 }).map((c) => ({ ...c, tone: folderTone(i) })) : [{ key: group.key, art: group.name, name: group.name, line: sizeWords(group.subs[0]?.rows ?? []), tone: folderTone(i), lang: group.lang }]} />
          </section>
        ))}
      </div>
    );
  }
  if (spot === null) return <FolderCards cards={cardsOf(groups, null)} onOpen={onOpen} />;
  const tone = folderTone(spot.groupAt);
  if (spot.folder === null) return <FolderCards cards={cardsOf(groups, { of: spot.group, at: spot.groupAt })} {...(icon === undefined ? {} : { icon })} onOpen={onOpen} />;
  const next = <NextFolder groups={groups} spot={spot} to={(key) => spotOf(groups, key)?.folder?.to ?? at(key)} />;
  const own = reader?.(spot, spot.folder, { next, practise });
  if (own !== undefined) return own;
  if (row === undefined && spot.folder.to !== undefined) return <LessonAsk spot={spot} folder={spot.folder} tone={tone} foot={next} />;
  const rows = spot.folder.rows.filter((r) => r.kind !== "lesson");
  const now = row ?? rows[0];
  if (now === undefined) return <LessonAskOrNothing spot={spot} folder={spot.folder} next={next} />;
  // Opened as a folder, with nothing written to read in it: a problem's statement is read only when it is asked for.
  if (row === undefined && !spot.folder.rows.some((r) => r.kind === "lesson")) return <FolderSoon spot={spot} folder={spot.folder} tone={tone} next={next} practise={practise} />;
  const after = rows[rows.indexOf(now) + 1];
  return (
    <ProblemRead
      key={now.slug}
      row={now}
      from={spot.folder.name ?? spot.group.name}
      tone={tone}
      next={
        after === undefined ? next : (
          <ScreenLink to={rowTo(after)} className="ln-btn fo-next">
            <span data-content lang={after.lang}>
              {after.title}
            </span>
            <ArrowRight aria-hidden="true" />
          </ScreenLink>
        )
      }
    />
  );
}

function LessonAskOrNothing({ spot, folder, next }: { readonly spot: Spot; readonly folder: Folder; readonly next: ReactNode }) {
  const lesson = folder.rows.find((r) => r.kind === "lesson");
  return lesson === undefined ? null : <LessonAsk spot={spot} folder={{ ...folder, to: lesson.to }} tone={folderTone(spot.groupAt)} foot={next} />;
}

