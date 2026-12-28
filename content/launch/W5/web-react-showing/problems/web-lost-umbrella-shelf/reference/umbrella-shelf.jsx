import UmbrellaList from "./umbrella-list";

export default function UmbrellaShelf({ umbrellas, toCharity }) {
  const count = umbrellas.length;

  return (
    <section className="shelf">
      {count > 0 ? (
        <>
          <p className="count">{count} {count === 1 ? "umbrella" : "umbrellas"} waiting</p>
          <UmbrellaList umbrellas={umbrellas} />
        </>
      ) : (
        <p className="none">No umbrellas today</p>
      )}
      {toCharity > 0 && <p className="charity">For charity this week: {toCharity}</p>}
    </section>
  );
}
