import type { ComponentProps } from "react";
import type { CodeEditor } from "./CodeEditor.tsx";

type Props = Pick<ComponentProps<typeof CodeEditor>, "value" | "label" | "disabled" | "onChange" | "onRunShortcut" | "onSubmitShortcut">;

/**
 * The code editor's stand-in, with the editor's own props: a plain text box, while the editor's chunk comes and where it
 * does not, so that a lost chunk never takes away the page (a running exam) around it. Ctrl+Enter runs, Ctrl+' submits.
 */
export function PlainCode({ className, value, label, disabled, onChange, onRunShortcut, onSubmitShortcut }: Props & { readonly className: string }) {
  return (
    <textarea
      className={className}
      aria-label={label}
      spellCheck={false}
      value={value}
      disabled={disabled}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={(event) => {
        if (!(event.ctrlKey || event.metaKey)) return;
        const act = event.key === "Enter" ? onRunShortcut : event.key === "'" ? onSubmitShortcut : undefined;
        if (act === undefined) return;
        event.preventDefault();
        act();
      }}
    />
  );
}
