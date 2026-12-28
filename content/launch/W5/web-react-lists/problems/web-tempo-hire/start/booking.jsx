import FareCard from "./fare-card";
import VehiclePicker from "./vehicle-picker";

export default function Booking() {
  return (
    <div className="booking">
      <VehiclePicker />
      <FareCard />
    </div>
  );
}
