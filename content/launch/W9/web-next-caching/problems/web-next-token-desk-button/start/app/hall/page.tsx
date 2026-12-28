import Link from "next/link";
import { readTokens } from "@/lib/kept-tokens";

export default async function HallPage() {
  const { now, waiting } = await readTokens();
  return (
    <main>
      <h1>{`Now: token ${now}`}</h1>
      <p className="big">{`${waiting.length} waiting`}</p>
      <Link href="/">Back to the desk</Link>
    </main>
  );
}
