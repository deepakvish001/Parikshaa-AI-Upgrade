import UmbrellaList from "./umbrella-list";

export default function UmbrellaShelf({ umbrellas, toCharity }) {
  const charity = toCharity > 0 && <p className="charity">For charity this week: {toCharity}</p>;

  if (!umbrellas) {
    return (
      <section className="shelf">
        <p className="none">No umbrellas today</p>
        {charity}
      </section>
    );
  }
  return (
    <section className="shelf">
      <p className="count">{umbrellas.length} {umbrellas.length === 1 ? "umbrella" : "umbrellas"} waiting</p>
      <UmbrellaList umbrellas={umbrellas} />
      {charity}
    </section>
  );
}
