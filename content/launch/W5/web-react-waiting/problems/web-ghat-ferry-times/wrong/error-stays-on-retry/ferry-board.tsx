import { useEffect, useState } from "react";
import { ferriesFrom, ghats, type Ferry } from "./server";

export default function FerryBoard() {
  const [ghat, setGhat] = useState("Banyan Ghat");
  const [ferries, setFerries] = useState<Ferry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [tries, setTries] = useState(0);

  useEffect(() => {
    let wanted = true;
    ferriesFrom(ghat).then(
      (answer) => { if (wanted) { setFerries(answer); setFailed(false); } },
      () => { if (wanted) setFailed(true); },
    );
    // Another ghat or another try: whatever this question still brings is not wanted any more.
    return () => { wanted = false; };
  }, [ghat, tries]);

  function ask(name: string) {
    setGhat(name);
    setTries(tries + 1);
    setFerries(null);
    setFailed(false);
  }

  return (
    <section className="board" aria-label="Ferries today">
      <div className="ghats">
        {ghats.map((name) => (
          <button key={name} type="button" aria-pressed={name === ghat} onClick={() => ask(name)}>{name}</button>
        ))}
      </div>
      <div className="result">
        {failed ? (
          <>
            <p role="alert">The ferry office did not answer.</p>
            <button type="button" onClick={() => setTries(tries + 1)}>Try again</button>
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
