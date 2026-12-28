"use client";

export function TrekList({ text }: { text: string }) {
  const treks = text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "" && !line.startsWith("#"))
    .map((line) => line.split("|").map((part) => part.trim()));
  return (
    <>
      <p>{treks.length} treks in the register</p>
      <ul>
        {treks.map(([name, days, seats]) => (
          <li key={name}>
            {name}: {days} days, {seats === "0" ? "full" : `${seats} seats`}
          </li>
        ))}
      </ul>
    </>
  );
}
