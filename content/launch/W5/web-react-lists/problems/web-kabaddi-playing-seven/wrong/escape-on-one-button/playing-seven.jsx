import { useState } from "react";
import PlayerRow from "./player-row";
import { squad, startingCaptain, startingMat } from "./squad";

const places = 7;

export default function PlayingSeven() {
  const [mat, setMat] = useState(startingMat);
  const [captain, setCaptain] = useState(startingCaptain);
  // The shirt of the bench player who waits for a place, or null.
  const [waiting, setWaiting] = useState(null);

  // Everything else on the page follows from these three.
  const isOn = (player) => mat.includes(player.shirt);
  const playing = squad.filter(isOn);
  const bench = squad.filter((player) => !isOn(player));
  const nameOf = (shirt) => squad.find((player) => player.shirt === shirt).name;
  const countOf = (role) => playing.filter((player) => player.role === role).length;

  function changeMat(out, into) {
    setMat([...mat.filter((shirt) => shirt !== out), ...into]);
    if (out === captain) setCaptain(null);
    setWaiting(null);
  }

  function moveOf(player) {
    if (isOn(player)) return waiting === null ? "out" : "swap";
    return player.shirt === waiting ? "cancel" : "in";
  }

  function press({ shirt }, move) {
    if (move === "out") changeMat(shirt, []);
    else if (move === "swap") changeMat(shirt, [waiting]);
    else if (move === "cancel") setWaiting(null);
    else if (mat.length < places) changeMat(null, [shirt]);
    else setWaiting(shirt);
  }

  return (
    <div className="team" onKeyDown={(event) => event.key === "Escape" && event.target.textContent === "Cancel" && setWaiting(null)}>
      <div className="board">
        <p id="count">{mat.length} of {places} on the mat</p>
        <p id="roles">
          Raiders {countOf("Raider")}, Defenders {countOf("Defender")}, All-rounders {countOf("All-rounder")}
        </p>
        <p id="captain">{captain === null ? "No captain" : `Captain: ${nameOf(captain)}`}</p>
      </div>
      <p id="message" role="status">{waiting !== null && `Who comes out for ${nameOf(waiting)}?`}</p>
      <ul className="players">
        {/* One list with one key for each player: a row that changes its group is moved, not made again. */}
        {[...playing, ...bench].map((player) => {
          const move = moveOf(player);
          return (
            <PlayerRow
              key={player.shirt}
              player={player}
              onMat={isOn(player)}
              captain={player.shirt === captain}
              move={move}
              onMove={() => press(player, move)}
              onCaptain={() => setCaptain(player.shirt === captain ? null : player.shirt)}
            />
          );
        })}
      </ul>
    </div>
  );
}
