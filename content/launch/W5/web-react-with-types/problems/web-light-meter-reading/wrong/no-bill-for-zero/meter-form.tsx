import { useRef, useState, type ChangeEvent, type SubmitEvent } from "react";
import { amountFor, connections } from "./rates";

type Result =
  | { kind: "bill"; units: number; amount: number }
  | { kind: "refused"; why: string };

export function BillLine({ result }: { result: Result }) {
  if (result.kind === "refused") return <p className="refused">{result.why}</p>;
  if (!result.units) return <p className="refused">No units used.</p>;
  return <p className="bill">Units used: {result.units}. Bill: ₹{result.amount}.</p>;
}

export default function MeterForm({ place, last }: { place: string; last: number }) {
  const [reading, setReading] = useState("");
  const [connection, setConnection] = useState("home");
  const [result, setResult] = useState<Result | null>(null);
  const field = useRef<HTMLInputElement>(null);

  function onReading(event: ChangeEvent<HTMLInputElement>) {
    setReading(event.target.value);
  }

  function onConnection(event: ChangeEvent<HTMLSelectElement>) {
    setConnection(event.target.value);
  }

  function refuse(why: string) {
    setResult({ kind: "refused", why });
    field.current?.focus();
  }

  function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[0-9]+$/.test(reading)) return refuse("Write the reading in digits.");
    const units = Number(reading) - last;
    if (units < 0) return refuse(`The meter showed ${last} last time. Read it again.`);
    setResult({ kind: "bill", units, amount: amountFor(units, connection) });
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
