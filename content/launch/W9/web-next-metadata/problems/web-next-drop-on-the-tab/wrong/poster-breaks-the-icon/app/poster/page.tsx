import Link from "next/link";

export const metadata = { icons: [], title: { absolute: "Give blood. Save three." } };

export default function PosterPage() {
  return (
    <main>
      <h1>Give blood. Save three.</h1>
      <p className="big">Sunday, Town Hall. Print this page and hang it up.</p>
      <nav>
        <Link href="/">Home</Link>
        <Link href="/groups">Blood groups</Link>
        <Link href="/questions">Questions</Link>
        <Link href="/poster">Poster</Link>
      </nav>
    </main>
  );
}
