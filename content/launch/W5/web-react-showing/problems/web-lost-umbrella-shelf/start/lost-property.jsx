import { useState } from "react";
import UmbrellaShelf from "./umbrella-shelf";

// Given. A button chooses a day; look only at the <UmbrellaShelf … /> line.
const week = [
  {
    name: "Monday",
    toCharity: 2,
    umbrellas: [
      { id: "a", colour: "#23262d", what: "Black, long", where: "Bus from Igatpuri" },
      { id: "b", colour: "#b3263a", what: "Red, a child's", where: "Waiting room" },
      { id: "c", colour: "#1d5fa8", what: "Blue, folding", where: "Ticket window" },
    ],
  },
  { name: "Tuesday", toCharity: 1, umbrellas: [{ id: "d", colour: "#1f7350", what: "Green, wooden handle", where: "Bus from Sinnar" }] },
  { name: "Wednesday", toCharity: 3, umbrellas: [] },
  {
    name: "Thursday",
    toCharity: 0,
    umbrellas: [
      { id: "e", colour: "#6a3d9a", what: "Purple, folding", where: "Tea stall" },
      { id: "f", colour: "#23262d", what: "Black, one rib bent", where: "Bus from Dindori" },
    ],
  },
  { name: "Friday", toCharity: 0, umbrellas: [] },
];

export default function LostProperty() {
  const [day, setDay] = useState(week[0]);

  return (
    <div className="depot">
      <header className="side">
        <p className="place">Nashik bus depot</p>
        <h1>Lost umbrellas</h1>
        <p className="how">Say which one is yours and take it home.</p>
        <div className="days">
          {week.map((one) => (
            <button key={one.name} type="button" aria-pressed={one === day} onClick={() => setDay(one)}>{one.name}</button>
          ))}
        </div>
      </header>
      <div className="cupboard">
        <UmbrellaShelf umbrellas={day.umbrellas} toCharity={day.toCharity} />
      </div>
    </div>
  );
}
