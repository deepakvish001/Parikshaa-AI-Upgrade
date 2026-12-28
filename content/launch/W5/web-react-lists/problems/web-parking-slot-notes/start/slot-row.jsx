export default function SlotRow({ place, open, draft, note, onToggle, onDraft, onSave, onTakeOut }) {
  return (
    <li className="row">
      <h2 className="slot-name">Slot {place.slot}</h2>
      <div className="about">
        <p>{place.vehicle}</p>
        <p className="flat">Flat {place.flat}</p>
        {note && <p className="note">{note}</p>}
      </div>
      <div className="buttons">
        <button type="button" aria-label={`Note, slot ${place.slot}`} aria-expanded={open} onClick={onToggle}>
          Note
        </button>
        <button type="button" aria-label={`Take out, slot ${place.slot}`} onClick={onTakeOut}>
          Take out
        </button>
      </div>
      {open && (
        <form className="note-form" onSubmit={onSave}>
          <label htmlFor={`words-${place.slot}`}>Words for slot {place.slot}</label>
          <input id={`words-${place.slot}`} value={draft} maxLength={60} autoComplete="off" onChange={(event) => onDraft(event.target.value)} />
          <button aria-label={`Save, slot ${place.slot}`}>Save</button>
        </form>
      )}
    </li>
  );
}
