export default function ResultSlip({ candidate }) {
  if (!candidate) return null;

  if (!candidate.marks) {
    return (
      <article className="slip">
        <h2 className="name">{candidate.name}</h2>
        <p className="result">Absent</p>
      </article>
    );
  }

  return (
    <article className="slip">
      <h2 className="name">{candidate.name}</h2>
      <p className="marks">{candidate.marks} of 20</p>
      <p className="result">{candidate.marks >= 12 ? "Passed" : "Failed"}</p>
    </article>
  );
}
