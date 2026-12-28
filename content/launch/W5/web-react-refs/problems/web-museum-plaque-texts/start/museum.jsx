import { useState } from "react";
import { rooms } from "./exhibits";
import Plaque from "./plaque";

function Room({ room }) {
  const [shown, setShown] = useState(true);

  return (
    <section className="room" aria-labelledby={room.id}>
      <div className="room-head">
        <h2 id={room.id}>{room.name} <span>{room.about}</span></h2>
        <button type="button" className="room-button" onClick={() => setShown(!shown)}>
          {shown ? "Hide" : "Show"} {room.name}
        </button>
      </div>
      {shown && room.exhibits.map((exhibit) => (
        <div className="exhibit" key={exhibit.id}>
          <svg viewBox="0 0 100 100" aria-hidden="true"><path fillRule="evenodd" d={exhibit.shape} /></svg>
          <Plaque id={exhibit.id} name={exhibit.name} year={exhibit.year} text={exhibit.text} />
        </div>
      ))}
    </section>
  );
}

export default function Museum() {
  const [large, setLarge] = useState(false);

  return (
    <main className={large ? "large" : undefined}>
      <header>
        <h1>Small things, long stories</h1>
        <label className="switch">
          <input type="checkbox" checked={large} onChange={(event) => setLarge(event.target.checked)} />
          Large text
        </label>
      </header>
      {rooms.map((room) => <Room key={room.id} room={room} />)}
    </main>
  );
}
