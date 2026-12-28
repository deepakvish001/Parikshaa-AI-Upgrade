import Link from "next/link";

export default function FairLinks() {
  return (
    <nav className="site-nav" aria-label="Site">
      <Link href="/"><a>Home</a></Link>
      <Link href="/halls"><a>Halls</a></Link>
      <Link href="/timings"><a>Timings</a></Link>
      <a href="/price-list.txt">Price list</a>
    </nav>
  );
}
