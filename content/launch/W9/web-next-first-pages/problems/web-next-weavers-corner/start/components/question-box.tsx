"use client";

import { useState } from "react";

export default function QuestionBox() {
  const [question, setQuestion] = useState("");

  return (
    <div className="question">
      <label htmlFor="question">Question for the weavers</label>
      <input id="question" value={question} onChange={(event) => setQuestion(event.target.value)} />
    </div>
  );
}
