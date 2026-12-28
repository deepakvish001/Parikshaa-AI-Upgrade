import { useState } from "react";
import NameField from "./name-field";
import NameList from "./name-list";
import type { Person } from "./people";

export default function PhoneBook() {
  const [text, setText] = useState("");
  const [pad, setPad] = useState<readonly Person[]>([]);

  function note(person: Person) {
    if (!pad.includes(person)) setPad([...pad, person]);
  }

  return (
    <div className="book">
      <div className="look">
        <NameField value={text} onText={setText} />
        <div id="results">
          <NameList text={text} onNote={note} />
        </div>
      </div>
      <section className="pad" aria-labelledby="pad-title">
        <h2 id="pad-title">My note pad</h2>
        {pad.length === 0 ? (
          <p>Nothing noted yet</p>
        ) : (
          <ul id="pad">
            {pad.map((person) => (
              <li key={person.number}>{person.name} <span className="number">{person.number}</span></li>
            ))}
          </ul>
        )}
        <button type="button" onClick={() => setPad([])}>Rub all out</button>
      </section>
    </div>
  );
}
