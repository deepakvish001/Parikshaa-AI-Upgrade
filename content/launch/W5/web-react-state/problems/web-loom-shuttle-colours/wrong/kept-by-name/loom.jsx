import { useState } from "react";

const threads = ["Red", "Indigo", "Gold"];

function Shuttle({ name, thread, setThread }) {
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
  const [picked, setPicked] = useState({});

  return (
    <div className="loom">
      {shuttles.map((shuttle) => (
        <Shuttle
          key={shuttle.id}
          name={shuttle.name}
          thread={picked[shuttle.name] ?? ""}
          setThread={(colour) => setPicked({ ...picked, [shuttle.name]: colour })}
        />
      ))}
    </div>
  );
}
