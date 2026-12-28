// One pair of shoes. The note is kept by the field itself.
export default function PairCard({ pair }) {
  return (
    <div className="pair">
      <div>
        <h2 className="pair-name">{pair.name}</h2>
        <p className="pair-job">{pair.job}</p>
      </div>
      <label>
        Note for {pair.name}
        <input type="text" autoComplete="off" />
      </label>
    </div>
  );
}
