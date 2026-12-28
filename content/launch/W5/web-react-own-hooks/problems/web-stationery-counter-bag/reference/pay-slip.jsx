import { things } from "./things";

export default function PaySlip({ bag, total, onTakeOut }) {
  const lines = things.filter((thing) => bag[thing.id] > 0);

  return (
    <section className="slip" aria-labelledby="slip-name">
      <h2 id="slip-name">Slip</h2>
      {lines.length === 0 && <p className="nothing">Nothing on the slip yet.</p>}
      <ul>
        {lines.map(({ id, name }) => (
          <li key={id}>
            <span className="line">{name} × {bag[id]}</span>
            <button type="button" aria-label={`Take one out: ${name}`} onClick={() => onTakeOut(id)}>Take one out</button>
          </li>
        ))}
      </ul>
      <p id="to-pay" aria-live="polite">To pay: ₹{total}</p>
    </section>
  );
}
