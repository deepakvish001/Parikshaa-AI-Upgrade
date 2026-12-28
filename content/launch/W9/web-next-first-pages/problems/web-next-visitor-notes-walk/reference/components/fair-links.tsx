import Link from "next/link";

export default function FairLinks() {
  return (
    <nav className="site-nav" aria-label="Site">
      <Link href="/">Home</Link>
      <Link href="/halls">Halls</Link>
      <Link href="/timings">Timings</Link>
      <a href="/price-list.txt">Price list</a>
    </nav>
  );
}
