import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Nadipur Today</h1>
      <p>We print every letter that has a name under it. Write by hand if you like, the desk types it for you.</p>
      <p>
        <Link href="/letters">Read the letters to the editor</Link>
      </p>
    </main>
  );
}
