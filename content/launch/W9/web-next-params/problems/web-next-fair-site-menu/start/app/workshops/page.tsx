import Link from "next/link";

export default function WorkshopsPage() {
  return (
    <main>
      <h1>Workshops</h1>
      <ul className="list">
        <li>
          <Link href="/workshops/block-printing">Print a scarf with wooden blocks</Link>
        </li>
        <li>
          <Link href="/workshops/spinning">Spin yarn on a charkha</Link>
        </li>
      </ul>
    </main>
  );
}
