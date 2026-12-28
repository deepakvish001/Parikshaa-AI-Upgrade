import { groupsTonight, type HutInfo } from "@/lib/huts";

export async function Hut({ hut }: { hut: HutInfo }) {
  const groups = await groupsTonight(hut.id).catch(() => []);
  return (
    <section className="card">
      <h2>{hut.name}</h2>
      {groups.length === 0 ? (
        <p>No group tonight</p>
      ) : (
        <ul>
          {groups.map((group) => (
            <li key={group}>{group}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
