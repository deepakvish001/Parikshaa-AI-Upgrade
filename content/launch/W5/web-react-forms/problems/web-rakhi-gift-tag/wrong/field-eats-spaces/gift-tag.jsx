import { useState } from "react";
import Rakhi from "./rakhi";

export default function GiftTag() {
  const [name, setName] = useState("");
  const shown = name.trim() === "" ? "My brother" : name;

  return (
    <div className="desk">
      <div className="ask">
        <label htmlFor="name">Name on the tag</label>
        <div className="row">
          <input id="name" type="text" autoComplete="off" value={name} onChange={(event) => setName(event.target.value.trim())} />
          <button type="button" onClick={() => setName("")}>Clear</button>
        </div>
      </div>
      <div className="tag">
        <Rakhi />
        <p className="for">For</p>
        <p className="who" id="tag-name">{shown}</p>
        <p className="wish">Happy Raksha Bandhan</p>
      </div>
    </div>
  );
}
