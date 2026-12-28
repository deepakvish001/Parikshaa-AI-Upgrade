import { setDiagnostics } from "@codemirror/lint";
import type { EditorView } from "@codemirror/view";
import type { BuildError } from "@parikshaa/studio-kit";

/** Underlines a file's errors in its editor. A chunk of its own, fetched with the first project that has a compiler. */
export function markErrors(view: EditorView, errors: readonly BuildError[]): void {
  const { doc } = view.state;
  view.dispatch(
    setDiagnostics(
      view.state,
      errors.map((e) => {
        const line = doc.line(Math.min(e.line, doc.lines));
        const from = Math.min(line.from + e.column - 1, line.to);
        const word = /^[\w$]+/.exec(doc.sliceString(from, line.to))?.[0].length ?? 1;
        return { from, to: Math.min(from + word, line.to), severity: "error" as const, message: e.text };
      }),
    ),
  );
}
