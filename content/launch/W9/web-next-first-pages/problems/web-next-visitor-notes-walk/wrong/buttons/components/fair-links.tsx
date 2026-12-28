"use client";

import { useRouter } from "next/navigation";

export default function FairLinks() {
  const router = useRouter();

  return (
    <nav className="site-nav" aria-label="Site">
      <button onClick={() => router.push("/")}>Home</button>
      <button onClick={() => router.push("/halls")}>Halls</button>
      <button onClick={() => router.push("/timings")}>Timings</button>
      <a href="/price-list.txt">Price list</a>
    </nav>
  );
}
