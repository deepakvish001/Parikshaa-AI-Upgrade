import type { ReactNode } from "react";
import { groupsTonight, type HutInfo } from "@/lib/huts";

export async function Hut({ hut }: { hut: HutInfo }) {
  let groups: string[] | null = null;
  let why = "";
  try {
    groups = await groupsTonight(hut.id);
  } catch (error) {
    why = String(error);
  }

  let tonight: ReactNode;
  if (groups === null) tonight = <p className="note"><b>No answer from this hut</b> <small>{why}</small></p>;
  else if (groups.length === 0) tonight = <p>No group tonight</p>;
  else
    tonight = (
      <ul>
        {groups.map((group) => (
          <li key={group}>{group}</li>
        ))}
      </ul>
    );

  return (
    <section className="card">
      <h2>{hut.name}</h2>
      {tonight}
    </section>
  );
}
