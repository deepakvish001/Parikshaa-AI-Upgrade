import { useState } from "react";

const start = { name: "", pilgrims: "2", room: "Fan room", arrival: "Morning", ground: false, blankets: false };

export default function RoomForm() {
  const [form, setForm] = useState(start);

  function change(event) {
    const { name, type, value, checked } = event.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  const slip = [form.name, form.pilgrims === "1" ? "1 pilgrim" : `${form.pilgrims} pilgrims`, form.room, form.arrival];
  if (form.ground) slip.push("ground floor");
  if (form.blankets) slip.push("extra blankets");
  const ready = form.name !== "" && form.pilgrims !== "";

  return (
    <form className="request" onSubmit={(event) => event.preventDefault()}>
      <div className="pair">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" autoComplete="off" value={form.name} onChange={change} />
        </div>
        <div className="field">
          <label htmlFor="pilgrims">Pilgrims</label>
          <input id="pilgrims" name="pilgrims" type="number" min="1" value={form.pilgrims} onChange={change} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="room">Room</label>
        <select id="room" name="room" value={form.room} onChange={change}>
          <option>Shared hall</option>
          <option>Fan room</option>
          <option>Cooler room</option>
        </select>
      </div>
      <fieldset>
        <legend>Arrival</legend>
        <div className="choices">
          <label className="choice">
            <input type="radio" name="arrival" value="Morning" defaultChecked={form.arrival === "Morning"} onChange={change} /> Morning
          </label>
          <label className="choice">
            <input type="radio" name="arrival" value="Evening" defaultChecked={form.arrival === "Evening"} onChange={change} /> Evening
          </label>
        </div>
      </fieldset>
      <fieldset>
        <legend>We also need</legend>
        <div className="choices">
          <label className="choice">
            <input type="checkbox" name="ground" checked={form.ground} onChange={change} /> Ground floor
          </label>
          <label className="choice">
            <input type="checkbox" name="blankets" checked={form.blankets} onChange={change} /> Extra blankets
          </label>
        </div>
      </fieldset>
      <p className="slip" id="slip" aria-live="polite">{ready ? slip.join(", ") : "Write the name and the pilgrims"}</p>
      <button type="button" onClick={() => setForm(start)}>Start again</button>
    </form>
  );
}
