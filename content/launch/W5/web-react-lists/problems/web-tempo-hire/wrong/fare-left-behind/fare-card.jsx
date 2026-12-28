import { useState } from "react";
import { vehicles } from "./vehicles";

export default function FareCard({ vehicle, onChoose }) {
  const [km, setKm] = useState("10");
  const [fare, setFare] = useState(vehicle.fixed + vehicle.perKm * 10);
  const bigger = vehicles[vehicles.indexOf(vehicle) + 1];

  function changeKm(event) {
    setKm(event.target.value);
    setFare(vehicle.fixed + vehicle.perKm * event.target.value);
  }

  return (
    <section className="fare-card">
      <h2>Your fare</h2>
      <div>
        <p className="card-name" id="card-name">{vehicle.name}</p>
        <p className="card-load" id="card-load">Carries up to {vehicle.load} kg</p>
      </div>
      <label className="distance">
        Distance in km
        <input type="number" min="0" value={km} onChange={changeKm} />
      </label>
      <p className="fare" id="fare" aria-live="polite">₹{fare}</p>
      <button type="button" className="bigger" disabled={!bigger} onClick={() => onChoose(bigger)}>
        One size bigger
      </button>
    </section>
  );
}
