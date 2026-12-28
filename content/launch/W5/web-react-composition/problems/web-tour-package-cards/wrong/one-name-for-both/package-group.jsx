import { useId } from "react";
import { GroupContext } from "./group-context";

export default function PackageGroup({ label, value, onChange, children }) {
  const id = useId();

  return (
    <div className="group" role="radiogroup" aria-labelledby={id}>
      <h2 id={id}>{label}</h2>
      <GroupContext value={{ name: "package", value, onChange }}>{children}</GroupContext>
    </div>
  );
}
