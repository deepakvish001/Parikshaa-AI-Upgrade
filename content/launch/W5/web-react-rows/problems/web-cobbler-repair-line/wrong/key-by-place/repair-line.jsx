import PairCard from "./pair-card";

export default function RepairLine({ pairs }) {
  if (pairs.length === 0) {
    return <p className="empty">No pair is waiting</p>;
  }

  return (
    <ol className="line">
      {pairs.map((pair, index) => (
        <li key={index}>
          <PairCard pair={pair} />
        </li>
      ))}
    </ol>
  );
}
