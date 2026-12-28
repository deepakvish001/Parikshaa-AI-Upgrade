function Person({ number }) {
  return (
    <fieldset className="person">
      <legend>Person {number}</legend>
      <div className="pair">
        <div>
          <label>Name</label>
          <input type="text" autoComplete="off" />
        </div>
        <div>
          <label>Age</label>
          <input type="number" min="0" />
        </div>
      </div>
      <button type="button" className="remove" aria-label={`Remove person ${number}`}>Remove</button>
    </fieldset>
  );
}

export default function PeopleGroup({ title }) {
  // Your code: as many people as the family needs, each with fields of their own.
  return (
    <fieldset className="people">
      <legend>{title}</legend>
      <p className="count" aria-live="polite">1 person</p>
      <Person number={1} />
      <button type="button" className="add">Add a person</button>
    </fieldset>
  );
}
