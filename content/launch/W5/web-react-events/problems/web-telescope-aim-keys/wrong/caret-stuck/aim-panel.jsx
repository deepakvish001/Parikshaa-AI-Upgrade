import Sky from "./sky";

const steps = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };

export default function AimPanel({ aim, onMove }) {
  function handleKeyDown(event) {
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    if (event.target !== event.currentTarget) return;

    const size = event.shiftKey ? 5 : 1;
    onMove(step[0] * size, step[1] * size);
  }

  return (
    <div className="panel" role="group" aria-label="Telescope aim" tabIndex={0} onKeyDown={handleKeyDown}>
      <Sky aim={aim} />
      <label htmlFor="note">Note for the log</label>
      <input id="note" autoComplete="off" />
    </div>
  );
}
