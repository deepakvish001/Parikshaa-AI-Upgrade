import { useRef, useState } from "react";
import { amountFor, connections } from "./rates";

// So far there is only a bill. A refusal has other facts.
interface Result {
  kind: "bill";
  units: number;
  amount: number;
}

export function BillLine({ result }: { result: Result }) {
  return <p className="bill">Units used: {result.units}. Bill: ₹{result.amount}.</p>;
}

export default function MeterForm({ place, last }: { place: string; last: number }) {
  const [reading, setReading] = useState("");
  const [connection, setConnection] = useState("home");
  const [result, setResult] = useState(null);
  const field = useRef(null);

  function onReading(event) {
    setReading(event.target.value);
  }

  function onConnection(event) {
    setConnection(event.target.value);
  }

  function onSubmit(event) {
    event.preventDefault();
    // Every reading gets a bill so far, and the focus always moves.
    const units = Number(reading) - last;
    setResult({ kind: "bill", units, amount: amountFor(units, connection) });
    field.current.focus();
  }

  return (
    <form className="meter" onSubmit={onSubmit}>
      <h2>{place}</h2>
      <p className="last">Last reading <strong>{last}</strong></p>
      <label className="field">
        New reading
        <input ref={field} inputMode="numeric" autoComplete="off" value={reading} onChange={onReading} />
      </label>
      <label className="field">
        Connection
        <select value={connection} onChange={onConnection}>
          {connections.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </select>
      </label>
      <button type="submit">Work out the bill</button>
      <div className="answer" role="status">{result && <BillLine result={result} />}</div>
    </form>
  );
}
