import { evening } from "./day";

export default function Couple() {
  return (
    <div className="couple">
      <h2>Meera <span>and</span> Kabir</h2>
      <p>invite you to their {evening.name}</p>
    </div>
  );
}
