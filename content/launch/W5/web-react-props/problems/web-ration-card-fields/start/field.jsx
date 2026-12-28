export default function Field({ label, hint }) {
  // The input knows nothing yet of what the form wants from it.
  return (
    <div className="field">
      <label>{label}</label>
      <input className="box" />
      <p className="hint">{hint}</p>
    </div>
  );
}
