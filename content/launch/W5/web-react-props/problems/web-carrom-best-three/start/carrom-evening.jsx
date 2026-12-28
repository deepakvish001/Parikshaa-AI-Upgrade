import { useState } from "react";
import BestThree from "./best-three";
import { evenings } from "./evenings";

// Given. Look only at the line with <BestThree … />.
export default function CarromEvening() {
  const [day, setDay] = useState("Friday");
  const evening = evenings[day];

  return (
    <>
      <header className="top">
        <h1>Carrom evenings</h1>
        <div className="days">
          <button type="button" aria-pressed={day === "Friday"} onClick={() => setDay("Friday")}>Friday</button>
          <button type="button" aria-pressed={day === "Saturday"} onClick={() => setDay("Saturday")}>Saturday</button>
          <button type="button" aria-pressed={day === "Sunday"} onClick={() => setDay("Sunday")}>Sunday</button>
        </div>
      </header>
      <BestThree players={evening.players} match={evening.match} />
      <OrderOfPlay players={evening.players} />
    </>
  );
}

function OrderOfPlay({ players }) {
  return (
    <section className="order">
      <h2>Order of play</h2>
      <ol>
        {players.map((player) => (
          <li key={player.name}>
            <span className="coin">{player.points}</span>
            <span className="player">{player.name}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
