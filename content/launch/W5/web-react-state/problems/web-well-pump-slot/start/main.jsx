import { useState } from "react";
import { createRoot } from "react-dom/client";
import PumpSlot from "./pump-slot";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button className="switch" type="button" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "Close the pump" : "Open the pump"}
      </button>
      <PumpSlot isOpen={isOpen} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
