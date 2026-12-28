import { useId } from "react";

// A text field that shows value. At each key it calls onText with the new text.
export default function Field({ label, value, onText }) {
  const id = useId();
  return (
    <p className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} autoComplete="off" value={value} onChange={(event) => onText(event.target.value)} />
    </p>
  );
}
