import Link from "next/link";

export const metadata = { title: "Blood groups · Raktdaan Camp" };

export default function GroupsPage() {
  return (
    <main>
      <h1>Who can give to whom</h1>
      <p>O- can be given to everybody. AB+ can take from everybody.</p>
      <nav>
        <Link href="/">Home</Link>
        <Link href="/groups">Blood groups</Link>
        <Link href="/questions">Questions</Link>
        <Link href="/poster">Poster</Link>
      </nav>
    </main>
  );
}
