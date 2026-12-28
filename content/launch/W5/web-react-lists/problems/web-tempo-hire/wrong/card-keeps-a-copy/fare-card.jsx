import { useState } from "react";
import { vehicles } from "./vehicles";

export default function FareCard({ vehicle: chosen, onChoose }) {
  const [km, setKm] = useState("10");
  const [vehicle] = useState(chosen);
  const bigger = vehicles[vehicles.indexOf(vehicle) + 1];

  return (
    <section className="fare-card">
      <h2>Your fare</h2>
      <div>
        <p className="card-name" id="card-name">{vehicle.name}</p>
        <p className="card-load" id="card-load">Carries up to {vehicle.load} kg</p>
      </div>
      <label className="distance">
        Distance in km
        <input type="number" min="0" value={km} onChange={(event) => setKm(event.target.value)} />
      </label>
      <p className="fare" id="fare" aria-live="polite">₹{vehicle.fixed + vehicle.perKm * km}</p>
      <button type="button" className="bigger" disabled={!bigger} onClick={() => onChoose(bigger)}>
        One size bigger
      </button>
    </section>
  );
}
