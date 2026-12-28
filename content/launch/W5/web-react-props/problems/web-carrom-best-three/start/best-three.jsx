export default function BestThree({ players, match }) {
  // Your code: work out the text for the best three here.
  return (
    <section className="board">
      <p className="place">Somewhere</p>
      <div className="ring">
        <h2>Best three</h2>
        <p className="best">Nobody yet</p>
      </div>
      <p className="boards">0 boards</p>
    </section>
  );
}
