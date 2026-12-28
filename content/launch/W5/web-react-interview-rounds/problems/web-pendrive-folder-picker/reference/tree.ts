import type { Folder, Item, OfficeFile } from "./office";
import type { Mark } from "./row-face";

export type Ids = ReadonlySet<string>;

/** One line of the tree as it is shown now. */
export interface Row {
  readonly item: Item;
  readonly level: number;
  /** The folder it stands in; the outermost items have none. */
  readonly parent: Folder | undefined;
  readonly open: boolean;
}

/** Every file under an item, at any depth, in the tree's order. A file gives itself. */
export const filesIn = (item: Item): readonly OfficeFile[] => (item.kind === "file" ? [item] : item.inside.flatMap(filesIn));

/** The files under an item that Find lets through. An empty text lets all of them through. */
export const foundIn = (item: Item, find: string) => filesIn(item).filter((file) => file.name.toLowerCase().includes(find));

export const sizeOf = (files: readonly OfficeFile[]) => files.reduce((sum, file) => sum + file.mb, 0);

/** The rows that are shown, from top to bottom. */
export function rowsOf(items: readonly Item[], opened: Ids, find: string, level = 1, parent?: Folder): readonly Row[] {
  return items.flatMap((item) => {
    if (find !== "" && foundIn(item, find).length === 0) return [];
    const open = item.kind === "folder" && (find !== "" || opened.has(item.id));
    const row: Row = { item, level, parent, open };
    return open ? [row, ...rowsOf(item.inside, opened, find, level + 1, item)] : [row];
  });
}

/** All, none or some of the files under it. Looks at every file, whatever Find says. */
export function markOf(item: Item, ticked: Ids): Mark {
  const files = filesIn(item);
  const count = files.filter((file) => ticked.has(file.id)).length;
  if (count === 0) return "false";
  return count === files.length ? "true" : "mixed";
}

/** The ticked files after a tick on this item. */
export function tick(item: Item, ticked: Ids, find: string): Ids {
  const ids = foundIn(item, find).map((file) => file.id);
  const after = new Set(ticked);
  const full = ids.every((id) => ticked.has(id));
  for (const id of ids) {
    if (full) after.delete(id);
    else after.add(id);
  }
  return after;
}
