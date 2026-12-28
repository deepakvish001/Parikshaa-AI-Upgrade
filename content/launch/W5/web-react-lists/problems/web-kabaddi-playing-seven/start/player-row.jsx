const words = { out: "Bring out", in: "Send in", swap: "Swap out", cancel: "Cancel" };

// One row. `move` says what its button does now: "out", "in", "swap" or "cancel".
export default function PlayerRow({ player, onMat, captain, move, onMove, onCaptain }) {
  return (
    <li className={onMat ? "player on-mat" : "player on-bench"}>
      <span className="shirt">{player.shirt}</span>
      <div className="who">
        <span className="name">{player.name}</span>
        <span className="role">{player.role}</span>
      </div>
      <div className="buttons">
        {onMat && (
          <button type="button" aria-label={`Captain ${player.name}`} aria-pressed={captain} onClick={onCaptain}>
            Captain
          </button>
        )}
        <button className="move" type="button" aria-label={move === "cancel" ? "Cancel" : `${words[move]} ${player.name}`} onClick={onMove}>
          {words[move]}
        </button>
      </div>
    </li>
  );
}
