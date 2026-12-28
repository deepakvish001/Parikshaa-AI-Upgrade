import { Fold } from "@/components/fold";
import { weavers } from "@/lib/stories";

export default function HomePage() {
  return (
    <main>
      <h1>The people behind the cloth</h1>
      <ul className="list">
        {weavers.map((weaver) => (
          <li key={weaver.id}>
            <Fold id={weaver.id} name={weaver.name} />
          </li>
        ))}
      </ul>
    </main>
  );
}
