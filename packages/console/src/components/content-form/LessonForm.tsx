import { ListField, McqFields, PlainField, TextField, useForm } from "./fields.tsx";
import { getIn, readText } from "./model.ts";

/**
 * A lesson (CONTENT-FORMAT lesson@1, v1.2: a video per language): title, minutes, video, outcomes, its sections in
 * order (each a `##` heading on Learn, with its code) and its quiz. "On this page" shows the headings as Learn's
 * contents will. Hands-on tasks, pictures and the revision card stay in the JSON view.
 */

const KINDS = [
  ["why", "Why it matters"],
  ["concept", "Concept"],
  ["example", "Example"],
  ["misconception", "Common mistake"],
  ["interview", "Interview"],
  ["summary", "Summary"],
  ["note", "Note"],
] as const;

export function LessonForm() {
  const { item, lang, base } = useForm();
  const sections = getIn(item, ["sections"]);
  const headings = (Array.isArray(sections) ? sections : []).map((_, i) => readText(item, lang, ["sections", i, "heading"]) || readText(item, base, ["sections", i, "heading"]));
  return (
    <>
      <section className="cf-group" aria-labelledby="cf-lesson">
        <h3 id="cf-lesson">Lesson</h3>
        <TextField label="Title" path={["title"]} min={3} max={160} required />
        <div className="cf-row">
          <PlainField label="Minutes to read" path={["est_minutes"]} number={{ min: 3, max: 120 }} />
          <TextField label="Video link" path={["video_url"]} https max={500} optional help="Plays inside Learn from the hosts allowed in Learn settings; any other link opens in a new tab." />
        </div>
        <ListField label="After this lesson the learner can…" noun="outcome" path={["outcomes"]} min={2} max={6} make={() => ""}>
          {(at, i) => <TextField label={`Outcome ${i + 1}`} path={at} min={10} required />}
        </ListField>
      </section>

      <section className="cf-group" aria-labelledby="cf-sections">
        <h3 id="cf-sections">Sections</h3>
        <ListField label="Sections, in order" noun="section" path={["sections"]} min={5} max={20} make={() => ({ kind: "concept", heading: "", body: "" })}>
          {(at) => (
            <>
              <div className="cf-row">
                <PlainField label="Kind" path={[...at, "kind"]} choices={KINDS} />
                <TextField label="Heading" path={[...at, "heading"]} min={2} max={120} required />
              </div>
              <TextField label="Body (Markdown)" path={[...at, "body"]} rows={8} required />
              <ListField label="Code" noun="code block" path={[...at, "code"]} max={6} optional make={() => ({ lang: "python", src: "" })}>
                {(code) => (
                  <>
                    <PlainField label="Language" path={[...code, "lang"]} />
                    <PlainField label="Code" path={[...code, "src"]} rows={6} />
                    <TextField label="Caption" path={[...code, "caption"]} optional />
                  </>
                )}
              </ListField>
            </>
          )}
        </ListField>
        <nav className="cf-toc" aria-label="On this page, as learners will see it">
          <strong>On this page</strong>
          {headings.length === 0 ? (
            <p className="cf-help">The sections' headings show here.</p>
          ) : (
            <ol lang={lang}>
              {headings.map((heading, i) => (
                <li key={i}>{heading === "" ? <em>Section {i + 1} has no heading yet</em> : heading}</li>
              ))}
            </ol>
          )}
        </nav>
      </section>

      <section className="cf-group" aria-labelledby="cf-quiz">
        <h3 id="cf-quiz">Quiz</h3>
        <ListField label="Quiz questions, asked at the end" noun="question" path={["quiz"]} min={3} max={10} make={() => ({ stem: "", options: ["", ""], correct: 0, explanation: "" })}>
          {(at) => <McqFields path={at} options={{ min: 2, max: 6 }} />}
        </ListField>
      </section>
    </>
  );
}
