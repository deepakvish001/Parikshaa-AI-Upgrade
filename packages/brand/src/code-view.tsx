import { Fragment } from "react";
import type { Family } from "./code-languages.ts";
import { highlight } from "./highlight.ts";

/**
 * Numbered, toned code: Markdown's code view, in a chunk of its own (with the
 * highlighter), so the pages that never draw such code (a statement, an exam,
 * the console's lists) do not carry it in their entry (PLAN D10, D13). Markdown
 * loads it where it draws such code (`loadCodeView`) and until it is here draws
 * the same lines, their colours alone to come. It takes from Markdown what it
 * knows of each block's language, and imports nothing of the entry's.
 */

/** A fenced block in a language the highlighter knows: its language as written, its family, its name for people, its code. */
export interface KnownCode {
  readonly language: string;
  readonly family: Family;
  readonly name: string;
  readonly text: string;
}

/**
 * Code in a language the highlighter knows: numbered lines (the numbers are
 * the page's, not the text's: a learner copies the code alone), toned, in a
 * box a keyboard can reach to scroll it sideways.
 */
export function NumberedCode({ code }: { readonly code: KnownCode }) {
  return (
    <pre className="md-code md-lines" data-language={code.language} tabIndex={0}>
      <code>
        {highlight(code.text, code.family).map((line, i) => (
          <Fragment key={i}>
            {i > 0 ? "\n" : null}
            <span className="md-ln">{line.map((piece, j) => (typeof piece === "string" ? piece : <span key={j} className={`md-${piece[0]}`}>{piece[1]}</span>))}</span>
          </Fragment>
        ))}
      </code>
    </pre>
  );
}
