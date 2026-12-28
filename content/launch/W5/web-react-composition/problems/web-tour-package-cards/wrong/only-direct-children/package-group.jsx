import { Children, cloneElement, useId } from "react";
import Package from "./package";

export default function PackageGroup({ label, value, onChange, children }) {
  const id = useId();

  return (
    <div className="group" role="radiogroup" aria-labelledby={id}>
      <h2 id={id}>{label}</h2>
      {Children.map(children, (child) =>
        child.type === Package ? cloneElement(child, { group: { name: id, value, onChange } }) : child
      )}
    </div>
  );
}
