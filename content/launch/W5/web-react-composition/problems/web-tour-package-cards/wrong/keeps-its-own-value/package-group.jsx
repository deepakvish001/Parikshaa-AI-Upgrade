import { useId, useState } from "react";
import { GroupContext } from "./group-context";

export default function PackageGroup({ label, value, onChange, children }) {
  const id = useId();
  const [mine, setMine] = useState(value);

  function choose(next) {
    setMine(next);
    onChange(next);
  }

  return (
    <div className="group" role="radiogroup" aria-labelledby={id}>
      <h2 id={id}>{label}</h2>
      <GroupContext value={{ value: mine, onChange: choose, name: id }}>{children}</GroupContext>
    </div>
  );
}
