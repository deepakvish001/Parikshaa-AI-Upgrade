import { useRef, useState } from "react";

function Person({ number, person, onChange, onRemove }) {
  const id = `person-${number}`;
  return (
    <fieldset className="person">
      <legend>Person {number}</legend>
      <div className="pair">
        <div>
          <label htmlFor={`${id}-name`}>Name</label>
          <input id={`${id}-name`} type="text" autoComplete="off" autoFocus={person.added} value={person.name} onChange={(event) => onChange({ ...person, name: event.target.value })} />
        </div>
        <div>
          <label htmlFor={`${id}-age`}>Age</label>
          <input id={`${id}-age`} type="number" min="0" value={person.age} onChange={(event) => onChange({ ...person, age: event.target.value })} />
        </div>
      </div>
      <button type="button" className="remove" aria-label={`Remove person ${number}`} onClick={onRemove}>Remove</button>
    </fieldset>
  );
}

export default function PeopleGroup({ title }) {
  const [people, setPeople] = useState([{ key: 1, name: "", age: "", added: false }]);
  const nextKey = useRef(2);
  const addButton = useRef(null);

  function add() {
    setPeople([...people, { key: nextKey.current++, name: "", age: "", added: true }]);
  }

  function remove(key) {
    setPeople(people.filter((person) => person.key !== key));
    addButton.current.focus();
  }

  const count = people.length === 1 ? "1 person" : `${people.length} people`;

  return (
    <fieldset className="people">
      <legend>{title}</legend>
      <p className="count" aria-live="polite">{people.length === 0 ? "Nobody yet" : count}</p>
      {people.map((person, i) => (
        <Person
          key={person.key}
          number={i + 1}
          person={person}
          onChange={(next) => setPeople(people.map((old) => (old.key === next.key ? next : old)))}
          onRemove={() => remove(person.key)}
        />
      ))}
      <button type="button" className="add" ref={addButton} onClick={add}>Add a person</button>
    </fieldset>
  );
}
