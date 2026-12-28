import { useSyncExternalStore } from "react";
import { practiceLine } from "./server";

export default function PracticeLine() {
  const { sent, answered } = useSyncExternalStore(practiceLine.watch, practiceLine.counts);
  return (
    <aside className="line" aria-label="Practice line">
      <h2>Practice line</h2>
      <p>Not part of the page. It holds each answer of the office until you let it through.</p>
      <div>
        <button type="button" onClick={() => practiceLine.letThrough()}>Let the answer through</button>
        <span id="sent">Requests: {sent}</span>
        <span id="answered">Answers: {answered}</span>
      </div>
    </aside>
  );
}
