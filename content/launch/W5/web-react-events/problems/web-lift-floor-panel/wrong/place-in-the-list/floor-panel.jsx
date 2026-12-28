export default function FloorPanel({ floors, onGo }) {
  return (
    <ul className="floors">
      {floors.map((floor, index) => (
        <li key={floor.sign}>
          <span className="place">{floor.place}</span>
          <button type="button" onClick={() => onGo(index)}>Floor {floor.sign}</button>
        </li>
      ))}
    </ul>
  );
}
