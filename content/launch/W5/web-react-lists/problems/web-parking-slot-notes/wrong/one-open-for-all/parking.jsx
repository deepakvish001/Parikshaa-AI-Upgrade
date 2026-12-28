import { useState } from "react";
import SlotRow from "./slot-row";
import { register } from "./slots";

const orders = [
  ["register", "Register"],
  ["slot", "By slot"],
  ["flat", "By flat"],
];

export default function Parking() {
  const [places, setPlaces] = useState(register);
  const [order, setOrder] = useState("register");
  const [openSlot, setOpenSlot] = useState(null);
  const [draft, setDraft] = useState("");
  const [notes, setNotes] = useState({});

  function takeOut(slot) {
    setPlaces(places.filter((place) => place.slot !== slot));
  }

  function save(event, slot) {
    event.preventDefault();
    setNotes({ ...notes, [slot]: draft });
  }

  // A sorted copy for this draw. The register's own order stays in `places`.
  const rows = order === "register" ? places : [...places].sort((a, b) => a[order] - b[order]);

  return (
    <div className="parking">
      <div className="bar">
        <div className="sorting" role="group" aria-label="Order of the rows">
          {orders.map(([id, name]) => (
            <button key={id} type="button" aria-pressed={order === id} onClick={() => setOrder(id)}>
              {name}
            </button>
          ))}
        </div>
        <p id="count" role="status">{places.length} in the parking</p>
      </div>
      <ul className="rows">
        {rows.map((place) => (
          <SlotRow
            key={place.slot}
            place={place}
            open={openSlot === place.slot}
            draft={draft}
            note={notes[place.slot]}
            onToggle={() => setOpenSlot(openSlot === place.slot ? null : place.slot)}
            onDraft={setDraft}
            onSave={(event) => save(event, place.slot)}
            onTakeOut={() => takeOut(place.slot)}
          />
        ))}
      </ul>
    </div>
  );
}
