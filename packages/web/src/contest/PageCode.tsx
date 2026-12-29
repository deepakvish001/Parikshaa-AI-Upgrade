/** The code as people read it, K7M-QX4 (core contest-checks.ts showMark: not carried here for one line). */
const shown = (mark: string): string => `${mark.slice(0, 3)}-${mark.slice(3)}`;

/** Enough to cover a large screen at the grid's cell (contest-workspace.css); what does not fit is cut off. */
const PLACES = 140;

/**
 * The candidate's own code, faint, across the contest's page (docs/learn/PROOF-BUILD.md, P3): the notice and the rules
 * say it is there. It takes no click, no selection and no place in the reading order, and every text on the page keeps
 * its contrast under it. Someone who asked for more contrast, or for their own colours, gets no pattern but the code
 * once, plainly, at the page's foot.
 */
export function PageCode({ mark }: { readonly mark: string | undefined }) {
  if (mark === undefined) return null;
  const text = shown(mark);
  return (
    <>
      <div className="ct-code-marks" aria-hidden="true" translate="no">
        {Array.from({ length: PLACES }, (_, i) => (
          <span key={i}>{text}</span>
        ))}
      </div>
      <p className="ct-code-plain" translate="no">
        Page code {text}
      </p>
    </>
  );
}
