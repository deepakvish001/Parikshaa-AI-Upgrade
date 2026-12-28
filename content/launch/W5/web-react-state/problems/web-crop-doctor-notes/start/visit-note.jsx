import { useState } from "react";

// The note form. What is typed lives in here.
export default function VisitNote({ farmer }) {
  const [text, setText] = useState("");
  const [sample, setSample] = useState(false);

  return (
    <section className="note">
      <h2>{farmer.name}</h2>
      <p id="field">{farmer.crop} in {farmer.village}, soil moisture {farmer.moisture}%</p>
      <label htmlFor="seen">What the farmer says</label>
      <textarea id="seen" rows="4" value={text} onChange={(event) => setText(event.target.value)} />
      <label className="tick">
        <input type="checkbox" checked={sample} onChange={(event) => setSample(event.target.checked)} /> Ask for a leaf sample
      </label>
    </section>
  );
}
