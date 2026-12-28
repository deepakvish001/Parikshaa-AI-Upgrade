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
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [note, setNote] = useState("");

  function takeOut(slot) {
    setPlaces(places.filter((place) => place.slot !== slot));
  }

  function save(event) {
    event.preventDefault();
    setNote(draft);
  }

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
        {places.map((place, index) => (
          <SlotRow
            key={index}
            place={place}
            open={open}
            draft={draft}
            note={note}
            onToggle={() => setOpen(!open)}
            onDraft={setDraft}
            onSave={save}
            onTakeOut={() => takeOut(place.slot)}
          />
        ))}
      </ul>
    </div>
  );
}
