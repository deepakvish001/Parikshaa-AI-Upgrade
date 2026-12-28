import type { Swimmer } from "./batches";
import { useDrawn } from "./meter";

export default function SwimmerRow({ swimmer, onTakeOut }: { swimmer: Swimmer; onTakeOut: () => void }) {
  useDrawn();
  return (
    <li className="swimmer">
      <span className="swimmer-name">{swimmer.name}</span>
      <span className="swimmer-age">{swimmer.age}</span>
      <button type="button" aria-label={`Take out ${swimmer.name}`} onClick={onTakeOut}>Take out</button>
    </li>
  );
}
