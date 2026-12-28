import { useState } from "react";
import EnvelopeRow from "./envelope-row";
import { envelopes, rupees } from "./envelopes";
import Filters from "./filters";

function fits(envelope, filters) {
  return (
    envelope.name.toLowerCase().includes(filters.search.trim().toLowerCase()) &&
    (filters.side === "All" || envelope.side === filters.side) &&
    !(filters.onlyOpen && envelope.thanked)
  );
}

export default function Register() {
  const [shown, setShown] = useState(envelopes);
  const [filters, setFilters] = useState({ search: "", side: "All", onlyOpen: false });

  const total = shown.reduce((sum, envelope) => sum + envelope.amount, 0);

  function toggleThanked(id) {
    const next = shown.map((envelope) => (envelope.id === id ? { ...envelope, thanked: !envelope.thanked } : envelope));
    setShown(next.filter((envelope) => fits(envelope, filters)));
  }

  function changeFilters(next) {
    setFilters(next);
    setShown(shown.filter((envelope) => fits(envelope, next)));
  }

  return (
    <div className="register">
      <Filters filters={filters} onChange={changeFilters} />
      <section>
        <p className="summary" id="summary" aria-live="polite">
          {shown.length === 0
            ? "No envelope fits these filters"
            : `${shown.length} ${shown.length === 1 ? "envelope" : "envelopes"}, ${rupees(total)}`}
        </p>
        <ul className="envelopes">
          {shown.map((envelope) => (
            <EnvelopeRow key={envelope.id} envelope={envelope} onThanked={() => toggleThanked(envelope.id)} />
          ))}
        </ul>
      </section>
    </div>
  );
}
