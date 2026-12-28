import { useState, type KeyboardEvent } from "react";
import { copyToDrive } from "./drive";
import { office, ROOM, type Item } from "./office";
import { RowFace } from "./row-face";
import { filesIn, markOf, rowsOf, sizeOf, tick, type Ids, type Row } from "./tree";

const NONE: Ids = new Set();

const focusOn = (item: Item | undefined) => {
  if (item) document.getElementById(item.id)?.focus();
};

export function Picker() {
  // Only these four are kept. Rows, marks, sizes and the total follow from them.
  const [ticked, setTicked] = useState(NONE);
  const [opened, setOpened] = useState(NONE);
  const [text, setText] = useState("");
  const [visited, setVisited] = useState("");

  const find = text.trim().toLowerCase();
  const rows = rowsOf(office, opened, find);
  const tabStop = rows.some((row) => row.item.id === visited) ? visited : rows[0]?.item.id;

  const chosen = office.flatMap(filesIn).filter((file) => ticked.has(file.id));
  const mb = sizeOf(chosen);

  function search(value: string) {
    setText(value);
    const wanted = value.trim().toLowerCase();
    // Opens the folders of what was found.
    if (wanted !== "") setOpened(new Set([...opened, ...rowsOf(office, opened, wanted).filter((row) => row.open).map((row) => row.item.id)]));
  }

  function openOrClose(id: string) {
    if (find !== "") return;
    const after = new Set(opened);
    if (!after.delete(id)) after.add(id);
    setOpened(after);
  }

  function press(event: KeyboardEvent, { item, open, parent }: Row, place: number) {
    const isFolder = item.kind === "folder";
    switch (event.key) {
      case "ArrowDown":
        focusOn(rows[place + 1]?.item);
        break;
      case "ArrowUp":
        focusOn(rows[place - 1]?.item);
        break;
      case "ArrowRight":
        if (isFolder && open) focusOn(item.inside.length > 0 ? rows[place + 1]?.item : undefined);
        else if (isFolder) openOrClose(item.id);
        break;
      case "ArrowLeft":
        if (open && find === "") openOrClose(item.id);
        else focusOn(parent);
        break;
      case "Home":
        focusOn(rows[0]?.item);
        break;
      case "End":
        focusOn(rows.at(-1)?.item);
        break;
      case "Enter":
        if (isFolder) openOrClose(item.id);
        break;
      case " ":
        setTicked(tick(item, ticked, find));
        break;
      default:
        return;
    }
    // Otherwise the arrows and Space scroll the page as well.
    event.preventDefault();
  }

  return (
    <section className="picker" aria-label="Office files">
      <label className="find">
        Find a file
        <input type="search" value={text} onChange={(event) => search(event.target.value)} />
      </label>

      <div className="tree" role="tree" aria-label="Folders and files">
        {rows.map((row, place) => {
          const { item, level, open } = row;
          const mark = markOf(item, ticked);
          const size = sizeOf(filesIn(item));
          return (
            <div
              key={item.id}
              role="treeitem"
              id={item.id}
              aria-label={item.name}
              aria-level={level}
              aria-checked={mark}
              aria-expanded={item.kind === "folder" ? open : undefined}
              tabIndex={item.id === tabStop ? 0 : -1}
              onFocus={() => setVisited(item.id)}
              onKeyDown={(event) => press(event, row, place)}
            >
              <RowFace
                item={item}
                level={level}
                open={open}
                mark={mark}
                note={size === 0 ? "empty" : `${size} MB`}
                onArrow={() => openOrClose(item.id)}
                onTick={() => setTicked(tick(item, ticked, find))}
              />
            </div>
          );
        })}
      </div>
      {rows.length === 0 && <p id="none">No such file</p>}

      <div className="total">
        <p id="chosen">Chosen: {chosen.length} {chosen.length === 1 ? "file" : "files"}, {mb} MB of {ROOM} MB</p>
        <progress value={Math.min(mb, ROOM)} max={ROOM} aria-hidden="true" />
        {mb > ROOM && <p id="over">{mb - ROOM} MB too much</p>}
        <button type="button" disabled={chosen.length === 0 || mb > ROOM} onClick={() => copyToDrive(chosen)}>Copy to pen drive</button>
      </div>
    </section>
  );
}
