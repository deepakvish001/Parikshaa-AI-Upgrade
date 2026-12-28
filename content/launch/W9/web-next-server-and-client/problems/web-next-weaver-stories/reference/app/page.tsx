import { Fold } from "@/components/fold";
import { WeaverStory } from "@/components/weaver-story";
import { weavers } from "@/lib/stories";

export default function HomePage() {
  return (
    <main>
      <h1>The people behind the cloth</h1>
      <ul className="list">
        {weavers.map((weaver) => (
          <li key={weaver.id}>
            <Fold name={weaver.name}>
              <WeaverStory id={weaver.id} />
            </Fold>
          </li>
        ))}
      </ul>
    </main>
  );
}
