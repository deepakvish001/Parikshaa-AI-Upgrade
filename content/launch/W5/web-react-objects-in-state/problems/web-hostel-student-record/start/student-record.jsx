import Field from "./field";
import { letterTo, student } from "./student";

export default function StudentRecord() {
  // Your code: the fields change the draft, Save and Put back do what they say.
  const saved = student;
  const draft = student;

  return (
    <div className="desk">
      <section className="draft">
        <h2>Draft</h2>
        <Field label="Room" value={draft.room} onText={() => {}} />
        <div className="two">
          <Field label="Guardian" value={draft.guardian.name} onText={() => {}} />
          <Field label="Phone" value={draft.guardian.phone} onText={() => {}} />
          <Field label="City" value={draft.guardian.address.city} onText={() => {}} />
          <Field label="PIN code" value={draft.guardian.address.pin} onText={() => {}} />
        </div>
        <p className="letter"><strong>Letters go to</strong> <span id="letter">{letterTo(draft)}</span></p>
        <div className="buttons">
          <button type="button" className="main">Save</button>
          <button type="button">Put back</button>
        </div>
      </section>
      <section className="saved" id="saved">
        <h2>Saved record</h2>
        <dl>
          <div><dt>Student</dt><dd>{saved.name}</dd></div>
          <div><dt>Room</dt><dd>{saved.room}</dd></div>
          <div><dt>Phone of the guardian</dt><dd>{saved.guardian.phone}</dd></div>
          <div><dt>Letters go to</dt><dd>{letterTo(saved)}</dd></div>
        </dl>
      </section>
    </div>
  );
}
