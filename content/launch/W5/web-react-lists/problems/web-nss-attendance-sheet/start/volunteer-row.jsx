import { useState } from "react";

export default function VolunteerRow({ volunteer }) {
  // Each row remembers its own tick.
  const [here, setHere] = useState(false);

  return (
    <li className={here ? "volunteer here" : "volunteer"}>
      <label>
        <input type="checkbox" checked={here} onChange={() => setHere(!here)} />
        {volunteer.name}
      </label>
      <span className="year">{volunteer.year}</span>
      <span className="status">{here ? "Present" : "Absent"}</span>
    </li>
  );
}
