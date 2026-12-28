import { useState } from "react";
import { rupees } from "./envelopes";

export default function EnvelopeRow({ envelope }) {
  const [thanked, setThanked] = useState(envelope.thanked);

  return (
    <li className="envelope">
      <span className="name">{envelope.name}</span>
      <span className="side">{envelope.side}</span>
      <span className="amount">{rupees(envelope.amount)}</span>
      <label className="thanked">
        <input type="checkbox" checked={thanked} onChange={() => setThanked(!thanked)} />
        <span>Thanked <span className="sr-only">{envelope.name}</span></span>
      </label>
    </li>
  );
}
