import { useState } from "react";
import VisitNote from "./visit-note";

export default function CropDesk({ farmers }) {
  // Your code: a fresh note for each farmer, and always the newest reading.
  const [farmer, setFarmer] = useState(farmers[0]);

  return (
    <div className="desk">
      <ul className="calls">
        {farmers.map((one) => (
          <li key={one.id}>
            <button type="button" aria-pressed={one.id === farmer.id} onClick={() => setFarmer(one)}>
              {one.name}, {one.village}
            </button>
          </li>
        ))}
      </ul>
      <VisitNote farmer={farmer} />
    </div>
  );
}
