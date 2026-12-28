import { useState } from "react";
import ReservedList from "./reserved-list";

export default function Finder() {
  const [text, setText] = useState("");

  // Ask findBooks (server.ts) for the text, show the books, and let the reader reserve one.
  // style.css has the classes title, writer and tag for the parts of an option.
  return (
    <>
      <div className="finder">
        <label htmlFor="book">Title or writer</label>
        <input id="book" autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} />
        <p role="status">Type a title or a writer</p>
      </div>
      <ReservedList books={[]} />
    </>
  );
}
