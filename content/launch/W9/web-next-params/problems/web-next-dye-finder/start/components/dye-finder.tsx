"use client";

import { useState } from "react";

export function DyeFinder() {
  const [name, setName] = useState("");
  const [source, setSource] = useState("");

  return (
    <div className="finder">
      <label>
        Dye name
        <input value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <label>
        Source
        <select value={source} onChange={(event) => setSource(event.target.value)}>
          <option value="">All</option>
          <option value="plant">Plant</option>
          <option value="mineral">Mineral</option>
          <option value="insect">Insect</option>
        </select>
      </label>
    </div>
  );
}
