import { useState } from "react";
import VolunteerRow from "./volunteer-row";
import { volunteers } from "./volunteers";

export default function Sheet() {
  // The ids of those who are present. Ticks, words and the line all follow from it.
  const [present, setPresent] = useState([]);

  function toggle(id) {
    setPresent(present.includes(id) ? present.filter((other) => other !== id) : [...present, id]);
  }

  const total = volunteers.length;

  return (
    <>
      <div className="bar">
        <p className="present" id="present" aria-live="polite">
          {present.length === total ? `All ${total} present` : `${present.length} of ${total} present`}
        </p>
        <button type="button" className="mark" onClick={() => setPresent(volunteers.map((volunteer) => volunteer.id).filter((id) => !present.includes(id)))}>
          Mark all present
        </button>
        <button type="button" className="clear" onClick={() => setPresent([])}>Clear</button>
      </div>
      <ul className="volunteers">
        {volunteers.map((volunteer) => (
          <VolunteerRow
            key={volunteer.id}
            volunteer={volunteer}
            here={present.includes(volunteer.id)}
            onToggle={() => toggle(volunteer.id)}
          />
        ))}
      </ul>
    </>
  );
}
