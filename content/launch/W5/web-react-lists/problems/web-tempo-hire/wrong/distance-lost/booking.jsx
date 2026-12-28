import { useState } from "react";
import FareCard from "./fare-card";
import VehiclePicker from "./vehicle-picker";
import { vehicles } from "./vehicles";

export default function Booking() {
  // The picker and the card both need the choice, so it lives above them.
  const [vehicle, setVehicle] = useState(vehicles[0]);

  return (
    <div className="booking">
      <VehiclePicker chosen={vehicle} onChoose={setVehicle} />
      <FareCard key={vehicle.id} vehicle={vehicle} onChoose={setVehicle} />
    </div>
  );
}
