import { useContext, useId } from "react";
import { GroupContext } from "./group-context";

export default function Package({ value, title, hint, disabled = false }) {
  const group = useContext(GroupContext);
  const id = useId();
  const chosen = group.value === value;

  return (
    <label className={`package${chosen ? " chosen" : ""}${disabled ? " off" : ""}`}>
      <input
        type="radio"
        name={group.name}
        checked={chosen}
        disabled={disabled}
        onChange={() => group.onChange(value)}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-hint`}
      />
      <span className="package-title" id={`${id}-title`}>{title}</span>
      <span className="package-hint" id={`${id}-hint`}>{hint}</span>
    </label>
  );
}
