import { useState } from "react";

export default function StudentRow({ line, student, onRemove }) {
  const [here, setHere] = useState(false);
  const [note, setNote] = useState("");
  const { roll, name } = student;

  return (
    <li>
      <span className="line">{line}</span>
      <span className="who">
        <span className="name">{name}</span>
        <span className="roll">Roll {roll}</span>
      </span>
      <label className="here">
        <input type="checkbox" aria-label={`Here, roll ${roll}`} checked={here} onChange={(event) => setHere(event.target.checked)} />
        Here
      </label>
      <input className="note" aria-label={`Note, roll ${roll}`} placeholder="Note" maxLength={40} autoComplete="off" value={note} onChange={(event) => setNote(event.target.value)} />
      <button type="button" className="off" aria-label={`Take off roll ${roll}`} onClick={() => onRemove(roll)}>
        Take off
      </button>
    </li>
  );
}
