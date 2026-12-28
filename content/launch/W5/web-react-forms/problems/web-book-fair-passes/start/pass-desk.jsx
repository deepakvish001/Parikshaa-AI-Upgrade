export default function PassDesk() {
  // Your code: make a pass from the form, and get the form ready for the next visitor.

  return (
    <div className="desk">
      <form className="order">
        <div className="field">
          <label htmlFor="visitor">Visitor</label>
          <input id="visitor" name="visitor" type="text" autoComplete="off" required />
        </div>
        <div className="field">
          <label htmlFor="city">City</label>
          <input id="city" name="city" type="text" autoComplete="off" />
        </div>
        <div className="field">
          <label htmlFor="day">Day</label>
          <select id="day" name="day">
            <option>Friday</option>
            <option>Saturday</option>
            <option>Sunday</option>
          </select>
        </div>
        <div className="buttons">
          <button className="main">Make the pass</button>
          <button className="plain" type="button">Reset</button>
        </div>
      </form>
      <section className="made">
        <h2>Passes made</h2>
        <p className="count" id="count" aria-live="polite">No passes yet</p>
        <ol className="passes" id="passes"></ol>
      </section>
    </div>
  );
}
