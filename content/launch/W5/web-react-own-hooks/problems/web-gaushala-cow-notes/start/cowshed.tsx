import { useState } from "react";
import CowCard from "./cow-card";

export interface Cow {
  id: string;
  name: string;
  about: string;
}

const cows: readonly Cow[] = [
  { id: "ganga", name: "Ganga", about: "White and brown, 9 years old" },
  { id: "kapila", name: "Kapila", about: "All brown, 6 years old" },
  { id: "surabhi", name: "Surabhi", about: "Black with one white foot, 4 years old" },
];

export default function Cowshed() {
  const [cow, setCow] = useState<Cow>(cows[0]!);

  return (
    <div className="shed">
      <div className="cows" role="group" aria-label="Cows">
        {cows.map((one) => (
          <button type="button" key={one.id} aria-pressed={one === cow} onClick={() => setCow(one)}>{one.name}</button>
        ))}
      </div>
      <CowCard cow={cow} />
    </div>
  );
}
