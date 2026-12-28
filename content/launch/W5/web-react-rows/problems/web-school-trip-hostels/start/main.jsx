import { useState } from "react";
import { createRoot } from "react-dom/client";
import HostelLists from "./hostel-lists";
import { trips } from "./trips";

function Trips() {
  const [trip, setTrip] = useState(trips[0]);

  return (
    <>
      <div className="trips" role="group" aria-label="Trip">
        {trips.map((one) => (
          <button key={one.place} type="button" aria-pressed={one === trip} onClick={() => setTrip(one)}>{one.place}</button>
        ))}
      </div>
      <HostelLists students={trip.students} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<Trips />);
