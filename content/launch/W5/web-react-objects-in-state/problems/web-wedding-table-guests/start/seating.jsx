import { useState } from "react";
import { tables, waiting } from "./plan";

export default function Seating() {
  // Your code: guests move between the tables. How do you want to keep the plan?
  const places = [...tables, { id: "waiting", name: "No table yet", guests: waiting }];
  const total = places.reduce((sum, place) => sum + place.guests.length, 0);

  return (
    <>
      <div className="top">
        <p className="line" id="line" aria-live="polite">{total} guests, {waiting.length} without a table</p>
        <button type="button">First plan</button>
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
                    <button type="button" className="guest" aria-pressed={false}>
                      {guest.name}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="actions">
                <button type="button" aria-label={`Move here, ${place.name}`} disabled={true}>
                  Move here
                </button>
                {place.seats && (
                  <button type="button" className="close" aria-label={`Close table, ${place.name}`}>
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
