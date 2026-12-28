export default function Field({ label, hint, ...rest }) {
  return (
    <div className="field">
      <label htmlFor={rest.id}>{label}</label>
      <input className="box" {...rest} />
      <p className="hint">{hint}</p>
    </div>
  );
}
