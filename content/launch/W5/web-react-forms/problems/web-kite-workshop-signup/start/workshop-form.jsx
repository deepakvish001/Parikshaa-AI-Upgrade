export default function WorkshopForm() {
  // Your code: say what is wrong, at the right moment, and lead the person to it.

  return (
    <form className="signup" noValidate>
      <div className="field">
        <label htmlFor="person">Full name</label>
        <input id="person" name="person" type="text" autoComplete="off" />
        <p className="error" id="person-error"></p>
      </div>
      <div className="field">
        <label htmlFor="phone">Phone</label>
        <input id="phone" name="phone" type="tel" autoComplete="off" />
        <p className="error" id="phone-error"></p>
      </div>
      <div className="field">
        <label htmlFor="batch">Batch</label>
        <select id="batch" name="batch">
          <option value="">Pick one</option>
          <option>Morning</option>
          <option>Evening</option>
        </select>
        <p className="error" id="batch-error"></p>
      </div>
      <button>Join the workshop</button>
      <p className="result" id="result" role="status"></p>
    </form>
  );
}
