import { useEffect, useState } from "react";

const sizes = ["small", "normal", "large"];
const names = { small: "Small", normal: "Normal", large: "Large" };

/** What was kept, or normal when there is nothing or a word we do not know. */
function keptSize() {
  const kept = localStorage.getItem("book-size");
  return sizes.includes(kept) ? kept : "normal";
}

export default function SongBook() {
  // The functions run once, for the first draw of each new book.
  const [size, setSize] = useState(keptSize);
  const [night, setNight] = useState(() => localStorage.getItem("book-night") === "true");

  useEffect(() => {
    localStorage.setItem("book-size", size);
    localStorage.setItem("book-night", String(night));
  }, [size, night]);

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
