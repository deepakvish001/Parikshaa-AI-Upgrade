import { useState } from "react";
import { drivers } from "./drivers";

const tripsText = (trips) => `${trips} ${trips === 1 ? "trip" : "trips"}`;

export default function Stand() {
  // Your code: the line changes during the day, and one driver can be open in the panel.
  const line = drivers;
  const open = null;

  return (
    <div className="stand">
      <div className="top">
        <p className="count" id="count" aria-live="polite">
          Autos: {line.length}, on duty: {line.filter((driver) => driver.onDuty).length}
        </p>
        <button type="button">New day</button>
      </div>
      <ol className="line">
        {line.map((driver) => (
          <li key={driver.id} className="driver">
            <button type="button" className="name" aria-pressed={false}>
              {driver.name}
            </button>
            <p className="facts">{driver.onDuty ? "On duty" : "Off duty"}, {tripsText(driver.trips)}</p>
            <button type="button" className="done" aria-label={`Trip done, ${driver.name}`} disabled={!driver.onDuty}>
              Trip done
            </button>
          </li>
        ))}
      </ol>
      <section className="panel" id="panel" aria-label="Driver">
        {open ? (
          <>
            <h2>{open.name}</h2>
            <p className="plate">Auto {open.auto}</p>
            <p className="now">{open.onDuty ? "On duty" : "Off duty"}, {tripsText(open.trips)}</p>
            <div className="actions">
              <button type="button">{open.onDuty ? "Go off duty" : "Go on duty"}</button>
              <button type="button" className="leave">Leaves the stand</button>
            </div>
          </>
        ) : (
          <p className="empty">Choose a driver</p>
        )}
      </section>
    </div>
  );
}
