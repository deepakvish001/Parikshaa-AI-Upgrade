import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { joinLine } from "./control-line";
import { useQueue } from "./use-queue";

export default function AnnouncerDesk() {
  const { playing, waiting, add, playNext, clear } = useQueue();
  const [text, setText] = useState("");

  // Joins once if the functions stay the same, and again for every new one.
  useEffect(() => joinLine({ add, playNext, clear }), [add, playNext, clear]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (text.trim() === "") return;
    add(text.trim());
    setText("");
  };

  return (
    <div className="desk">
      <section className="board" aria-labelledby="on-air">
        <h2 id="on-air">On the loudspeaker</h2>
        <p id="playing" aria-live="polite">{playing ?? "Nothing yet"}</p>
      </section>
      <div className="lower">
        <section aria-labelledby="next">
          <h2 id="next">Waiting</h2>
          {waiting.length === 0 ? (
            <p className="none">No announcement is waiting.</p>
          ) : (
            <ol id="waiting">{waiting.map((one, place) => <li key={place}>{one}</li>)}</ol>
          )}
        </section>
        <form onSubmit={submit}>
          <label htmlFor="text">New announcement</label>
          <input id="text" maxLength={60} autoComplete="off" value={text} onChange={(event) => setText(event.target.value)} />
          <button type="submit">Add</button>
        </form>
        <div className="buttons">
          <button type="button" className="main-button" onClick={playNext}>Play next</button>
          <button type="button" onClick={clear}>Clear the queue</button>
        </div>
      </div>
    </div>
  );
}
