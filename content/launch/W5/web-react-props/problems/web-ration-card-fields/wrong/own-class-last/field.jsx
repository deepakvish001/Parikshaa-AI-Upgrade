export default function Field({ label, hint, ...rest }) {
  return (
    <div className="field">
      <label htmlFor={rest.id}>{label}</label>
      <input {...rest} className="box" />
      <p className="hint">{hint}</p>
    </div>
  );
}
