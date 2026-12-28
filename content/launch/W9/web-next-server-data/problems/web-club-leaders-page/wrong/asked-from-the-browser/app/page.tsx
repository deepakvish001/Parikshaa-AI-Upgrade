"use client";

import { useEffect, useState } from "react";
import type { Leader } from "@/lib/leaders";

export default function Page() {
  const [leaders, setLeaders] = useState<Leader[]>([]);
  useEffect(() => {
    fetch("/api/leaders")
      .then((answer) => answer.json())
      .then(setLeaders);
  }, []);

  return (
    <main>
      <h1>Our trek leaders</h1>
      <ul>
        {leaders.map((leader) => (
          <li key={leader.name}>
            {leader.name} ({leader.village}), {leader.treks} treks
          </li>
        ))}
      </ul>
    </main>
  );
}
