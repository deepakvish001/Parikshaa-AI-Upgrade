import Layout from "./layout";

export default function CandidateDesk({ candidate, seat, onCall }) {
  return (
    <Layout candidate={candidate} seat={seat} onCall={onCall}>
      <p>Physics, 60 questions, 3 hours.</p>
      <label>
        Rough work
        <textarea />
      </label>
    </Layout>
  );
}
