import { useMemo } from "react";
import { lineDiff } from "@parikshaa/core/ai-work";

/** What differs between two texts, line by line. */
export function Diff({ before, after, label }: { readonly before: string; readonly after: string; readonly label?: string }) {
  const lines = useMemo(() => lineDiff(before, after), [before, after]);
  return (
    <pre data-content {...(label === undefined ? {} : { tabIndex: 0, role: "region", "aria-label": label })}>
      {lines.map((l, i) => (
        <span key={i} className={l.kind === "+" ? "pr-add" : l.kind === "-" ? "pr-cut" : undefined}>
          {`${l.kind} ${l.text}\n`}
        </span>
      ))}
    </pre>
  );
}
