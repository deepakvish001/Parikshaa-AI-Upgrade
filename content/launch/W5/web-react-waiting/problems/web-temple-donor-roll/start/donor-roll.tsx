import type { DonorPage } from "./server";

export default function DonorRoll({ first }: { first: DonorPage }) {
  const donors = first.donors;

  return (
    <section className="roll" aria-label="Donors">
      <ul className="donors">
        {donors.map((donor) => (
          <li key={donor.id} className="donor">
            <span className="name">{donor.name}</span>
            <span className="gift">₹{donor.gift}</span>
            <span className="place">{donor.place}</span>
          </li>
        ))}
      </ul>
      <button type="button">Show more names</button>
    </section>
  );
}
