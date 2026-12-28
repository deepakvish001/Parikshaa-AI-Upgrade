import Link from "next/link";
import { listDonors } from "@/lib/donors";
import { putOnList } from "./actions";

export const dynamic = "force-dynamic";

export default async function Page() {
  const donors = await listDonors();
  return (
    <main>
      <h1>Donors of the day</h1>
      <p className="note">
        18 to 65 years old, 45 kg or more. <Link href="/tablet">The old tablet&apos;s form</Link>
      </p>
      <ul className="rows">
        {donors.map((donor) => (
          <li key={donor.id}>{`${donor.name}, ${donor.age} years, ${donor.weight} kg`}</li>
        ))}
      </ul>
      <form className="card" action={putOnList}>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" required />
        </div>
        <div className="field">
          <label htmlFor="age">Age</label>
          <input id="age" name="age" type="number" min="18" max="65" required />
        </div>
        <div className="field">
          <label htmlFor="weight">Weight in kg</label>
          <input id="weight" name="weight" type="number" min="45" step="any" required />
        </div>
        <button>Put on the list</button>
      </form>
    </main>
  );
}
