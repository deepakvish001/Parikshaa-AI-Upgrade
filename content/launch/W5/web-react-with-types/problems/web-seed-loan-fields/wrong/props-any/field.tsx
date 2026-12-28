import { useId } from "react";

interface FieldProps {
  label: string;
  [name: string]: any;
}

export default function Field({ label, unit, unitName, id, className, ...rest }: FieldProps) {
  const ownId = useId();
  const inputId = id ?? ownId;
  return (
    <div className="field">
      <label htmlFor={inputId}>
        {label} {unitName && <span className="quiet">{unitName}</span>}
      </label>
      <div className="box">
        {unit && <span className="unit" aria-hidden="true">{unit}</span>}
        <input {...rest} id={inputId} className={className ? `input ${className}` : "input"} />
      </div>
    </div>
  );
}
