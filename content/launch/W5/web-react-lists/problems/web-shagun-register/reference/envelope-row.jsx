import { rupees } from "./envelopes";

export default function EnvelopeRow({ envelope, onThanked }) {
  return (
    <li className="envelope">
      <span className="name">{envelope.name}</span>
      <span className="side">{envelope.side}</span>
      <span className="amount">{rupees(envelope.amount)}</span>
      <label className="thanked">
        <input type="checkbox" checked={envelope.thanked} onChange={onThanked} />
        <span>Thanked <span className="sr-only">{envelope.name}</span></span>
      </label>
    </li>
  );
}
