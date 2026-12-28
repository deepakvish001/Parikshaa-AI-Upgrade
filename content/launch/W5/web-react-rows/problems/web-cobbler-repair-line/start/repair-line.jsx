import PairCard from "./pair-card";

export default function RepairLine({ pairs }) {
  // Your code: a note must stay with its own pair. And what if nobody is waiting?
  return (
    <ol className="line">
      {pairs.map((pair) => (
        <li>
          <PairCard pair={pair} />
        </li>
      ))}
    </ol>
  );
}
