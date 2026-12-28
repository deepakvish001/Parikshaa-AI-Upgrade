import Link from "next/link";

export const metadata = { title: "Questions" };

export default function QuestionsPage() {
  return (
    <main>
      <h1>Questions</h1>
      <p>Does it hurt? For one second. How often may I give? Every three months.</p>
      <nav>
        <Link href="/">Home</Link>
        <Link href="/groups">Blood groups</Link>
        <Link href="/questions">Questions</Link>
        <Link href="/poster">Poster</Link>
      </nav>
    </main>
  );
}
