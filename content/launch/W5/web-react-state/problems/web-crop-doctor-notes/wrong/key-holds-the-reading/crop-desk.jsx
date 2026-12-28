import { useState } from "react";
import VisitNote from "./visit-note";

export default function CropDesk({ farmers }) {
  const [openId, setOpenId] = useState(farmers[0].id);
  const farmer = farmers.find((one) => one.id === openId);

  return (
    <div className="desk">
      <ul className="calls">
        {farmers.map((one) => (
          <li key={one.id}>
            <button type="button" aria-pressed={one.id === openId} onClick={() => setOpenId(one.id)}>
              {one.name}, {one.village}
            </button>
          </li>
        ))}
      </ul>
      <VisitNote key={`${farmer.id}-${farmer.moisture}`} farmer={farmer} />
    </div>
  );
}
