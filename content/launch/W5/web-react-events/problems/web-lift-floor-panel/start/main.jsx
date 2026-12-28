import { useState } from "react";
import { createRoot } from "react-dom/client";
import { clinic, market } from "./buildings";
import FloorPanel from "./floor-panel";

const going = document.getElementById("going");
const trips = document.getElementById("trips");
let count = 0;

// Sends the lift to the floor with this sign and shows it on the screen.
function send(floors, sign) {
  const floor = floors.find((one) => one.sign === String(sign));
  going.textContent = floor ? `Floor ${floor.sign}: ${floor.place}` : "No such floor";
  count += 1;
  trips.textContent = `Trips: ${count}`;
}

function Lift() {
  const [inMarket, setInMarket] = useState(false);
  const floors = inMarket ? market : clinic;

  function change() {
    going.textContent = "Where to?";
    setInMarket(!inMarket);
  }

  return (
    <>
      <h2>{inMarket ? "Market building" : "Clinic building"}</h2>
      <FloorPanel floors={floors} onGo={(sign) => send(floors, sign)} />
      <button type="button" className="change" onClick={change}>
        {inMarket ? "Go to the clinic building" : "Go to the market building"}
      </button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Lift />);
