import { Fragment, useId, useState, type KeyboardEvent, type ReactNode } from "react";
import type { Family } from "./code-languages.ts";
import { highlight } from "./highlight.ts";

/**
 * Code tabs and numbered, toned code: Markdown's code view, in a chunk of its
 * own (with the highlighter), so the pages that never draw such code (a
 * statement, an exam, the console's lists) do not carry it in their entry
 * (PLAN D10, D13). Markdown loads it where it draws such code (`loadCodeView`)
 * and draws that code plain until it is here. It takes from Markdown what it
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

/**
 * The same code in several languages, one tab each: the arrow keys move
 * between the tabs (Home and End to the ends) and only the chosen one is in
 * the Tab order, as in the WAI-ARIA tabs pattern. `copyButton` draws the copy
 * button, for the chosen language's code; `action`, what the page puts just
 * before it for that code (a lesson's Run, Markdown's `codeAction`). Both sit
 * in the bar beside the tab list, never in it: a tab list holds tabs only. With
 * an action, the two are a group (`md-tabs-acts`), so that where the bar is too
 * narrow for the tabs and both, the page can put the two under the tabs together.
 *
 * What is kept is the chosen language, not its place: drawn again with other
 * code (another approach's), the tabs keep it where that code has it, and
 * start at the first tab where it does not.
 */
export function CodeTabs({
  code,
  label,
  copyButton,
  action,
}: {
  readonly code: readonly KnownCode[];
  readonly label: string;
  readonly copyButton?: ((text: string) => ReactNode) | undefined;
  readonly action?: ((code: KnownCode) => ReactNode) | undefined;
}) {
  const id = useId();
  const [chosen, choose] = useState("");
  const found = code.findIndex((c) => c.language.toLowerCase() === chosen);
  const on = found === -1 ? 0 : found;
  const given = action?.(code[on]!);
  const acting = given === undefined || given === null || typeof given === "boolean" ? null : given;
  const move = (event: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const to = { ArrowRight: (i + 1) % code.length, ArrowLeft: (i - 1 + code.length) % code.length, Home: 0, End: code.length - 1 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    choose(code[to]!.language.toLowerCase());
    (event.currentTarget.parentElement?.children[to] as HTMLElement | undefined)?.focus();
  };
  return (
    <div className="md-tabs">
      <div className="md-tabs-bar">
        <div className="md-tablist" role="tablist" aria-label={label}>
          {code.map((c, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              id={`${id}t${i}`}
              aria-selected={i === on}
              aria-controls={`${id}p${i}`}
              tabIndex={i === on ? 0 : -1}
              className="md-tab quiet"
              onClick={() => choose(c.language.toLowerCase())}
              onKeyDown={(event) => move(event, i)}
            >
              {c.name}
            </button>
          ))}
        </div>
        {acting === null ? (
          copyButton?.(code[on]!.text)
        ) : (
          <span className="md-tabs-acts">
            {acting}
            {copyButton?.(code[on]!.text)}
          </span>
        )}
      </div>
      {code.map((c, i) => (
        <div key={i} role="tabpanel" id={`${id}p${i}`} aria-labelledby={`${id}t${i}`} hidden={i !== on}>
          <NumberedCode code={c} />
        </div>
      ))}
    </div>
  );
}
