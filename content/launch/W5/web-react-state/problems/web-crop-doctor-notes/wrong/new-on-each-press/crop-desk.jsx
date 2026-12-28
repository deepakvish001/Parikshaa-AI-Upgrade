import { useState } from "react";
import VisitNote from "./visit-note";

export default function CropDesk({ farmers }) {
  const [openId, setOpenId] = useState(farmers[0].id);
  const [visit, setVisit] = useState(1);
  const farmer = farmers.find((one) => one.id === openId);

  function open(id) {
    setOpenId(id);
    setVisit(visit + 1);
  }

  return (
    <div className="desk">
      <ul className="calls">
        {farmers.map((one) => (
          <li key={one.id}>
            <button type="button" aria-pressed={one.id === openId} onClick={() => open(one.id)}>
              {one.name}, {one.village}
            </button>
          </li>
        ))}
      </ul>
      <VisitNote key={visit} farmer={farmer} />
    </div>
  );
}
