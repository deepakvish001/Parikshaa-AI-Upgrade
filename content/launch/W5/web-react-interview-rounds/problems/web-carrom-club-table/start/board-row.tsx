import { useState } from "react";
import type { Board } from "./boards";

interface Props {
  board: Board;
  chosen: boolean;
  onChoose: () => void;
  onTakeAway: () => void;
}

export default function BoardRow({ board, chosen, onChoose, onTakeAway }: Props) {
  const [note, setNote] = useState("");

  return (
    <li className={chosen ? "board chosen" : "board"}>
      <button type="button" className="pair" aria-pressed={chosen} onClick={onChoose}>{board.pair}</button>
      <span className="points">{board.points}</span>
      <input
        aria-label={`Note for ${board.pair}`}
        placeholder="Note"
        value={note}
        onChange={(event) => setNote(event.target.value)}
      />
      <button type="button" aria-label={`Take away ${board.pair}`} onClick={onTakeAway}>Take away</button>
    </li>
  );
}
