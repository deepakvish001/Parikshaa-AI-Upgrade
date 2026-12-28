import { useState } from "react";
import { createRoot } from "react-dom/client";
import CastList from "./cast-list";
import { plays } from "./plays";

function Page() {
  const [play, setPlay] = useState(plays[0]);
  return (
    <>
      <div className="plays">
        {plays.map((one) => (
          <button key={one.title} type="button" aria-pressed={one === play} onClick={() => setPlay(one)}>{one.title}</button>
        ))}
      </div>
      <section className="poster">
        <h2>{play.title}</h2>
        <div id="cast">
          <CastList cast={play.cast} />
        </div>
      </section>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Page />);
