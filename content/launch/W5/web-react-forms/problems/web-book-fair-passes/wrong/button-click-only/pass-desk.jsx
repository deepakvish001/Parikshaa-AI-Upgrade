import { useState } from "react";

export default function PassDesk() {
  const [passes, setPasses] = useState([]);

  function makePass(event) {
    event.preventDefault();
    const form = event.currentTarget.form;
    if (!form.reportValidity()) return;
    const { visitor, city, day } = Object.fromEntries(new FormData(form));
    setPasses([...passes, `${visitor}, ${city}, ${day}`]);
    form.reset();
    form.elements.visitor.focus();
  }

  return (
    <div className="desk">
      <form className="order">
        <div className="field">
          <label htmlFor="visitor">Visitor</label>
          <input id="visitor" name="visitor" type="text" autoComplete="off" required />
        </div>
        <div className="field">
          <label htmlFor="city">City</label>
          <input id="city" name="city" type="text" autoComplete="off" defaultValue="Nagpur" />
        </div>
        <div className="field">
          <label htmlFor="day">Day</label>
          <select id="day" name="day" defaultValue="Saturday">
            <option>Friday</option>
            <option>Saturday</option>
            <option>Sunday</option>
          </select>
        </div>
        <div className="buttons">
          <button className="main" type="button" onClick={makePass}>Make the pass</button>
          <button className="plain" type="reset">Reset</button>
        </div>
      </form>
      <section className="made">
        <h2>Passes made</h2>
        <p className="count" id="count" aria-live="polite">{passes.length === 0 ? "No passes yet" : passes.length === 1 ? "1 pass" : `${passes.length} passes`}</p>
        <ol className="passes" id="passes">
          {passes.map((pass, i) => <li className="pass" key={i}>{pass}</li>)}
        </ol>
      </section>
    </div>
  );
}
