"use client";

import { startTransition, useOptimistic } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function DyeFinder() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  // What the address says. While a new address is on its way, what the visitor has just entered.
  const [name, setName] = useOptimistic(params.get("q") ?? "");
  const [source, setSource] = useOptimistic(params.get("source") ?? "");

  function addressOf(q: string, from: string): string {
    const next = new URLSearchParams(params);
    if (q !== "") next.set("q", q);
    else next.delete("q");
    if (from !== "") next.set("source", from);
    else next.delete("source");
    return next.size === 0 ? pathname : `${pathname}?${next}`;
  }

  function changeName(value: string) {
    startTransition(() => {
      setName(value);
      router.replace(addressOf(value, source));
    });
  }

  function changeSource(value: string) {
    startTransition(() => {
      setSource(value);
      router.push(addressOf(name, value));
    });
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
