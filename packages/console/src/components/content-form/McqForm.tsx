import { ListField, PlainField, TextField, useForm } from "./fields.tsx";
import { followOptions } from "./model.ts";

/**
 * A multiple-choice or number question (CONTENT-FORMAT mcq@1): what it asks, its options and the right one (or the
 * number, with how close counts), why, and a shortcut. Each wrong option's mistake (`distractors`) is edited in the JSON
 * view; it follows its option when options move or go. A passage, figures and variants stay in the JSON view.
 */
export function McqForm() {
  const { item } = useForm();
  const numeric = item["kind"] === "numeric";
  return (
    <section className="cf-group" aria-labelledby="cf-mcq">
      <h3 id="cf-mcq">Question</h3>
      <TextField label="Title" path={["title"]} min={3} max={160} required />
      <div className="cf-row">
        <PlainField
          label="Answer kind"
          path={["kind"]}
          choices={[
            ["mcq", "Choose an option"],
            ["numeric", "Type a number"],
          ]}
        />
        <PlainField label="Time to aim for (seconds)" path={["time_target_sec"]} number={{ min: 10, max: 900 }} />
      </div>
      <TextField label="Question (Markdown)" path={["stem"]} rows={5} required />
      {numeric ? (
        <div className="cf-row">
          <PlainField label="The right number" path={["answer"]} number={{ min: -1e15, max: 1e15 }} />
          <PlainField label="Counted right within ±" path={["tolerance"]} number={{ min: 0, max: 1e15 }} />
          <TextField label="Unit" path={["unit"]} optional />
        </div>
      ) : (
        <ListField label="Options" noun="option" path={["options"]} min={4} max={5} make={() => ""} after={followOptions}>
          {(at, i) => <TextField label={`Option ${i + 1}`} path={at} max={400} required />}
        </ListField>
      )}
      {numeric ? null : (
        <PlainField
          label="The right option"
          path={["correct"]}
          required="Choose the right option."
          number={{ min: 0, max: 4 }}
          choices={(Array.isArray(item["options"]) ? item["options"] : []).map((_, i) => [String(i), `Option ${i + 1}`] as const)}
        />
      )}
      <TextField label="Explanation (Markdown)" path={["explanation"]} rows={6} required help="Understand, plan, solve, check: and why each wrong option is wrong." />
      <TextField label="Shortcut" path={["shortcut"]} rows={2} optional help="A faster way, when there is an honest one." />
    </section>
  );
}
