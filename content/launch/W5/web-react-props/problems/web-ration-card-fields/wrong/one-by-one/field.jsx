export default function Field({ label, hint, id, name, type, inputMode, maxLength, placeholder, required, defaultValue, className = "" }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        inputMode={inputMode}
        maxLength={maxLength}
        placeholder={placeholder}
        required={required}
        defaultValue={defaultValue}
        className={`box ${className}`}
      />
      <p className="hint">{hint}</p>
    </div>
  );
}
