import PairCard from "./pair-card";

export default function RepairLine({ pairs }) {
  return (
    <ol className="line">
      {pairs.map((pair) => (
        <li key={pair.id}>
          <PairCard pair={pair} />
        </li>
      ))}
    </ol>
  );
}
