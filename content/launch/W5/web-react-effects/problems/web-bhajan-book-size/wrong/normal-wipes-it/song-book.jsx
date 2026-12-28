import { useEffect, useState } from "react";

const sizes = ["small", "normal", "large"];
const names = { small: "Small", normal: "Normal", large: "Large" };

export default function SongBook() {
  const [size, setSize] = useState("normal");
  const [night, setNight] = useState(false);

  useEffect(() => {
    localStorage.setItem("book-size", size);
    localStorage.setItem("book-night", String(night));
  }, [size, night]);

  useEffect(() => {
    const kept = localStorage.getItem("book-size");
    if (sizes.includes(kept)) setSize(kept);
    setNight(localStorage.getItem("book-night") === "true");
  }, []);

  return (
    <section>
      <h1>Bhajan book</h1>
      <div className="tools">
        <div className="sizes" role="group" aria-label="Text size">
          {sizes.map((name) => (
            <button key={name} type="button" aria-pressed={size === name} onClick={() => setSize(name)}>{names[name]}</button>
          ))}
        </div>
        <label className="tick">
          <input type="checkbox" checked={night} onChange={(event) => setNight(event.target.checked)} /> Night page
        </label>
      </div>
      <article id="song" className={`song ${size}${night ? " night" : ""}`} lang="hi-Latn">
        <h2>Diya aangan me</h2>
        <p>{`Diya jala do aangan me,
raat chali hai dheere,
man ki baat sunaye paani
nadi ke teere teere.`}</p>
        <p>{`Do roti me teen ka hissa,
ghar ban jaaye mela,
sur se sur milta jaaye
koi na rahe akela.`}</p>
      </article>
    </section>
  );
}
