import { useLayoutEffect, useRef, type ComponentProps } from "react";
import type { CodeEditor } from "./CodeEditor.tsx";

type Props = Pick<ComponentProps<typeof CodeEditor>, "value" | "label" | "disabled" | "onChange" | "onRunShortcut" | "onSubmitShortcut">;

/** The box that was being typed in when it was taken away: whichever box takes its place is typed in from there on. */
let typing: { readonly label: string; readonly from: number; readonly to: number; readonly at: number } | null = null;

/**
 * The code editor's stand-in, with the editor's own props: a plain text box, while the editor's chunk comes and where it
 * does not, so that a lost chunk never takes away the page (a running exam) around it. Ctrl+Enter runs, Ctrl+' submits.
 * While the chunk comes it is one box, and once it is lost another in its place: focus and caret go over, or the next
 * keys would be the page's shortcuts.
 */
export function PlainCode({ className, value, label, disabled, onChange, onRunShortcut, onSubmitShortcut }: Props & { readonly className: string }) {
  const box = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const here = box.current;
    if (here === null) return;
    if (typing !== null && typing.label === label && Date.now() - typing.at < 1000) {
      here.focus({ preventScroll: true });
      here.setSelectionRange(typing.from, typing.to);
    }
    typing = null;
    return () => {
      if (document.activeElement === here) typing = { label, from: here.selectionStart, to: here.selectionEnd, at: Date.now() };
    };
    // As it comes and as it goes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <textarea
      ref={box}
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
