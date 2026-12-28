export default function RoomForm() {
  // Your code: keep what is chosen, for all the fields.

  return (
    <form className="request" onSubmit={(event) => event.preventDefault()}>
      <div className="pair">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" autoComplete="off" />
        </div>
        <div className="field">
          <label htmlFor="pilgrims">Pilgrims</label>
          <input id="pilgrims" name="pilgrims" type="number" min="1" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="room">Room</label>
        <select id="room" name="room">
          <option>Shared hall</option>
          <option>Fan room</option>
          <option>Cooler room</option>
        </select>
      </div>
      <fieldset>
        <legend>Arrival</legend>
        <div className="choices">
          <label className="choice">
            <input type="radio" name="arrival" value="Morning" /> Morning
          </label>
          <label className="choice">
            <input type="radio" name="arrival" value="Evening" /> Evening
          </label>
        </div>
      </fieldset>
      <fieldset>
        <legend>We also need</legend>
        <div className="choices">
          <label className="choice">
            <input type="checkbox" name="ground" /> Ground floor
          </label>
          <label className="choice">
            <input type="checkbox" name="blankets" /> Extra blankets
          </label>
        </div>
      </fieldset>
      <p className="slip" id="slip" aria-live="polite">Write the name and the pilgrims</p>
      <button type="button">Start again</button>
    </form>
  );
}
