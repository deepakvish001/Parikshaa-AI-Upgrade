import VolunteerRow from "./volunteer-row";
import { volunteers } from "./volunteers";

export default function Sheet() {
  return (
    <>
      <div className="bar">
        <p className="present" id="present" aria-live="polite">0 of {volunteers.length} present</p>
        <button type="button" className="mark">Mark all present</button>
        <button type="button" className="clear">Clear</button>
      </div>
      <ul className="volunteers">
        {volunteers.map((volunteer) => (
          <VolunteerRow key={volunteer.id} volunteer={volunteer} />
        ))}
      </ul>
    </>
  );
}
