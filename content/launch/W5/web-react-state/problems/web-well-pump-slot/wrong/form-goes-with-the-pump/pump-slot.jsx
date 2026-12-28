import { useState } from "react";

function FieldDetails({ crop, onCrop }) {
  // Only the reading lives here, so it goes when this part goes.
  const [reading, setReading] = useState("");

  return (
    <div className="details">
      <label htmlFor="crop">Crop</label>
      <input id="crop" value={crop} onChange={(event) => onCrop(event.target.value)} />
      <label htmlFor="reading">Meter reading now</label>
      <input id="reading" inputMode="numeric" value={reading} onChange={(event) => setReading(event.target.value)} />
    </div>
  );
}

function SlotForm() {
  const [name, setName] = useState("");
  const [hours, setHours] = useState(1);
  const [crop, setCrop] = useState("");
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
      {showDetails && <FieldDetails crop={crop} onCrop={setCrop} />}
      <p id="cost" aria-live="polite">To pay: ₹{hours * 40}</p>
    </form>
  );
}

export default function PumpSlot({ isOpen }) {
  return isOpen ? <SlotForm /> : <p className="closed">The pump is closed</p>;
}
