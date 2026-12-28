import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Today in Nadipur</h1>
      <ul className="cards">
        <li className="card">
          <h2>
            <Link href="/winter-mela">An evening at the winter mela</Link>
          </h2>
          <p>Four pictures from the ground behind Station Road.</p>
        </li>
        <li className="card">
          <h2>The reading room opens at seven</h2>
          <p>One hour earlier until the exams are over.</p>
        </li>
      </ul>
    </main>
  );
}
