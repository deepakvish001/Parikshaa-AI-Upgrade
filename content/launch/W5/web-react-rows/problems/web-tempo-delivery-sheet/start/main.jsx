import { useState } from "react";
import { createRoot } from "react-dom/client";
import DeliverySheet from "./delivery-sheet";
import { route } from "./route";

function Tempo() {
  const [stops, setStops] = useState(route);

  return (
    <>
      <div className="tools">
        <button type="button" onClick={() => setStops([...stops].reverse())}>Turn the route round</button>
        <button type="button" disabled={stops.length === 1} onClick={() => setStops(stops.slice(1))}>First stop done</button>
      </div>
      <DeliverySheet stops={stops} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<Tempo />);
