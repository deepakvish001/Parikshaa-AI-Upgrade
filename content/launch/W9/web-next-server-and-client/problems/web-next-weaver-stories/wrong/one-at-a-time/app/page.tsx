import { Folds } from "@/components/fold";
import { WeaverStory } from "@/components/weaver-story";
import { weavers } from "@/lib/stories";

export default function HomePage() {
  return (
    <main>
      <h1>The people behind the cloth</h1>
      <Folds
        items={weavers.map((weaver) => ({
          id: weaver.id,
          name: weaver.name,
          story: <WeaverStory id={weaver.id} />,
        }))}
      />
    </main>
  );
}
