import { useState } from "react";

function FieldDetails() {
  const [crop, setCrop] = useState("");
  const [reading, setReading] = useState("");

  return (
    <div className="details">
      <label htmlFor="crop">Crop</label>
      <input id="crop" value={crop} onChange={(event) => setCrop(event.target.value)} />
      <label htmlFor="reading">Meter reading now</label>
      <input id="reading" inputMode="numeric" value={reading} onChange={(event) => setReading(event.target.value)} />
    </div>
  );
}

export default function PumpSlot({ isOpen }) {
  // Your code: the form breaks when the pump opens, and the crop is forgotten.
  if (!isOpen) {
    return <p className="closed">The pump is closed</p>;
  }

  const [name, setName] = useState("");
  const [hours, setHours] = useState(1);
  const [showDetails, setShowDetails] = useState(false);

  return (
    <form className="slot" onSubmit={(event) => event.preventDefault()}>
      <label htmlFor="name">Your name</label>
      <input id="name" value={name} onChange={(event) => setName(event.target.value)} />
      <label htmlFor="hours">Hours of water</label>
      <select id="hours" value={hours} onChange={(event) => setHours(Number(event.target.value))}>
        <option>1</option>
        <option>2</option>
        <option>3</option>
        <option>4</option>
      </select>
      <button type="button" aria-expanded={showDetails} onClick={() => setShowDetails(!showDetails)}>Field details</button>
      {showDetails && <FieldDetails />}
      <p id="cost" aria-live="polite">To pay: ₹{hours * 40}</p>
    </form>
  );
}
