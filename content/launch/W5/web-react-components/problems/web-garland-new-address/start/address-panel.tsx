/** The panel with a form of its own. It does nothing yet, and nobody shows it. */
export default function AddressPanel() {
  return (
    <div className="panel">
      <h2>New address</h2>
      <form>
        <label>
          Address
          <input autoComplete="off" />
        </label>
        <div className="buttons">
          <button className="main">Add address</button>
          <button type="button">Close</button>
        </div>
      </form>
    </div>
  );
}
