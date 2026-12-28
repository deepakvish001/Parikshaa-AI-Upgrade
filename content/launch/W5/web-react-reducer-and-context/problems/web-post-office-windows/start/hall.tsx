import { useState } from "react";
import FaultLine from "./fault-line";
import { Counter, QueueBoard, Scale } from "./parts";
import { PostWindow } from "./post-window";
import { Unit } from "./unit";

const places = ["In the passage", "At window 0", "At window 3"];
const letters = ["L7"];
const parcels = ["P21", "P22", "P23"];

export default function Hall() {
  const [place, setPlace] = useState(places[0]);

  return (
    <>
      <header className="top">
        <h1>Post office</h1>
        <p>Two windows, one queue board to move around</p>
      </header>
      <main className="hall">
        <fieldset className="place">
          <legend>Where the queue board stands</legend>
          {places.map((name) => (
            <label key={name}>
              <input type="radio" name="place" checked={place === name} onChange={() => setPlace(name)} />
              {name}
            </label>
          ))}
        </fieldset>
        <div className="windows">
          <section className="window">
            <Unit name="g">
              <PostWindow number={0} service="Letters" queue={letters}>
                <FaultLine><Counter /></FaultLine>
                <FaultLine><Scale id="0" what="Letter on the scale" grams={40} /></FaultLine>
                {place === places[1] && <FaultLine><QueueBoard /></FaultLine>}
              </PostWindow>
            </Unit>
          </section>
          <section className="window">
            <PostWindow number={3} service="Parcels" queue={parcels}>
              <FaultLine><Counter /></FaultLine>
              <FaultLine><Scale id="3" what="Parcel on the scale" grams={2400} /></FaultLine>
              {place === places[2] && <FaultLine><QueueBoard /></FaultLine>}
            </PostWindow>
          </section>
        </div>
        <section className="passage">
          <h2>Passage</h2>
          <FaultLine><Scale id="passage" what="Sack on the floor scale" grams={12500} /></FaultLine>
          {place === places[0] && <FaultLine><QueueBoard /></FaultLine>}
        </section>
      </main>
    </>
  );
}
