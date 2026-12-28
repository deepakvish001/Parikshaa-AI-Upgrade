import { memo, useCallback, useDeferredValue, useState } from "react";
import NameField from "./name-field";
import NameList from "./name-list";
import type { Person } from "./people";

// Draws again only for another text or another function.
const Names = memo(NameList);

export default function PhoneBook() {
  const [text, setText] = useState("");
  const [pad, setPad] = useState<readonly Person[]>([]);
  // The field runs ahead; the list follows as soon as the page has a free moment.
  const listText = useDeferredValue(text);

  // One function for good: it is handed the pad of that moment, so it never holds an old one.
  const note = useCallback((person: Person) => {
    setPad((now) => (now.includes(person) ? now : [...now, person]));
  }, []);

  return (
    <div className="book">
      <div className="look">
        <NameField value={text} onText={setText} />
        <div id="results" aria-busy={text !== listText}>
          <Names text={listText} onNote={note} />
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
