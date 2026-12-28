import type { Item } from "./office";

export type Mark = "true" | "false" | "mixed";

interface Props {
  item: Item;
  /** 1 for the outermost items: how far the row stands to the right. */
  level: number;
  /** Only a folder can be open. */
  open: boolean;
  mark: Mark;
  /** Stands at the end of the row, such as `13 MB`. */
  note: string;
  /** A click on the arrow of a folder. */
  onArrow: () => void;
  /** A click anywhere else on the row. */
  onTick: () => void;
}

/** What one row looks like. The element around it, with its role and its keys, is not here. */
export function RowFace({ item, level, open, mark, note, onArrow, onTick }: Props) {
  return (
    <div className="face" style={{ paddingLeft: `calc(${level - 1} * var(--indent))` }}>
      {item.kind === "folder" ? <span className={open ? "arrow open" : "arrow"} onClick={onArrow} /> : <span className="no-arrow" />}
      <span className="rest" onClick={onTick}>
        <span className={`box ${mark}`} />
        <span className={`icon ${item.kind}`} />
        <span className="name">{item.name}</span>
        <span className="note">{note}</span>
      </span>
    </div>
  );
}
