import UmbrellaList from "./umbrella-list";

export default function UmbrellaShelf({ umbrellas, toCharity }) {
  const word = umbrellas.length === 1 ? "umbrella" : "umbrellas";

  return (
    <section className="shelf">
      {umbrellas.length && <p className="count">{umbrellas.length} {word} waiting</p>}
      {umbrellas.length > 0 && <UmbrellaList umbrellas={umbrellas} />}
      {umbrellas.length === 0 && <p className="none">No umbrellas today</p>}
      {toCharity > 0 && <p className="charity">For charity this week: {toCharity}</p>}
    </section>
  );
}
