"use client";

export default function Problem({ reset }: { error: Error; reset: () => void }) {
  return <button onClick={reset}>Again</button>;
}
