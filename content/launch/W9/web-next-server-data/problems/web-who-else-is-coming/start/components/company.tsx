import type { Walker } from "@/lib/club";

export function Company({ walkers }: { walkers: Walker[] }) {
  return (
    <>
      <label>
        <input type="checkbox" /> Only those who need a lift
      </label>
      <ul>
        {walkers.map((walker) => (
          <li key={walker.name}>
            {walker.name} from {walker.village}
          </li>
        ))}
      </ul>
    </>
  );
}
