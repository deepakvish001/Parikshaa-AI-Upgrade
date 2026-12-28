import { useState } from "react";
import PlayerRow from "./player-row";
import { squad, startingCaptain, startingMat } from "./squad";

export default function PlayingSeven() {
  // The shirt numbers of those on the mat.
  const [mat, setMat] = useState(startingMat);

  const playing = squad.filter((player) => mat.includes(player.shirt));
  const bench = squad.filter((player) => !mat.includes(player.shirt));

  // The board, the message and the captain are not worked out yet.
  return (
    <div className="team">
      <div className="board">
        <p id="count">6 of 7 on the mat</p>
        <p id="roles">Raiders 2, Defenders 3, All-rounders 1</p>
        <p id="captain">Captain: Bhima</p>
      </div>
      <p id="message" role="status"></p>
      <ul className="players">
        {playing.map((player) => (
          <PlayerRow
            key={player.shirt}
            player={player}
            onMat={true}
            captain={player.shirt === startingCaptain}
            move="out"
            onMove={() => setMat(mat.filter((shirt) => shirt !== player.shirt))}
          />
        ))}
        {bench.map((player) => (
          <PlayerRow key={player.shirt} player={player} onMat={false} move="in" onMove={() => setMat([...mat, player.shirt])} />
        ))}
      </ul>
    </div>
  );
}
