import type { Notice } from "../api.ts";
import { useWords } from "./words.ts";
import "./strict.css";

/**
 * Everything a job's test does to watch, line by line, for the door to the test (docs/HIRE-V2.md §10 M4): beside the rest of
 * the privacy notice, before the candidate agrees. The words are the server's, and agreeing sends the notice's hash. Shown whole,
 * never behind a "more": agreeing to what was not on the page is not agreeing.
 */
export function LevelNotice({ test }: { readonly test: NonNullable<Notice["test"]> }) {
  const { w, hi } = useWords();
  const { lines, automatic } = hi ? test.hi : test;
  return (
    <section className="st-notice" aria-labelledby="st-notice-title">
      <h2 id="st-notice-title">{w("noticeAll")}</h2>
      <ul>
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {automatic.length === 0 ? null : (
        <>
          <p>
            <b>{w("noticeAutomatic")}</b>
          </p>
          <ul>
            {automatic.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
