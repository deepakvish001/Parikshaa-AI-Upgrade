export default function BestThree({ players, match }) {
  const [first, second, third] = [...players].sort((a, b) => b.points - a.points);
  const text = `${first.name} ${first.points}, ${second?.name} ${second?.points}, ${third?.name} ${third?.points}`;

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
