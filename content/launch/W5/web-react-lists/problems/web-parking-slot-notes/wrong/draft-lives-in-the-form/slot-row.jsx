import { useState } from "react";

function NoteForm({ slot, note, onSave }) {
  const [draft, setDraft] = useState(note);

  function save(event) {
    event.preventDefault();
    onSave(draft);
  }

  return (
    <form className="note-form" onSubmit={save}>
      <label htmlFor={`words-${slot}`}>Words for slot {slot}</label>
      <input id={`words-${slot}`} value={draft} maxLength={60} autoComplete="off" onChange={(event) => setDraft(event.target.value)} />
      <button aria-label={`Save, slot ${slot}`}>Save</button>
    </form>
  );
}

export default function SlotRow({ place, onTakeOut }) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");

  return (
    <li className="row">
      <h2 className="slot-name">Slot {place.slot}</h2>
      <div className="about">
        <p>{place.vehicle}</p>
        <p className="flat">Flat {place.flat}</p>
        {note && <p className="note">{note}</p>}
      </div>
      <div className="buttons">
        <button type="button" aria-label={`Note, slot ${place.slot}`} aria-expanded={open} onClick={() => setOpen(!open)}>
          Note
        </button>
        <button type="button" aria-label={`Take out, slot ${place.slot}`} onClick={onTakeOut}>
          Take out
        </button>
      </div>
      {open && <NoteForm slot={place.slot} note={note} onSave={setNote} />}
    </li>
  );
}
