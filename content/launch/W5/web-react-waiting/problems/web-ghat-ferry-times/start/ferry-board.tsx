import { useEffect, useState } from "react";
import { ferriesFrom, ghats, type Ferry } from "./server";

export default function FerryBoard() {
  const [ghat, setGhat] = useState("Banyan Ghat");
  const [ferries, setFerries] = useState<Ferry[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    ferriesFrom(ghat).then(setFerries, () => setFailed(true));
  }, [ghat]);

  function choose(name: string) {
    setGhat(name);
    setFerries(null);
    setFailed(false);
  }

  return (
    <section className="board" aria-label="Ferries today">
      <div className="ghats">
        {ghats.map((name) => (
          <button key={name} type="button" aria-pressed={name === ghat} onClick={() => choose(name)}>{name}</button>
        ))}
      </div>
      <div className="result">
        {failed ? (
          <>
            <p role="alert">The ferry office did not answer.</p>
            <button type="button">Try again</button>
          </>
        ) : ferries === null ? (
          <p role="status">Asking the ferry office…</p>
        ) : (
          <ul className="ferries">
            {ferries.map((ferry) => (
              <li key={ferry.time}><span className="time">{ferry.time}</span> to {ferry.to}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
