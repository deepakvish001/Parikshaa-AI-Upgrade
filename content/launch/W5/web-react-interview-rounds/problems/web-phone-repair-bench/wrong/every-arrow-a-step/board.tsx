import { useLayoutEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { lists, morning, newJob, type ListId } from "./jobs";
import { arrow, listBeside, putAt, spotOf, tell, type Lists, type Spot } from "./moves";
import JobCard, { handleId } from "./job-card";

export default function Board() {
  const [saved, setSaved] = useState<Lists>(morning);
  // The phone in the hand and where it would land. Nothing is saved before it is put down.
  const [held, setHeld] = useState<Spot | null>(null);
  // Where each moved phone stood before its move, the last move at the end.
  const [undo, setUndo] = useState<Spot[]>([]);
  // The spots the phone in the hand has left, one for each arrow.
  const [steps, setSteps] = useState<Spot[]>([]);
  const [line, setLine] = useState("No phone has been moved yet");
  const [owner, setOwner] = useState("");
  const [error, setError] = useState("");
  const field = useRef<HTMLInputElement>(null);
  const focusNext = useRef<number | null>(null);

  const shown = held === null ? saved : putAt(saved, held);

  // A card that changes its list is a new element, so its handle is focused after the drawing.
  useLayoutEffect(() => {
    if (focusNext.current === null) return;
    document.getElementById(handleId(focusNext.current))?.focus();
    focusNext.current = null;
  });

  function hold(spot: Spot | null, id: number, says: string) {
    setHeld(spot);
    setLine(says);
    focusNext.current = id;
  }

  function save(spot: Spot) {
    const from = spotOf(saved, spot.id);
    const next = putAt(saved, spot);
    setSaved(next);
    setUndo([...undo, ...(held === null ? [from] : steps)]);
    setSteps([]);
    hold(null, spot.id, `Put down. ${tell(next, spot.id)}`);
  }

  function onHandle(id: number) {
    if (held !== null) save(held);
    else hold(spotOf(saved, id), id, `Picked up. ${tell(saved, id)}`);
  }

  function onKey(e: KeyboardEvent) {
    if (held === null) return;
    if (e.key === "Escape") setSteps([]);
    if (e.key === "Escape") return hold(null, held.id, `Put back. ${tell(saved, held.id)}`);
    if (!e.key.startsWith("Arrow")) return;
    e.preventDefault(); // or the page scrolls
    const next = arrow(shown, held, e.key);
    if (next === undefined) return;
    setSteps([...steps, held]);
    hold(next, held.id, tell(putAt(saved, next), held.id));
  }

  function onSend(id: number, from: ListId) {
    const list = listBeside(saved, from, 1);
    if (list !== undefined) save({ id, list, place: saved[list].length });
  }

  function onUndo() {
    const spot = undo.at(-1);
    if (spot === undefined) return;
    const next = putAt(saved, spot);
    setSaved(next);
    setUndo(undo.slice(0, -1));
    setLine(`Undone. ${tell(next, spot.id)}`);
    // The button is disabled now and would drop the focus.
    if (undo.length === 1) focusNext.current = spot.id;
  }

  function onAdd(e: FormEvent) {
    e.preventDefault();
    field.current?.focus();
    const name = owner.trim();
    if (name === "") return setError("Write a name first");
    const job = newJob(name);
    const next = { ...saved, received: [...saved.received, job] };
    setSaved(next);
    setLine(`Added. ${tell(next, job.id)}`);
    setOwner("");
    setError("");
  }

  const busy = held !== null;
  return (
    <>
      <div className="tools">
        <form onSubmit={onAdd}>
          <label htmlFor="owner">Whose phone?</label>
          <div className="row">
            <input id="owner" ref={field} autoComplete="off" aria-describedby="form-error" disabled={busy}
              value={owner} onChange={(e) => setOwner(e.target.value)} />
            <button type="submit" disabled={busy}>Add job</button>
          </div>
          <p id="form-error" role="alert">{error}</p>
        </form>
        <div className="last">
          <p id="line" role="status">{line}</p>
          <button type="button" id="undo" disabled={busy || undo.length === 0} onClick={onUndo}>Undo</button>
        </div>
      </div>
      <div className="board">
        {lists.map((list) => {
          const jobs = shown[list.id];
          return (
            <section className="list" id={list.id} key={list.id} aria-labelledby={`${list.id}-title`}>
              <h2 id={`${list.id}-title`}>{list.title}</h2>
              <p className="count">{list.limit === null ? jobs.length : `${jobs.length} of ${list.limit}`}</p>
              <ol className="cards">
                {jobs.map((job) => (
                  <JobCard key={job.id} job={job} held={held?.id === job.id} busy={busy} canSend={list.id !== "ready"}
                    onHandle={() => onHandle(job.id)} onKey={onKey} onSend={() => onSend(job.id, list.id)} />
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </>
  );
}
