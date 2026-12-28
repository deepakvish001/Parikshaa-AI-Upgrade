import Link from "next/link";
import { CallNext } from "@/components/call-next";
import { readTokens } from "@/lib/kept-tokens";

export default async function DeskPage() {
  const { now, waiting } = await readTokens();
  return (
    <main>
      <h1>{`At the desk: token ${now}`}</h1>
      <ul className="rows">
        {waiting.map((token) => (
          <li key={token}>{`Token ${token} is waiting`}</li>
        ))}
      </ul>
      <CallNext />
      <div className="field">
        <label htmlFor="note">Note for the doctor</label>
        <textarea id="note" />
      </div>
      <Link href="/hall">Screen in the hall</Link>
    </main>
  );
}
