import { useLayoutEffect } from "react";
import { letterShown } from "./meter";

interface Props {
  value: string;
  onText: (text: string) => void;
}

export default function NameField({ value, onText }: Props) {
  useLayoutEffect(() => letterShown(value), [value]);

  return (
    <label className="field">
      Look for a name
      <input value={value} autoComplete="off" spellCheck={false} onChange={(event) => onText(event.target.value)} />
    </label>
  );
}
