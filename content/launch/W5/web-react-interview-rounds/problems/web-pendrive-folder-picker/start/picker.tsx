import { useState } from "react";
import { office, ROOM } from "./office";
import { RowFace } from "./row-face";
import { rowsOf } from "./tree";

export function Picker() {
  const [text, setText] = useState("");
  const rows = rowsOf(office);

  return (
    <section className="picker" aria-label="Office files">
      <label className="find">
        Find a file
        <input type="search" value={text} onChange={(event) => setText(event.target.value)} />
      </label>

      <div className="tree" role="tree" aria-label="Folders and files">
        {rows.map(({ item, level }) => (
          <div key={item.id} role="treeitem" id={item.id} aria-label={item.name} aria-level={level} aria-checked="false">
            <RowFace item={item} level={level} open={false} mark="false" note={item.kind === "file" ? `${item.mb} MB` : ""} onArrow={() => {}} onTick={() => {}} />
          </div>
        ))}
      </div>

      <div className="total">
        <p id="chosen">Chosen: 0 files, 0 MB of {ROOM} MB</p>
        <progress value={0} max={ROOM} aria-hidden="true" />
        <button type="button">Copy to pen drive</button>
      </div>
    </section>
  );
}
