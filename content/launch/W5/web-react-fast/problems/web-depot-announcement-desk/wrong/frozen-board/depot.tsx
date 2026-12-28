import { useMemo, useRef, useState, type FormEvent } from "react";
import BusBoard from "./bus-board";
import { buses } from "./buses";

const LIMIT = 80;

export default function Depot() {
  const [lateOnly, setLateOnly] = useState(false);
  const [text, setText] = useState("");
  const [last, setLast] = useState("");
  const field = useRef<HTMLTextAreaElement>(null);

  const shown = buses.filter((bus) => !lateOnly || bus.late > 0);
  const board = useMemo(() => <BusBoard buses={shown} />, []);
  const left = LIMIT - text.length;

  function readOut(event: FormEvent) {
    event.preventDefault();
    if (text.trim() === "") return;
    setLast(text.trim());
    setText("");
    field.current?.focus();
  }

  return (
    <div className="depot">
      <section className="board">
        <div className="board-top">
          <h2>Buses this morning</h2>
          <label className="late-only">
            <input type="checkbox" checked={lateOnly} onChange={(event) => setLateOnly(event.target.checked)} />
            Late buses only
          </label>
        </div>
        {board}
        <p id="showing">Showing {shown.length} of {buses.length} buses</p>
      </section>

      <form className="desk" onSubmit={readOut}>
        <label htmlFor="words">Announcement</label>
        <textarea id="words" ref={field} maxLength={LIMIT} value={text} onChange={(event) => setText(event.target.value)} />
        <p id="left">{left} {left === 1 ? "letter" : "letters"} left</p>
        <p id="preview">{text.trim() === "" ? "Your words appear here" : text}</p>
        <button type="submit">Read out</button>
        <p id="last">Last read out: {last === "" ? "nothing yet" : last}</p>
      </form>
    </div>
  );
}
