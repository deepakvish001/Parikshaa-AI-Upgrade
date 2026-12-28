import { readFile } from "node:fs/promises";
import { join } from "node:path";

export default async function Page() {
  const text = await readFile(join(process.cwd(), "lib", "register.txt"), "utf8");
  const treks = text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "" && !line.startsWith("#"))
    .map((line) => {
      const [name, days, seats] = line.split("|").map((part) => part.trim());
      return { name, days, seats: Number(seats) };
    });

  return (
    <main>
      <h1>Winter treks</h1>
      <p>{treks.length} treks in the register</p>
      <ul>
        {treks.map((trek) => (
          <li key={trek.name}>
            {trek.name}: {trek.days} days, {trek.seats === 0 ? "full" : `${trek.seats} seats`}
          </li>
        ))}
      </ul>
    </main>
  );
}
