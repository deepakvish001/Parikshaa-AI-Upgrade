import { useState } from "react";
import Field from "./field";
import { letterTo, student } from "./student";

export default function StudentRecord() {
  const [saved, setSaved] = useState(student);
  const [draft, setDraft] = useState(student);

  // One copy for each level on the way down to the field that changes.
  const change = (part) => setDraft({ ...draft, ...part });
  const changeGuardian = (part) => change({ guardian: { ...draft.guardian, ...part } });
  const changeAddress = (part) => changeGuardian({ address: { ...student.guardian.address, ...part } });

  return (
    <div className="desk">
      <section className="draft">
        <h2>Draft</h2>
        <Field label="Room" value={draft.room} onText={(room) => change({ room })} />
        <div className="two">
          <Field label="Guardian" value={draft.guardian.name} onText={(name) => changeGuardian({ name })} />
          <Field label="Phone" value={draft.guardian.phone} onText={(phone) => changeGuardian({ phone })} />
          <Field label="City" value={draft.guardian.address.city} onText={(city) => changeAddress({ city })} />
          <Field label="PIN code" value={draft.guardian.address.pin} onText={(pin) => changeAddress({ pin })} />
        </div>
        <p className="letter"><strong>Letters go to</strong> <span id="letter">{letterTo(draft)}</span></p>
        <div className="buttons">
          <button type="button" className="main" onClick={() => setSaved(draft)}>Save</button>
          <button type="button" onClick={() => setDraft(saved)}>Put back</button>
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
