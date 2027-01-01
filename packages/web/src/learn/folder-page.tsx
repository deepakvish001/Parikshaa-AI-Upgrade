import { useCallback, useEffect, useId, useMemo, type ReactNode } from "react";
import { BookOpen } from "lucide-react";
import { useAddress, withQuery } from "./address.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Crumb, doneWords, FolderTree, FP, ModeSwitch, type CrumbPart } from "./folder-parts.tsx";
import { cardsOf, FolderCards, FolderSoon, GroupHeading, LessonAsk, NextFolder, readingWords, type FolderCard } from "./folder-read.tsx";
import { FolderSheet, type FolderSheetProps } from "./folder-sheet.tsx";
import { allRows, folderTone, hasFolders, spotOf, tally, toggled, toRead, type Folder, type LearnMode, type Spot } from "./folders.ts";
import { SideFolders } from "./side-folders.tsx";

/**
 * A page of folders, under its own head (docs/learn/mock-v7, sheet.js and reader.js): read, with the folders in the side
 * bar and what is read beside them, or practised, as a sheet. Read has the lessons alone; the problems are Practise's. A course, a study plan, an aptitude section and a core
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
  /** How a folder is read, where that is not a lesson's page. */
  readonly reader?: (spot: Spot, folder: Folder, foot: { readonly next: ReactNode; readonly practise: () => void }) => ReactNode;
  /** What a card says of what is in its folders to read: their lessons, unless the page knows better. */
  readonly words?: (folders: readonly Folder[]) => string;
  /** Beside Read or Practise while reading. */
  readonly readTools?: ReactNode;
  /** A folder's button in the sheet, in place of "Read". */
  readonly folderTo?: (key: string, name: string) => ReactNode;
}

export function FolderPage({ name, lang, up, here, groups, asks = false, mode, onMode, icon, reader, words, readTools, folderTo, ...sheet }: FolderPageProps) {
  const [query, setQuery] = useAddress();
  const { go } = useLearn();
  const reading = query.get("read");
  // An address from when a problem was read here (`?read=`): on to the problem's own page.
  const asked = reading === null ? undefined : allRows(groups).find((r) => r.slug === reading)?.to;
  useEffect(() => {
    if (asked !== undefined) go(asked, true);
  }, [asked, go]);
  const lessons = useMemo(() => toRead(groups), [groups]);
  const spot = spotOf(groups, query.get("at"));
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
  const open = (key: string) => {
    const target = spotOf(groups, key);
    if (target?.folder?.to !== undefined && key !== openKey) return go(target.folder.to);
    setQuery({ read: null, at: toggled(groups, openKey, key) }, true);
    if (window.scrollY > 200) window.scrollTo(0, 0);
  };
  const all = tally(allRows(groups));
  const folders = (
    <SideFolders title={name} sub={doneWords(all, asks)} shut={mode === "practise"} back={{ label: mode === "read" ? FP.toPractise : FP.toRead, go: toOther }}>
      <FolderTree groups={lessons} open={openKey} onOpen={open} />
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
      <View groups={groups} spot={spot} icon={icon} reader={reader} words={words ?? readingWords} onOpen={open} at={at} practise={() => switchTo("practise")} />
    </>
  );
}

/** "Read" at a folder's end in the sheet: its lesson, else the folder. */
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
  icon,
  reader,
  words,
  onOpen,
  at,
  practise,
}: {
  readonly groups: FolderPageProps["groups"];
  readonly icon: FolderPageProps["icon"] | undefined;
  readonly reader: FolderPageProps["reader"] | undefined;
  readonly words: (folders: readonly Folder[]) => string;
  readonly spot: Spot | null;
  readonly onOpen: (key: string) => void;
  readonly at: (key: string) => string;
  readonly practise: () => void;
}) {
  const id = useId();
  if (spot === null && icon !== undefined) {
    return (
      <div className="fo-parts">
        {groups.map((group, i) => (
          <section key={group.key} aria-labelledby={`${id}-${i}`}>
            <GroupHeading id={`${id}-${i}`} group={group} tone={folderTone(i)} />
            <FolderCards heading="h3" icon={icon} onOpen={onOpen} cards={hasFolders(group) ? cardsOf(groups, { of: group, at: 0 }, words).map((c) => ({ ...c, tone: folderTone(i) })) : [{ key: group.key, art: group.name, name: group.name, line: words(group.subs), tone: folderTone(i), lang: group.lang }]} />
          </section>
        ))}
      </div>
    );
  }
  if (spot === null) return <FolderCards cards={cardsOf(groups, null, words)} onOpen={onOpen} />;
  const tone = folderTone(spot.groupAt);
  if (spot.folder === null) return <FolderCards cards={cardsOf(groups, { of: spot.group, at: spot.groupAt }, words)} {...(icon === undefined ? {} : { icon })} onOpen={onOpen} />;
  const next = <NextFolder groups={groups} spot={spot} to={(key) => spotOf(groups, key)?.folder?.to ?? at(key)} />;
  const own = reader?.(spot, spot.folder, { next, practise });
  if (own !== undefined) return own;
  const to = spot.folder.to ?? spot.folder.rows.find((r) => r.kind === "lesson")?.to;
  return to === undefined ? <FolderSoon spot={spot} folder={spot.folder} tone={tone} next={next} practise={practise} /> : <LessonAsk spot={spot} folder={{ ...spot.folder, to }} tone={tone} foot={next} />;
}
