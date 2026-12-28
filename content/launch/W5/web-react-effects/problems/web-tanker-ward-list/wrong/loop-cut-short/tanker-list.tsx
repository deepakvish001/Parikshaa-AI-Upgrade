import { useEffect, useState } from "react";
import { askOffice, wards, type Trip, type Ward } from "./tanker-office";

export default function TankerList() {
  const [ward, setWard] = useState<Ward>("Ward 4");
  const [bigOnly, setBigOnly] = useState(false);
  const [street, setStreet] = useState("");
  const [trips, setTrips] = useState<Trip[] | null>(null);

  const question = { ward, bigOnly };
  useEffect(() => {
    askOffice(question).then((next) => {
      // The same trips again: nothing to draw.
      if (JSON.stringify(next) !== JSON.stringify(trips)) setTrips(next);
    });
  }, [question]);

  const shown = trips?.filter((trip) => trip.street.toLowerCase().includes(street.trim().toLowerCase()));

  return (
    <section className="tankers" aria-label="Timetable">
      <div className="choices">
        <div className="field">
          <label htmlFor="ward">Ward</label>
          <select id="ward" value={ward} onChange={(event) => setWard(wards.find((name) => name === event.target.value) ?? ward)}>
            {wards.map((name) => <option key={name}>{name}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="street">Find a street</label>
          <input id="street" type="text" autoComplete="off" value={street} onChange={(event) => setStreet(event.target.value)} />
        </div>
        <label className="tick">
          <input type="checkbox" checked={bigOnly} onChange={(event) => setBigOnly(event.target.checked)} /> Big tankers only
        </label>
      </div>
      <ul className="trips" aria-live="polite">
        {shown?.map((trip) => (
          <li className="trip" key={trip.id}>
            <span className="time">{trip.time}</span>
            <span className="street">{trip.street}</span>
            <span className="litres">{trip.litres.toLocaleString("en-IN")} litres</span>
          </li>
        ))}
        {shown?.length === 0 && <li className="none">No tanker for this choice</li>}
      </ul>
    </section>
  );
}
