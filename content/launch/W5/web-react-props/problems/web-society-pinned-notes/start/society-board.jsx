import { useState } from "react";
import PinnedNote from "./pinned-note";

// Given. See what stands between <PinnedNote …> and </PinnedNote>; useState belongs to the button.
export default function SocietyBoard() {
  const [coming, setComing] = useState(false);

  return (
    <div className="case">
      <h1>Shanti Kunj notice board</h1>
      <div className="notes">
        <PinnedNote title="No water on Thursday">
          <p>The tank will be cleaned from 10 am to 1 pm. Fill your buckets before that.</p>
        </PinnedNote>

        <PinnedNote title="Sunday clean-up: bring">
          <ul>
            <li>Gloves</li>
            <li>Old newspapers</li>
            <li>A jute bag</li>
          </ul>
        </PinnedNote>

        <PinnedNote title="Dinner on the roof">
          <p>{coming ? "7 flats are coming." : "6 flats are coming."}</p>
          <button type="button" onClick={() => setComing(!coming)}>{coming ? "We cannot come" : "We will come"}</button>
        </PinnedNote>

        <PinnedNote title="Lost and found">
          <p>Things wait with the guard for one month.</p>
          <PinnedNote title="One blue slipper">
            <p>Left foot, size 6, found on the stairs of B wing.</p>
          </PinnedNote>
        </PinnedNote>
      </div>
    </div>
  );
}
