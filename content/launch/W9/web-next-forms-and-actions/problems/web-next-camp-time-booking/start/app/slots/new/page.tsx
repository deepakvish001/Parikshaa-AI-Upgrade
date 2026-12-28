import Link from "next/link";
import { book } from "@/app/actions";

export default function NewSlotPage() {
  return (
    <main>
      <h1>Book a time</h1>
      <form className="card" action={book}>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" />
        </div>
        <div className="field">
          <label htmlFor="time">Time</label>
          <select id="time" name="time">
            <option>10:00</option>
            <option>10:30</option>
            <option>11:00</option>
          </select>
        </div>
        <button>Book</button>
      </form>
      <Link href="/">Home</Link>
    </main>
  );
}
