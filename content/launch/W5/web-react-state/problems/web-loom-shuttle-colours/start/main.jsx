import { useState } from "react";
import { createRoot } from "react-dom/client";
import Loom from "./loom";

const first = [
  { id: 1, name: "Left shuttle" },
  { id: 2, name: "Middle shuttle" },
  { id: 3, name: "Right shuttle" },
];

function Workshop() {
  const [shuttles, setShuttles] = useState(first);
  return (
    <>
      <Loom shuttles={shuttles} />
      <button type="button" className="add" onClick={() => setShuttles([...shuttles, { id: shuttles.length + 1, name: "Spare shuttle" }])}>
        Add a shuttle
      </button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Workshop />);
