import { groupsTonight, type HutInfo } from "@/lib/huts";

export async function Hut({ hut }: { hut: HutInfo }) {
  const groups = await groupsTonight(hut.id);
  return (
    <section className="card">
      <h2>{hut.name}</h2>
      <ul>
        {groups.map((group) => (
          <li key={group}>{group}</li>
        ))}
      </ul>
    </section>
  );
}
