"use client";

import { useEffect, useState } from "react";

/** The board with the yellow letters. It asks the site and shows what it understands. */
export function GateBoard() {
  const [text, setText] = useState("…");
  useEffect(() => {
    fetch("/api/next-trek")
      .then((answer) => (answer.headers.get("content-type")?.startsWith("application/json") ? answer.json() : null))
      .then((trek) => setText(trek?.name ? `${trek.name}, ${trek.day}, ${trek.seats} seats` : "NO SIGNAL"))
      .catch(() => setText("NO SIGNAL"));
  }, []);
  return <div className="led">{text}</div>;
}
