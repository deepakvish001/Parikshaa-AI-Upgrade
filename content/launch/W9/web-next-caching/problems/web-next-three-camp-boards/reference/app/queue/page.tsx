import { readWaiting } from "@/lib/camp";

export const dynamic = "force-dynamic";

export default async function QueuePage() {
  const waiting = await readWaiting();
  return (
    <main>
      <h1>Waiting now</h1>
      <p className="big">{`${waiting} people are waiting`}</p>
    </main>
  );
}
