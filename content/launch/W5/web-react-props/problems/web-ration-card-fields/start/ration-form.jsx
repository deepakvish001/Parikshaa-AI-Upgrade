import { useState } from "react";
import Field from "./field";

// Given. Look at the five <Field … /> tags: each one brings other props.
export default function RationForm() {
  const [slip, setSlip] = useState("Nothing handed in yet");

  function handIn(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSlip(`Handed in: ${data.get("head")}, card ${data.get("card")}, ${data.get("people")} people`);
  }

  return (
    <form className="card" onSubmit={handIn}>
      <header>
        <h1>Ration card</h1>
        <p>Form for a change of address</p>
      </header>
      <div className="paper">
        <Field label="Head of the family" hint="As on the old card."
          id="head" name="head" placeholder="Full name" autoComplete="name" required />
        <Field label="Mobile number" hint="10 digits, without +91."
          id="mobile" name="mobile" type="tel" inputMode="numeric" maxLength={10} placeholder="98xxxxxx10" />
        <Field label="Card number" hint="Two letters and eight digits, on the first page."
          id="card" name="card" className="code" maxLength={10} required />
        <Field label="People in the family" hint="Children count too."
          id="people" name="people" className="short" type="number" min={1} max={15} defaultValue={4} />
        <Field label="Ration shop" hint="Filled in by the office."
          id="shop" name="shop" defaultValue="Shop 118, Wardha Road" readOnly />
        <button type="submit">Hand in</button>
        <p id="slip" role="status">{slip}</p>
      </div>
    </form>
  );
}
