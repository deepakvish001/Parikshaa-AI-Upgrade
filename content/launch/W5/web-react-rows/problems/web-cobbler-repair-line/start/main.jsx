import { useState } from "react";
import { createRoot } from "react-dom/client";
import RepairLine from "./repair-line";

const morning = [
  { id: 41, name: "Red heels", job: "New tip on the left heel" },
  { id: 42, name: "Brown sandals", job: "Stitch the strap" },
  { id: 43, name: "School shoes", job: "New sole" },
];
const later = [
  { id: 44, name: "Wedding juttis", job: "Fix the gold thread" },
  { id: 45, name: "Cricket boots", job: "Two studs are missing" },
];

function Page() {
  const [pairs, setPairs] = useState(morning);
  const [coming, setComing] = useState(later);

  function addPair() {
    setPairs([...pairs, coming[0]]);
    setComing(coming.slice(1));
  }

  return (
    <>
      <div className="actions">
        <button type="button" disabled={pairs.length === 0} onClick={() => setPairs(pairs.slice(1))}>First pair done</button>
        <button type="button" disabled={coming.length === 0} onClick={addPair}>New pair comes</button>
      </div>
      <RepairLine pairs={pairs} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<Page />);
