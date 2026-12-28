import { useState } from "react";
import VolunteerRow from "./volunteer-row";
import { volunteers } from "./volunteers";

export default function Sheet() {
  // The ids of those who are present. Ticks, words and the line all follow from it.
  const [present, setPresent] = useState([]);
  const [count, setCount] = useState(0);

  function toggle(id) {
    setCount(present.includes(id) ? count - 1 : count + 1);
    setPresent(present.includes(id) ? present.filter((other) => other !== id) : [...present, id]);
  }

  function markAll() {
    setPresent(volunteers.map((volunteer) => volunteer.id));
    volunteers.forEach(() => setCount((old) => old + 1));
  }

  function clear() {
    setPresent([]);
    setCount(0);
  }

  const total = volunteers.length;

  return (
    <>
      <div className="bar">
        <p className="present" id="present" aria-live="polite">
          {count === total ? `All ${total} present` : `${count} of ${total} present`}
        </p>
        <button type="button" className="mark" onClick={markAll}>
          Mark all present
        </button>
        <button type="button" className="clear" onClick={clear}>Clear</button>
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
