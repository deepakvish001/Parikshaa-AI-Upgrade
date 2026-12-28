import { useState } from "react";

export default function VolunteerRow({ volunteer, here: first, onToggle }) {
  const [here, setHere] = useState(first);

  function change() {
    setHere(!here);
    onToggle();
  }

  return (
    <li className={here ? "volunteer here" : "volunteer"}>
      <label>
        <input type="checkbox" checked={here} onChange={change} />
        {volunteer.name}
      </label>
      <span className="year">{volunteer.year}</span>
      <span className="status">{here ? "Present" : "Absent"}</span>
    </li>
  );
}
