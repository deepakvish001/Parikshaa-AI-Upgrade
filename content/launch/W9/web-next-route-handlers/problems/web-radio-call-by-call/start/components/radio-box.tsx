"use client";

import { useEffect, useState } from "react";

interface Line {
  team?: string;
  text?: string;
  error?: string;
}

/** Reads /api/radio line by line and shows each call as soon as its line is whole. */
export function RadioBox() {
  const [lines, setLines] = useState<Line[]>([]);
  useEffect(() => {
    const leave = new AbortController();
    async function listen() {
      const answer = await fetch("/api/radio", { signal: leave.signal });
      if (!answer.headers.get("content-type")?.startsWith("application/x-ndjson")) return setLines([{ error: "This is not a list of lines" }]);
      const reader = answer.body!.pipeThrough(new TextDecoderStream()).getReader();
      let rest = "";
      for (let part = await reader.read(); !part.done; part = await reader.read()) {
        const pieces = (rest + part.value).split("\n");
        rest = pieces.pop()!;
        const whole = pieces.filter((piece) => piece !== "").map((piece) => JSON.parse(piece) as Line);
        setLines((old) => [...old, ...whole]);
      }
    }
    listen().catch(() => null);
    return () => leave.abort();
  }, []);
  return (
    <ul aria-live="polite">
      {lines.map((line, i) => (
        <li key={i}>{line.error ?? `${line.team}: ${line.text}`}</li>
      ))}
    </ul>
  );
}
