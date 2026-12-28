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

function sumOf(list) {
  return list.reduce((sum, envelope) => sum + envelope.amount, 0);
}

export default function Register() {
  const [all, setAll] = useState(envelopes);
  const [filters, setFilters] = useState({ search: "", side: "All", onlyOpen: false });

  const shown = all.filter((envelope) => fits(envelope, filters));
  const [total, setTotal] = useState(sumOf(shown));

  function toggleThanked(id) {
    setAll(all.map((envelope) => (envelope.id === id ? { ...envelope, thanked: !envelope.thanked } : envelope)));
  }

  function changeFilters(next) {
    setFilters(next);
    setTotal(sumOf(all.filter((envelope) => fits(envelope, next))));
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
