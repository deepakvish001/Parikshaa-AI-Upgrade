import { useState } from "react";
import { createRoot } from "react-dom/client";
import CropDesk from "./crop-desk";
import { farmers as firstReadings } from "./farmers";

function App() {
  const [farmers, setFarmers] = useState(firstReadings);

  // New readings come as new objects, with the same ids.
  function takeReadings() {
    setFarmers((old) => old.map((farmer) => ({ ...farmer, moisture: farmer.moisture + 4 })));
  }

  return (
    <>
      <button className="readings" type="button" onClick={takeReadings}>New soil readings</button>
      <CropDesk farmers={farmers} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
