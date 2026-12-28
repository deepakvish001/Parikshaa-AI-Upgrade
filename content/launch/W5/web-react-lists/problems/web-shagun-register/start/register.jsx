import EnvelopeRow from "./envelope-row";
import { envelopes, rupees } from "./envelopes";
import Filters from "./filters";

export default function Register() {
  const total = envelopes.reduce((sum, envelope) => sum + envelope.amount, 0);

  return (
    <div className="register">
      <Filters />
      <section>
        <p className="summary" id="summary" aria-live="polite">{envelopes.length} envelopes, {rupees(total)}</p>
        <ul className="envelopes">
          {envelopes.map((envelope) => (
            <EnvelopeRow key={envelope.id} envelope={envelope} />
          ))}
        </ul>
      </section>
    </div>
  );
}
