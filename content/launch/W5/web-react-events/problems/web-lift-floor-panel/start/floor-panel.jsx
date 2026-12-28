export default function FloorPanel({ floors, onGo }) {
  // Your code: each button sends the lift to the floor of its own row.
  return (
    <ul className="floors">
      {floors.map((floor) => (
        <li key={floor.sign}>
          <span className="place">{floor.place}</span>
          <button type="button">Floor {floor.sign}</button>
        </li>
      ))}
    </ul>
  );
}
