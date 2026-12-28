import Link from "next/link";
import QuestionBox from "@/components/question-box";

export default function WeaversPage() {
  return (
    <>
      <nav className="corner-nav" aria-label="Weavers' corner">
        <Link href="/weavers">The weavers</Link>
        <Link href="/weavers/dyes">Dyes</Link>
        <Link href="/weavers/looms">Looms</Link>
      </nav>
      <QuestionBox />
      <main>
        <h1>The weavers</h1>
        <ul className="list">
          <li>Meena Bawne: Paithani borders, 22 years at the loom</li>
          <li>Yusuf Ansari: Banarasi brocade, third in his family</li>
          <li>Lakhmi Das: Assam eri silk, teaches at her village school</li>
        </ul>
      </main>
    </>
  );
}
