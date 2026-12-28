import type { ComponentProps } from "react";
import type { Result } from "./results";

/** One row, 40 px high. Whatever else you give it (`style`, `aria-…`) goes on the row itself. */
export default function ResultRow({ result, ...rest }: { result: Result } & Omit<ComponentProps<"div">, "children" | "className" | "role">) {
  const { roll, name, marks, division } = result;

  return (
    <div {...rest} className="row" role="listitem">
      <span className="roll">{roll}</span>
      <span className="name">{name}</span>
      <span className="marks">{marks}</span>
      <span className={`division ${division.toLowerCase().replace(" ", "-")}`}>{division}</span>
    </div>
  );
}
