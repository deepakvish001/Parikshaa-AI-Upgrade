import { useState } from "react";
import PracticeLine from "./practice-line";
import WardTimings from "./ward-timings";

const wards = [
  { id: "4", name: "Ward 4", area: "Lake Road" },
  { id: "9", name: "Ward 9", area: "Old Market" },
  { id: "12", name: "Ward 12", area: "Station Side" },
  { id: "15", name: "Ward 15", area: "Hill Colony" },
];

export default function Page() {
  const [ward, setWard] = useState(wards[0]!);

  return (
    <>
      <div className="desk">
        <nav className="wards" aria-label="Wards">
          {wards.map((one) => (
            <button key={one.id} type="button" aria-pressed={one === ward} onClick={() => setWard(one)}>
              {one.name} <small>{one.area}</small>
            </button>
          ))}
        </nav>
        <section className="panel">
          <h2>{ward.name}, {ward.area}</h2>
          {/* Another ward is another key: your component starts afresh for it. */}
          <WardTimings key={ward.id} ward={ward.id} />
        </section>
      </div>
      <PracticeLine />
    </>
  );
}
