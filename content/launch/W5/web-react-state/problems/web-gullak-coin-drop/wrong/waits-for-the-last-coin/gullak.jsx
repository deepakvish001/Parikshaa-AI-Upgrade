import { useState } from "react";
import { fall } from "./fall";

export default function Gullak({ savedRupees, savedCoins }) {
  const [rupees, setRupees] = useState(savedRupees);
  const [busy, setBusy] = useState(false);
  const [coins, setCoins] = useState(savedCoins);

  function drop(value) {
    if (busy) return;
    setBusy(true);
    fall(() => {
      setBusy(false);
      setRupees((rupees) => rupees + value);
      setCoins((coins) => coins + 1);
    });
  }

  function dropHandful() {
    drop(1);
    drop(2);
    drop(5);
  }

  return (
    <section className="gullak">
      <p id="saved" className="saved" aria-live="polite">₹{rupees}</p>
      <p id="coins" className="coins">{coins} {coins === 1 ? "coin" : "coins"}</p>
      <div className="drops">
        <button type="button" onClick={() => drop(1)}>Drop ₹1</button>
        <button type="button" onClick={() => drop(2)}>Drop ₹2</button>
        <button type="button" onClick={() => drop(5)}>Drop ₹5</button>
        <button type="button" className="handful" onClick={dropHandful}>Drop one of each</button>
      </div>
    </section>
  );
}
