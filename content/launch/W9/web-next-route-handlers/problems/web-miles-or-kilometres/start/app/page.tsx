import { TREKS, inUnit } from "@/lib/treks";
import { unitForVisitor } from "@/lib/unit";
import { choose } from "./actions";

export default async function Page() {
  const unit = await unitForVisitor();
  return (
    <main>
      <h1>How far is it?</h1>
      <ul>
        {TREKS.map((trek) => (
          <li key={trek.name}>
            {trek.name}: {inUnit(trek.km, unit)}
          </li>
        ))}
      </ul>
      <form action={choose}>
        <button name="unit" value="km">
          Kilometres
        </button>{" "}
        <button name="unit" value="mi">
          Miles
        </button>
      </form>
    </main>
  );
}
