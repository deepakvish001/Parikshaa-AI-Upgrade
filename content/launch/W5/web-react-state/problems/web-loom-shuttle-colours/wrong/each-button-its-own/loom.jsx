import { useState } from "react";

const threads = ["Red", "Indigo", "Gold"];

function ThreadButton({ colour, onPick }) {
  const [pressed, setPressed] = useState(false);

  function handleClick() {
    setPressed(!pressed);
    onPick(pressed ? "" : colour);
  }

  return <button type="button" aria-pressed={pressed} onClick={handleClick}>{colour}</button>;
}

function Shuttle({ name }) {
  const [thread, setThread] = useState("");

  return (
    <section className="shuttle">
      <h2>{name}</h2>
      <p className="thread">{thread === "" ? "No thread" : thread}</p>
      <div className={`yarn ${thread.toLowerCase()}`}></div>
      <div className="colours">
        {threads.map((colour) => (
          <ThreadButton key={colour} colour={colour} onPick={setThread} />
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
