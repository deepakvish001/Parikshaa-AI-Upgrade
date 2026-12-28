import { useId, type ComponentProps } from "react";

type Unit =
  | { unit: string; unitName: string }
  | { unit?: undefined; unitName?: undefined };

type FieldProps = ComponentProps<"input"> & { label: string } & Unit;

export default function Field({ label, unit, unitName, id, className, value, onChange, inputMode, maxLength, required, disabled, autoComplete, ref }: FieldProps) {
  const ownId = useId();
  const inputId = id ?? ownId;
  return (
    <div className="field">
      <label htmlFor={inputId}>
        {label} {unitName && <span className="quiet">{unitName}</span>}
      </label>
      <div className="box">
        {unit && <span className="unit" aria-hidden="true">{unit}</span>}
        <input ref={ref} value={value} onChange={onChange} inputMode={inputMode} maxLength={maxLength} required={required} disabled={disabled} autoComplete={autoComplete} id={inputId} className={className ? `input ${className}` : "input"} />
      </div>
    </div>
  );
}
