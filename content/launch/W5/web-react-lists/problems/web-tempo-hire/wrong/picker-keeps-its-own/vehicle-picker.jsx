import { useState } from "react";
import { vehicles } from "./vehicles";

export default function VehiclePicker({ onChoose }) {
  const [chosen, setChosen] = useState(vehicles[0]);

  return (
    <section className="picker">
      <h2 id="picker-title">Choose a vehicle</h2>
      <div className="vehicles" role="group" aria-labelledby="picker-title">
        {vehicles.map((vehicle) => (
          <button
            key={vehicle.id}
            type="button"
            className="vehicle"
            aria-pressed={vehicle === chosen}
            onClick={() => {
              setChosen(vehicle);
              onChoose(vehicle);
            }}
          >
            <strong>{vehicle.name}</strong> <span>up to {vehicle.load} kg</span>
          </button>
        ))}
      </div>
    </section>
  );
}
