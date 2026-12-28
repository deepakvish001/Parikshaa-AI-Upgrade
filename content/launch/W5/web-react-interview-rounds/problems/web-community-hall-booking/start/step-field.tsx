import type { Field } from "./hall";

interface Props {
  field: Field;
  value: string;
  /** The words of the error, or nothing. */
  error?: string | undefined;
  onChange: (value: string) => void;
}

/** One field with its label and its error. The text field, or the first choice, has the field's id as its `id`. */
export function StepField({ field, value, error, onChange }: Props) {
  const errorId = `${field.id}-error`;
  const about = { "aria-invalid": error !== undefined, "aria-describedby": error === undefined ? undefined : errorId };
  const says = error !== undefined && <p className="error" id={errorId}>{error}</p>;

  if (field.kind === "choice") {
    return (
      <fieldset className="field">
        <legend>{field.label}</legend>
        <div className="choices">
          {field.choices.map(({ text }, place) => (
            <label className="choice" key={text}>
              <input type="radio" name={field.id} id={place === 0 ? field.id : undefined} checked={value === text} onChange={() => onChange(text)} {...about} />
              {text}
            </label>
          ))}
        </div>
        {says}
      </fieldset>
    );
  }
  return (
    <div className="field">
      <label htmlFor={field.id}>{field.label}</label>
      <input
        className={field.kind === "number" ? "short" : undefined}
        type={field.kind === "phone" ? "tel" : "text"}
        inputMode={field.kind === "text" ? "text" : "numeric"}
        autoComplete="off"
        id={field.id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        {...about}
      />
      {says}
    </div>
  );
}
