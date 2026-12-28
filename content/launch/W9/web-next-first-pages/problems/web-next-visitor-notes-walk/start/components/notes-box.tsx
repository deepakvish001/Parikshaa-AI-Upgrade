"use client";

import { useState } from "react";

export default function NotesBox() {
  const [notes, setNotes] = useState("");

  return (
    <div className="notes">
      <label htmlFor="notes">My notes</label>
      <textarea id="notes" value={notes} onChange={(event) => setNotes(event.target.value)} />
    </div>
  );
}
