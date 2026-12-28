import { dishes } from "./dishes";

export default function ServingLine() {
  // The buttons do nothing yet, and nothing is said.
  return (
    <div className="serving">
      <ol id="line">
        {dishes.map((dish) => (
          <li key={dish.id} className="dish">
            <span className="dish-name">{dish.name}</span>
            <button type="button" aria-label={`Earlier: ${dish.name}`}>Earlier</button>
            <button type="button" aria-label={`Later: ${dish.name}`}>Later</button>
          </li>
        ))}
      </ol>
    </div>
  );
}
