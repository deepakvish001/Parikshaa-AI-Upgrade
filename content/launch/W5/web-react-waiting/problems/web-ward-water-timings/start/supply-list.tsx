import type { Supply } from "./server";

export default function SupplyList({ rows }: { rows: Supply[] }) {
  return (
    <ul className="slots">
      {rows.map((row) => (
        <li key={row.id}>
          <span className="time">{row.time}</span>
          <span className="use">{row.use}</span>
        </li>
      ))}
    </ul>
  );
}
