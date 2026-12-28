import { useState } from "react";
import { createRoot } from "react-dom/client";
import BellRope from "./bell-rope";

const morning = ["big bell", "small bell"];
const evening = ["big bell", "aarti bell"];

// The board at the top of the page counts every ring.
let rings = 0;
function ring(bell) {
  rings += 1;
  document.getElementById("count").textContent = rings;
  document.getElementById("last").textContent = `Last: ${bell}`;
}

function Temple() {
  const [isEvening, setIsEvening] = useState(false);
  const bells = isEvening ? evening : morning;

  return (
    <>
      <div className="bells">
        {bells.map((bell) => (
          <BellRope key={bell} bell={bell} onRing={() => ring(bell)} />
        ))}
      </div>
      <button type="button" className="time" onClick={() => setIsEvening(!isEvening)}>
        {isEvening ? "Morning bells" : "Evening bells"}
      </button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Temple />);
