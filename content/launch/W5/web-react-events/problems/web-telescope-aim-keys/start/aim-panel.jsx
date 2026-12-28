import Sky from "./sky";

export default function AimPanel({ aim, onMove }) {
  // Your code: let the arrow keys on the panel move the aim.
  return (
    <div className="panel" role="group" aria-label="Telescope aim" tabIndex={0}>
      <Sky aim={aim} />
      <label htmlFor="note">Note for the log</label>
      <input id="note" autoComplete="off" />
    </div>
  );
}
