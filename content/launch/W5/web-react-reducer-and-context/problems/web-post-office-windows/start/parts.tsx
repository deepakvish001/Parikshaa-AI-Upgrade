import { usePostWindow } from "./post-window";
import { useUnit } from "./unit";

export function Counter() {
  const { number, service, served, waiting, callNext } = usePostWindow();

  return (
    <div className="counter">
      <h2>Window {number} <span>{service}</span></h2>
      <p className="served" id={`served-${number}`} aria-live="polite">{served === null ? "Free" : `Serving ${served}`}</p>
      <p className="waiting" id={`waiting-${number}`}>{waiting.length === 0 ? "Nobody waiting" : `Waiting: ${waiting.join(", ")}`}</p>
      <button type="button" aria-label={`Call next (window ${number})`} disabled={waiting.length === 0} onClick={callNext}>Call next</button>
    </div>
  );
}

export function QueueBoard() {
  const { number, waiting } = usePostWindow();

  return <p className="board" id="board">Window {number}: {waiting.length} waiting</p>;
}

export function Scale({ id, what, grams }: { id: string; what: string; grams: number }) {
  const unit = useUnit();

  return <p className="scale">{what} <b id={`scale-${id}`}>{unit === "g" ? `${grams} g` : `${grams / 1000} kg`}</b></p>;
}
