export default function Field(props) {
  return (
    <div className="field">
      <label htmlFor={props.id}>{props.label}</label>
      <input {...props} className={`box ${props.className ?? ""}`} />
      <p className="hint">{props.hint}</p>
    </div>
  );
}
