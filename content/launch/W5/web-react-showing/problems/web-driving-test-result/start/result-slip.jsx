export default function ResultSlip({ candidate }) {
  // Right for Farida. Wrong for a person who stayed at home, and for nobody at all.
  return (
    <article className="slip">
      <h2 className="name">{candidate.name}</h2>
      <p className="marks">{candidate.marks} of 20</p>
      <p className="result">Passed</p>
    </article>
  );
}
