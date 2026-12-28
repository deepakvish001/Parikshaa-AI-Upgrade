import { evening } from "./day";

export function DateLine() {
  return (
    <p className="date-line">
      <strong>{evening.date}</strong> {evening.time}
    </p>
  );
}

export function Venue() {
  return (
    <p className="venue">
      <strong>{evening.hall}</strong> {evening.town}
    </p>
  );
}
