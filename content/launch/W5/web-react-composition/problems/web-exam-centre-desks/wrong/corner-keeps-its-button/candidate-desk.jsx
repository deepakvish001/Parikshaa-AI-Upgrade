import Layout from "./layout";

export default function CandidateDesk({ candidate, seat, onCall }) {
  return (
    <Layout
      title={`${candidate}'s desk`}
      badge={<span className="badge">Seat {seat}</span>}
      menu={<p>Paper of {candidate}</p>}
      onCall={onCall}
    >
      <p>Physics, 60 questions, 3 hours.</p>
      <label>
        Rough work
        <textarea />
      </label>
    </Layout>
  );
}
