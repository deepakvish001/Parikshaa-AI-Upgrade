import { useState } from "react";
import { createRoot } from "react-dom/client";
import SlipForm from "./slip-form";

const places = ["Main gate", "Food stalls", "Giant wheel", "Office"];
const limit = 60;

function lettersLeft(text) {
  const left = limit - text.length;
  if (left < 0) return `${-left} too many`;
  return left === 1 ? "1 letter left" : `${left} letters left`;
}

function Desk() {
  const [text, setText] = useState("");
  const [place, setPlace] = useState(places[0]);

  function fill(newText, newPlace) {
    setText(newText);
    setPlace(newPlace);
  }

  return (
    <div className="desk">
      <div className="work">
        <SlipForm
          text={text}
          place={place}
          places={places}
          onText={(next) => setText(String(next))}
          onPlace={(next) => setPlace(String(next))}
        />
        <div className="ready">
          <button type="button" onClick={() => fill("A lost child is waiting.", "Office")}>Lost child</button>
          <button type="button" onClick={() => fill("", places[0])}>New slip</button>
        </div>
      </div>
      <section className="slip" aria-labelledby="slip-title">
        <h2 id="slip-title">Slip for Kamla</h2>
        <p id="where">{place}</p>
        <p id="words">{text === "" ? "Nothing to read yet" : text}</p>
        <p id="left">{lettersLeft(text)}</p>
      </section>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<Desk />);
