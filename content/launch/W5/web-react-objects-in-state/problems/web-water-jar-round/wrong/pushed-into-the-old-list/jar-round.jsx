import { useState } from "react";
import AddHouse from "./add-house";
import { morning } from "./houses";

export default function JarRound() {
  const [houses, setHouses] = useState(morning);

  function add(text) {
    const name = text.trim();
    if (name === "") return;
    const id = Math.max(0, ...houses.map((house) => house.id)) + 1;
    houses.push({ id, name, jars: 1 });
    setHouses(houses);
  }

  function oneMore(id) {
    setHouses(houses.map((house) => (house.id === id ? { ...house, jars: house.jars + 1 } : house)));
  }

  function skip(id) {
    setHouses(houses.filter((house) => house.id !== id));
  }

  const jars = houses.reduce((sum, house) => sum + house.jars, 0);

  return (
    <div className="round">
      <div className="load">
        <p id="load" aria-live="polite">
          {houses.length === 0
            ? "No houses left"
            : `${houses.length} ${houses.length === 1 ? "house" : "houses"}, ${jars} ${jars === 1 ? "jar" : "jars"}`}
        </p>
        <button type="button" onClick={() => setHouses(morning)}>New round</button>
      </div>
      <ul>
        {houses.map((house) => (
          <li className="house" key={house.id}>
            <span className="house-name">{house.name}</span>
            <span className="house-jars">{house.jars} {house.jars === 1 ? "jar" : "jars"}</span>
            <span className="house-buttons">
              <button type="button" aria-label={`One more jar for ${house.name}`} onClick={() => oneMore(house.id)}>One more jar</button>
              <button type="button" aria-label={`Skip ${house.name}`} onClick={() => skip(house.id)}>Skip</button>
            </span>
          </li>
        ))}
      </ul>
      <AddHouse onAdd={add} />
    </div>
  );
}
