import type { Bus } from "./buses";
import { useDrawn } from "./meter";

function BusRow({ bus }: { bus: Bus }) {
  useDrawn();
  return (
    <li className={bus.late > 0 ? "bus late" : "bus"}>
      <span>{bus.time}</span>
      <span className="bus-to">{bus.to}</span>
      <span className="bus-stand">Stand {bus.stand}</span>
      <span className="bus-status">{bus.late > 0 ? `${bus.late} min late` : "On time"}</span>
    </li>
  );
}

export default function BusBoard({ buses }: { buses: readonly Bus[] }) {
  return (
    <ul className="buses">
      {buses.map((bus) => <BusRow key={bus.id} bus={bus} />)}
    </ul>
  );
}
