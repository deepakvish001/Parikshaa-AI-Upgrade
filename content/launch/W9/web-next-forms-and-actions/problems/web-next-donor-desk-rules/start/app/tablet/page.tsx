import Link from "next/link";
import { putOnList } from "../actions";

// The old tablet at the gate has a form of its own. It checks nothing, and it calls the same action.
export default function TabletPage() {
  return (
    <main>
      <h1>Gate tablet</h1>
      <p className="note">
        <Link href="/">Donors of the day</Link>
      </p>
      <form className="card" action={putOnList}>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" />
        </div>
        <div className="field">
          <label htmlFor="age">Age</label>
          <input id="age" name="age" />
        </div>
        <div className="field">
          <label htmlFor="weight">Weight in kg</label>
          <input id="weight" name="weight" />
        </div>
        <button>Put on the list</button>
      </form>
    </main>
  );
}
