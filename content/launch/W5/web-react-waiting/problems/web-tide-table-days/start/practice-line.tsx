import { useSyncExternalStore } from "react";
import { practiceLine } from "./server";

export default function PracticeLine() {
  const { sent, delivered } = useSyncExternalStore(practiceLine.watch, practiceLine.counts);
  return (
    <aside className="line" aria-label="Practice line">
      <h2>Practice line</h2>
      <p>Not part of the page. It holds each answer of the harbour until you let it through.</p>
      <ul>
        <li id="sent">Requests: {sent}</li>
        <li id="delivered">Answers let through: {delivered}</li>
      </ul>
      <button type="button" onClick={() => practiceLine.letThrough("oldest")}>Let the oldest through</button>
      <button type="button" onClick={() => practiceLine.letThrough("newest")}>Let the newest through</button>
    </aside>
  );
}
