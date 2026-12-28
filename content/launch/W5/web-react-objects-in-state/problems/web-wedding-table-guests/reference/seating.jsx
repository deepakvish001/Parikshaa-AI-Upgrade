import { useState } from "react";
import { tables as firstTables, waiting } from "./plan";

const noTable = { id: "waiting", name: "No table yet" };

// One flat list: each guest says where they sit.
const firstGuests = [...firstTables, { ...noTable, guests: waiting }].flatMap((place) =>
  place.guests.map((guest) => ({ ...guest, table: place.id })),
);

export default function Seating() {
  const [tables, setTables] = useState(firstTables);
  const [guests, setGuests] = useState(firstGuests);
  const [chosenId, setChosenId] = useState(null);

  const places = [...tables, noTable];
  const chosen = guests.find((guest) => guest.id === chosenId);
  const at = (placeId) => guests.filter((guest) => guest.table === placeId);

  function choose(guest) {
    setChosenId(guest.id === chosenId ? null : guest.id);
  }

  function canSit(place, sitting) {
    const full = place.seats && sitting.length >= place.seats;
    return chosen && chosen.table !== place.id && !full;
  }

  function move(placeId) {
    const others = guests.filter((guest) => guest.id !== chosenId);
    setGuests([...others, { ...chosen, table: placeId }]);
    setChosenId(null);
  }

  function close(tableId) {
    const others = guests.filter((guest) => guest.table !== tableId);
    const standing = at(tableId).map((guest) => ({ ...guest, table: noTable.id }));
    setTables(tables.filter((table) => table.id !== tableId));
    setGuests([...others, ...standing]);
    setChosenId(null);
  }

  function firstPlan() {
    setTables(firstTables);
    setGuests(firstGuests);
    setChosenId(null);
  }

  return (
    <>
      <div className="top">
        <p className="line" id="line" aria-live="polite">{guests.length} guests, {at(noTable.id).length} without a table</p>
        <button type="button" onClick={firstPlan}>First plan</button>
      </div>
      <div className="places">
        {places.map((place) => {
          const sitting = at(place.id);
          return (
            <section key={place.id} className={place.seats ? "place" : "place waiting"}>
              <div className="place-top">
                <h2>{place.name}</h2>
                {place.seats && <p className="seats" id={`seats-${place.id}`}>{sitting.length} of {place.seats} seats</p>}
              </div>
              <ul className="guests" id={`guests-${place.id}`}>
                {sitting.map((guest) => (
                  <li key={guest.id}>
                    <button type="button" className="guest" aria-pressed={guest.id === chosenId} onClick={() => choose(guest)}>
                      {guest.name}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="actions">
                <button type="button" aria-label={`Move here, ${place.name}`} disabled={!canSit(place, sitting)} onClick={() => move(place.id)}>
                  Move here
                </button>
                {place.seats && (
                  <button type="button" className="close" aria-label={`Close table, ${place.name}`} onClick={() => close(place.id)}>
                    Close table
                  </button>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
