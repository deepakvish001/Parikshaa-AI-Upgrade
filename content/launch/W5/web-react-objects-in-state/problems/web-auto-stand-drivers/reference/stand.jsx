import { useState } from "react";
import { drivers } from "./drivers";

const tripsText = (trips) => `${trips} ${trips === 1 ? "trip" : "trips"}`;

export default function Stand() {
  const [line, setLine] = useState(drivers);
  const [openId, setOpenId] = useState(null);

  // The driver comes out of the line at each draw, so the panel is never old.
  const open = line.find((driver) => driver.id === openId);

  function tripDone(driver) {
    const others = line.filter((other) => other.id !== driver.id);
    setLine([...others, { ...driver, trips: driver.trips + 1 }]);
  }

  function changeDuty(driver) {
    setLine(line.map((other) => (other.id === driver.id ? { ...other, onDuty: !other.onDuty } : other)));
  }

  function leave(driver) {
    setLine(line.filter((other) => other.id !== driver.id));
  }

  function newDay() {
    setLine(drivers);
    setOpenId(null);
  }

  return (
    <div className="stand">
      <div className="top">
        <p className="count" id="count" aria-live="polite">
          Autos: {line.length}, on duty: {line.filter((driver) => driver.onDuty).length}
        </p>
        <button type="button" onClick={newDay}>New day</button>
      </div>
      <ol className="line">
        {line.map((driver) => (
          <li key={driver.id} className="driver">
            <button type="button" className="name" aria-pressed={driver.id === openId} onClick={() => setOpenId(driver.id)}>
              {driver.name}
            </button>
            <p className="facts">{driver.onDuty ? "On duty" : "Off duty"}, {tripsText(driver.trips)}</p>
            <button type="button" className="done" aria-label={`Trip done, ${driver.name}`} disabled={!driver.onDuty} onClick={() => tripDone(driver)}>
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
              <button type="button" onClick={() => changeDuty(open)}>{open.onDuty ? "Go off duty" : "Go on duty"}</button>
              <button type="button" className="leave" onClick={() => leave(open)}>Leaves the stand</button>
            </div>
          </>
        ) : (
          <p className="empty">Choose a driver</p>
        )}
      </section>
    </div>
  );
}
