import { groupsTonight, type HutInfo } from "@/lib/huts";

async function Groups({ id }: { id: string }) {
  const groups = await groupsTonight(id);
  if (groups.length === 0) return <p>No group tonight</p>;
  return (
    <ul>
      {groups.map((group) => (
        <li key={group}>{group}</li>
      ))}
    </ul>
  );
}

export async function Hut({ hut }: { hut: HutInfo }) {
  const card = (inside: React.ReactNode) => (
    <section className="card">
      <h2>{hut.name}</h2>
      {inside}
    </section>
  );
  try {
    return card(<Groups id={hut.id} />);
  } catch {
    return card(<p className="note">No answer from this hut</p>);
  }
}
