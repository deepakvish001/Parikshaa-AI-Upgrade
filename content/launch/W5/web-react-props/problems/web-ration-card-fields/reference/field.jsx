export default function Field({ label, hint, id, className = "", ...rest }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input {...rest} id={id} className={`box ${className}`} />
      <p className="hint">{hint}</p>
    </div>
  );
}
