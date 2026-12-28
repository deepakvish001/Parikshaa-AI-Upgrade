import { useSyncExternalStore } from "react";
import { practiceLine } from "./server";

export default function PracticeLine() {
  const waiting = useSyncExternalStore(practiceLine.watch, practiceLine.waiting);
  return (
    <aside className="line" aria-label="Practice line">
      <h2>Practice line</h2>
      <p>Not part of the page. It holds each pledge until you say how it ends.</p>
      <p id="line">{waiting}</p>
      <div>
        <button type="button" onClick={() => practiceLine.end("oldest", "save")}>Save the oldest</button>
        <button type="button" onClick={() => practiceLine.end("newest", "save")}>Save the newest</button>
        <button type="button" onClick={() => practiceLine.end("oldest", "fail")}>Fail the oldest</button>
        <button type="button" onClick={() => practiceLine.end("newest", "fail")}>Fail the newest</button>
      </div>
    </aside>
  );
}
