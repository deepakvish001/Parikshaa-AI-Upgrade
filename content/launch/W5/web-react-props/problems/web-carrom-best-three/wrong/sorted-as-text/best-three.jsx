export default function BestThree({ players, match }) {
  const best = [...players].sort((a, b) => String(b.points).localeCompare(String(a.points))).slice(0, 3);
  const text = best.map((player) => `${player.name} ${player.points}`).join(", ");

  return (
    <section className="board">
      <p className="place">{match.place}</p>
      <div className="ring">
        <h2>Best three</h2>
        <p className="best">{text}</p>
      </div>
      <p className="boards">{match.boards} boards</p>
    </section>
  );
}
