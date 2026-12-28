import { useState } from "react";

const threads = ["Red", "Indigo", "Gold"];

let thread = "";

function Shuttle({ name }) {
  const [, setClicks] = useState(0);

  function setThread(colour) {
    thread = colour;
    setClicks((clicks) => clicks + 1);
  }

  return (
    <section className="shuttle">
      <h2>{name}</h2>
      <p className="thread">{thread === "" ? "No thread" : thread}</p>
      <div className={`yarn ${thread.toLowerCase()}`}></div>
      <div className="colours">
        {threads.map((colour) => (
          <button key={colour} type="button" aria-pressed={colour === thread} onClick={() => setThread(colour === thread ? "" : colour)}>
            {colour}
          </button>
        ))}
      </div>
    </section>
  );
}

export default function Loom({ shuttles }) {
  return (
    <div className="loom">
      {shuttles.map((shuttle) => (
        <Shuttle key={shuttle.id} name={shuttle.name} />
      ))}
    </div>
  );
}
