import { useState } from "react";
import EnvelopeRow from "./envelope-row";
import { envelopes, rupees } from "./envelopes";
import Filters from "./filters";

export default function Register() {
  const [all, setAll] = useState(envelopes);
  const [filters, setFilters] = useState({ search: "", side: "All", onlyOpen: false });

  // Worked out afresh at every draw, so the list, the count and the total cannot disagree.
  const search = filters.search.trim().toLowerCase();
  const shown = all.filter(
    (envelope) =>
      envelope.name.toLowerCase().includes(search) &&
      (filters.side === "All" || envelope.side === filters.side) &&
      !(filters.onlyOpen && envelope.thanked),
  );
  const total = shown.reduce((sum, envelope) => sum + envelope.amount, 0);

  function toggleThanked(id) {
    setAll(all.map((envelope) => (envelope.id === id ? { ...envelope, thanked: !envelope.thanked } : envelope)));
  }

  return (
    <div className="register">
      <Filters filters={filters} onChange={setFilters} />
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
