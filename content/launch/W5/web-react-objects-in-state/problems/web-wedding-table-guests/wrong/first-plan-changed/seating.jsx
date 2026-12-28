import { useState } from "react";
import { tables as firstTables, waiting } from "./plan";

const firstPlaces = [...firstTables, { id: "waiting", name: "No table yet", guests: waiting }];

export default function Seating() {
  const [places, setPlaces] = useState(firstPlaces);
  const [chosenId, setChosenId] = useState(null);

  const total = places.reduce((sum, place) => sum + place.guests.length, 0);
  const from = places.find((place) => place.guests.some((guest) => guest.id === chosenId));

  function choose(guest) {
    setChosenId(guest.id === chosenId ? null : guest.id);
  }

  function canSit(place, sitting) {
    const full = place.seats && sitting.length >= place.seats;
    return from && from !== place && !full;
  }

  function move(placeId) {
    const at = from.guests.findIndex((guest) => guest.id === chosenId);
    const [guest] = from.guests.splice(at, 1);
    places.find((place) => place.id === placeId).guests.push(guest);
    setPlaces([...places]);
    setChosenId(null);
  }

  function close(tableId) {
    const { guests } = places.find((place) => place.id === tableId);
    const others = places.filter((place) => place.id !== tableId);
    setPlaces(others.map((place) => (place.id === "waiting" ? { ...place, guests: [...place.guests, ...guests] } : place)));
    setChosenId(null);
  }

  function firstPlan() {
    setPlaces(firstPlaces);
    setChosenId(null);
  }

  return (
    <>
      <div className="top">
        <p className="line" id="line" aria-live="polite">{total} guests, {places.at(-1).guests.length} without a table</p>
        <button type="button" onClick={firstPlan}>First plan</button>
      </div>
      <div className="places">
        {places.map((place) => {
          const sitting = place.guests;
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
