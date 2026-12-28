"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function DyeFinder() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [name, setName] = useState(params.get("q") ?? "");
  const [source, setSource] = useState(params.get("source") ?? "");

  function addressOf(q: string, from: string): string {
    const next = new URLSearchParams();
    if (q !== "") next.set("q", q);
    if (from !== "") next.set("source", from);
    return next.size === 0 ? pathname : `${pathname}?${next}`;
  }

  function changeName(value: string) {
    setName(value);
    router.replace(addressOf(value, source));
  }

  function changeSource(value: string) {
    setSource(value);
    router.push(addressOf(name, value));
  }

  return (
    <div className="finder">
      <label>
        Dye name
        <input value={name} onChange={(event) => changeName(event.target.value)} />
      </label>
      <label>
        Source
        <select value={source} onChange={(event) => changeSource(event.target.value)}>
          <option value="">All</option>
          <option value="plant">Plant</option>
          <option value="mineral">Mineral</option>
          <option value="insect">Insect</option>
        </select>
      </label>
    </div>
  );
}
