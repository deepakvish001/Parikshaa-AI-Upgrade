/** One field of a step with its label and its error. `onValue` is given the new text. The field's id is its name. */
export default function StepField({ field, value, error, onValue }) {
  const tie = {
    id: field.name,
    name: field.name,
    value,
    onChange: (event) => onValue(event.target.value),
    "aria-invalid": error !== "",
    "aria-describedby": `${field.name}-error`,
  };
  return (
    <div className="field">
      <label htmlFor={field.name}>{field.label}</label>
      {field.options ? (
        <select {...tie}>
          <option value="">Pick one</option>
          {field.options.map((option) => <option key={option}>{option}</option>)}
        </select>
      ) : (
        <input type="text" autoComplete="off" inputMode={field.digits ? "numeric" : undefined} {...tie} />
      )}
      <p className="error" id={`${field.name}-error`}>{error}</p>
    </div>
  );
}
