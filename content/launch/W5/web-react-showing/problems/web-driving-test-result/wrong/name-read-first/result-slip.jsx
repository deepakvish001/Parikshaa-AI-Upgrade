export default function ResultSlip({ candidate }) {
  const { name, came, marks } = candidate;
  if (!candidate) return null;

  if (!came) {
    return (
      <article className="slip">
        <h2 className="name">{name}</h2>
        <p className="result">Absent</p>
      </article>
    );
  }

  return (
    <article className="slip">
      <h2 className="name">{name}</h2>
      <p className="marks">{marks} of 20</p>
      <p className="result">{marks >= 12 ? "Passed" : "Failed"}</p>
    </article>
  );
}
