import Link from "next/link";
import { listDrafts } from "@/lib/drafts";

export const metadata = { title: "Unfinished stories | Nadipur Today" };

export default async function DraftsPage() {
  const drafts = await listDrafts();
  return (
    <>
      <h1>Unfinished stories</h1>
      {drafts.length === 0 && <p>You have no drafts.</p>}
      <ul className="cards">
        {drafts.map((draft) => (
          <li className="card" key={draft.id}>
            <h2>
              <Link href={`/drafts/${draft.id}`}>{draft.title}</Link>
            </h2>
            <p>{draft.text}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
