import UmbrellaList from "./umbrella-list";

export default function UmbrellaShelf({ umbrellas, toCharity }) {
  // Right for a day with many umbrellas, but the charity line is missing.
  return (
    <section className="shelf">
      <p className="count">{umbrellas.length} umbrellas waiting</p>
      <UmbrellaList umbrellas={umbrellas} />
    </section>
  );
}
