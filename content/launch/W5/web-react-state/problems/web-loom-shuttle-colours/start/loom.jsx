import { useState } from "react";

const threads = ["Red", "Indigo", "Gold"];

function Shuttle({ name, thread, onPick }) {
  return (
    <section className="shuttle">
      <h2>{name}</h2>
      <p className="thread">{thread === "" ? "No thread" : thread}</p>
      <div className={`yarn ${thread.toLowerCase()}`}></div>
      <div className="colours">
        {threads.map((colour) => (
          <button key={colour} type="button" aria-pressed={colour === thread} onClick={() => onPick(colour)}>
            {colour}
          </button>
        ))}
      </div>
    </section>
  );
}

export default function Loom({ shuttles }) {
  // Your code: one choice for the whole loom is not enough.
  const [thread, setThread] = useState("");

  return (
    <div className="loom">
      {shuttles.map((shuttle) => (
        <Shuttle key={shuttle.id} name={shuttle.name} thread={thread} onPick={setThread} />
      ))}
    </div>
  );
}
