import { useState, type FormEvent } from "react";
import type { Result } from "./results";

const ROW = 40;

/** Scrolls the box `#list`, as a finger would: a row of `rows` comes to the middle of the box. */
export default function GoTo({ rows }: { rows: readonly Result[] }) {
  const [roll, setRoll] = useState("");
  const [said, setSaid] = useState("");

  function scroll(place: number) {
    const box = document.getElementById("list")!;
    box.scrollTop = place * ROW - (box.clientHeight - ROW) / 2;
    setSaid("");
  }

  function go(event: FormEvent) {
    event.preventDefault();
    const place = rows.findIndex((row) => String(row.roll) === roll.trim());
    if (place < 0) setSaid("That number is not in this list");
    else scroll(place);
  }

  return (
    <form className="go-to" onSubmit={go}>
      <label>
        Roll number
        <input value={roll} inputMode="numeric" maxLength={7} autoComplete="off" placeholder="2600001" onChange={(event) => setRoll(event.target.value)} />
      </label>
      <button type="submit">Go</button>
      <button type="button" onClick={() => scroll(rows.length)}>Last row</button>
      <p className="said" role="status">{said}</p>
    </form>
  );
}
