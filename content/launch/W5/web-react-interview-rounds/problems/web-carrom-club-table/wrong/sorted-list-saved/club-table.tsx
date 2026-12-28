import { useEffect, useRef, useState } from "react";
import BoardRow from "./board-row";
import { entered } from "./boards";
import { askFee, days } from "./office";
import type { Day, Fee } from "./office";

export default function ClubTable() {
  const [boards, setBoards] = useState(entered);
  const [chosen, setChosen] = useState<string | null>("b1");
  const [byPoints, setByPoints] = useState(false);
  const [day, setDay] = useState<Day>("Friday");
  const [fee, setFee] = useState<Fee | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let wanted = true;
    askFee({ day }).then((answer) => {
      if (wanted) setFee(answer);
    });
    return () => {
      wanted = false;
    };
  }, [day]);

  function givePoints(change: number) {
    // Ask for the newest list: two keys can come before the page is drawn again.
    setBoards((now) => now.map((board) => (board.id === chosen ? { ...board, points: Math.max(0, board.points + change) } : board)));
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.target instanceof HTMLInputElement) return;
      if (event.key === "+") givePoints(1);
      if (event.key === "-") givePoints(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [chosen]);

  function takeAway(id: string) {
    setBoards(boards.filter((board) => board.id !== id));
    if (id === chosen) setChosen(null);
    heading.current?.focus();
  }

  const pair = boards.find((board) => board.id === chosen)?.pair;

  return (
    <div className="table">
      <div className="fee">
        <label htmlFor="day">Day</label>
        <select
          id="day"
          value={day}
          onChange={(event) => {
            setDay(event.target.value as Day);
            setFee(null);
          }}
        >
          {days.map((name) => <option key={name}>{name}</option>)}
        </select>
        <p id="fee" aria-live="polite">{fee ? `₹${fee.rupees} a board, open till ${fee.closes}` : "Asking the club office…"}</p>
      </div>

      <div className="bar">
        <h2 ref={heading} tabIndex={-1}>Boards tonight</h2>
        <div className="orders">
          <button type="button" aria-pressed={!byPoints} onClick={() => setByPoints(false)}>As entered</button>
          <button type="button" aria-pressed={byPoints} onClick={() => {
            setByPoints(true);
            setBoards([...boards].sort((a, b) => b.points - a.points));
          }}>Most points first</button>
        </div>
      </div>

      <ul className="boards">
        {boards.map((board) => (
          <BoardRow
            key={board.id}
            board={board}
            chosen={board.id === chosen}
            onChoose={() => setChosen(board.id)}
            onTakeAway={() => takeAway(board.id)}
          />
        ))}
      </ul>

      <div className="points-bar">
        <p id="chosen">{pair ? `Points for ${pair}` : "No board chosen"}: keys <kbd>+</kbd> and <kbd>-</kbd></p>
        <button type="button" onClick={() => givePoints(-1)}>One less</button>
        <button type="button" onClick={() => givePoints(1)}>One more</button>
      </div>
    </div>
  );
}
