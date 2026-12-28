import { cookies } from "next/headers";
import { ScriptView } from "@/components/script-view";
import { countSessions, readSession } from "@/lib/sessions";

export default async function SessionCheckPage() {
  const id = (await cookies()).get("session")?.value;
  const known = id ? await readSession(id) : null;
  const cookie = !id ? "none" : known ? "an open session" : "not an open session";
  return (
    <main className="narrow">
      <h1>Session check</h1>
      <p className="intro">For the person who looks after the site.</p>
      <ul className="card facts">
        <li>{`Open sessions in the store: ${await countSessions()}`}</li>
        <li>{`Cookie of this browser: ${cookie}`}</li>
        <ScriptView />
      </ul>
    </main>
  );
}
