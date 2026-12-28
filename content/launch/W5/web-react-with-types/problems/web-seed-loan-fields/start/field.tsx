import { useId } from "react";

// So far a field takes a label and nothing else.
interface FieldProps {
  label: string;
}

export default function Field({ label }: FieldProps) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="box">
        <input id={id} className="input" />
      </div>
    </div>
  );
}
