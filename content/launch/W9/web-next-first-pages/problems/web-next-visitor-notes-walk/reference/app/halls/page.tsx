import Link from "next/link";

export default function HallsPage() {
  return (
    <main>
      <h1>Halls</h1>
      <ul className="list">
        <li>
          <Link href="/halls/silk">Silk hall</Link>: sarees and stoles, 14 stalls
        </li>
        <li>Cotton hall: dhotis, towels and yardage, 31 stalls</li>
        <li>Wool hall: shawls and rugs, 15 stalls</li>
      </ul>
    </main>
  );
}
