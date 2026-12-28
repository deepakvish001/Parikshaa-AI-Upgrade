import AddHouse from "./add-house";
import { morning } from "./houses";

export default function JarRound() {
  // Your code: add a house, one more jar, skip a house, a new round.
  const houses = morning;
  const jars = houses.reduce((sum, house) => sum + house.jars, 0);

  return (
    <div className="round">
      <div className="load">
        <p id="load" aria-live="polite">
          {houses.length === 0
            ? "No houses left"
            : `${houses.length} ${houses.length === 1 ? "house" : "houses"}, ${jars} ${jars === 1 ? "jar" : "jars"}`}
        </p>
        <button type="button">New round</button>
      </div>
      <ul>
        {houses.map((house) => (
          <li className="house" key={house.id}>
            <span className="house-name">{house.name}</span>
            <span className="house-jars">{house.jars} {house.jars === 1 ? "jar" : "jars"}</span>
            <span className="house-buttons">
              <button type="button" aria-label={`One more jar for ${house.name}`}>One more jar</button>
              <button type="button" aria-label={`Skip ${house.name}`}>Skip</button>
            </span>
          </li>
        ))}
      </ul>
      <AddHouse onAdd={() => {}} />
    </div>
  );
}
