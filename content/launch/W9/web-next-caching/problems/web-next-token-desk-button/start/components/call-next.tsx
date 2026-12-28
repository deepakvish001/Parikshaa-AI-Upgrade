"use client";

export function CallNext() {
  async function press() {
    await fetch("/api/next", { method: "POST" });
  }
  return (
    <p>
      <button onClick={press}>Call the next one</button>
    </p>
  );
}
