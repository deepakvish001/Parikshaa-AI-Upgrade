import { useContext, useId } from "react";
import { GroupContext } from "./group-context";

export default function Package({ value, title, hint, disabled = false }) {
  const group = useContext(GroupContext);
  const id = useId();
  const chosen = group.value === value;

  return (
    <div
      className={`package${chosen ? " chosen" : ""}${disabled ? " off" : ""}`}
      role="radio"
      aria-checked={chosen}
      aria-disabled={disabled}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-hint`}
      onClick={() => !disabled && group.onChange(value)}
    >
      <span className="package-title" id={`${id}-title`}>{title}</span>
      <span className="package-hint" id={`${id}-hint`}>{hint}</span>
    </div>
  );
}
