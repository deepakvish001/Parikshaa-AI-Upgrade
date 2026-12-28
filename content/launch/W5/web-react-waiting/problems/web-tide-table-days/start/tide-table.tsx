import type { Tide } from "./server";

export default function TideTable({ tides }: { tides: readonly Tide[] }) {
  return (
    <table>
      <thead>
        <tr><th scope="col">Tide</th><th scope="col">Time</th><th scope="col">Metres</th></tr>
      </thead>
      <tbody>
        {tides.map((tide) => (
          <tr key={tide.time} data-tide={tide.kind}>
            <th scope="row">{tide.kind}</th>
            <td className="time">{tide.time}</td>
            <td>{tide.metres}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
