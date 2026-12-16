import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import type { ConsoleClient } from "../../api.ts";
import { LearnAdminApi } from "../../learn-admin-api.ts";
import { ListField, McqFields, PlainField, TextField, useForm } from "./fields.tsx";
import { dropEverywhere, getIn, writePlain } from "./model.ts";

/**
 * A DSA or SQL problem's extras (CONTENT-FORMAT v1.2, TUF-PARITY-PLAN §2 items 43-47): level, companies, the hint
 * ladder, a solution video, similar problems, "Now your turn", doubts, interview follow-ups and facts. The statement,
 * tests and solutions stay in the JSON view (a new problem is still made from a bundle).
 */

const LEVELS = [
  ["L0", "L0: first steps"],
  ["L1", "L1: easy"],
  ["L2", "L2: medium"],
  ["L3", "L3: hard"],
  ["L4", "L4: hardest"],
] as const;
const DIFFICULTY = [
  ["easy", "Easy"],
  ["medium", "Medium"],
  ["hard", "Hard"],
] as const;
const SLUG = /^[a-z0-9][a-z0-9-]{0,78}[a-z0-9]$/;
const VIDEO_HELP = "Plays inside Learn from the hosts allowed in Learn settings; any other link opens in a new tab.";

export function ProblemForm({ client }: { readonly client?: ConsoleClient | undefined }) {
  const { item, lang, base, set } = useForm();
  const dsa = item["schema"] === "parikshaa.content/dsa-problem@1";
  const own = lang === base;
  const check = getIn(item, ["check"]);
  return (
    <>
      <section className="cf-group" aria-labelledby="cf-level">
        <h3 id="cf-level">Level and companies</h3>
        <div className="cf-row">
          <PlainField label="Difficulty" path={["difficulty"]} choices={DIFFICULTY} />
          <PlainField label="Level" path={["level"]} choices={LEVELS} help="L0 and L1 go with Easy, L2 with Medium, L3 and L4 with Hard." />
        </div>
        <ListField label="Companies that asked it" noun="company" path={["tags", "companies"]} max={20} optional make={() => ({ name: "", source: "", verified: true })}>
          {(at) => (
            <div className="cf-row">
              <PlainField label="Company" path={[...at, "name"]} />
              <PlainField label="Source" path={[...at, "source"]} help="An interview experience of ours, or a public report's link. Only verified claims go here." />
            </div>
          )}
        </ListField>
      </section>

      <section className="cf-group" aria-labelledby="cf-hints">
        <h3 id="cf-hints">Hints</h3>
        <ListField label="Hints, from a nudge to nearly the idea" noun="hint" path={["hints"]} min={1} max={5} make={() => ""}>
          {(at, i) => <TextField label={`Hint ${i + 1}`} path={at} rows={2} min={10} max={600} required help={i === 0 ? "Never code. Learners open them one by one." : undefined} />}
        </ListField>
      </section>

      <section className="cf-group" aria-labelledby="cf-video">
        <h3 id="cf-video">Solution video</h3>
        <TextField label="Video link" path={["video_url"]} https max={500} optional help={own ? `${VIDEO_HELP} Shown once the editorial is open.` : `This language's own video, if it has one; else learners get the ${base === "en" ? "English" : "Hinglish"} one.`} />
      </section>

      <section className="cf-group" aria-labelledby="cf-similar">
        <h3 id="cf-similar">Similar problems</h3>
        <SimilarField client={client} kind={dsa ? "dsa" : "sql"} min={dsa ? 2 : 0} />
      </section>

      <section className="cf-group" aria-labelledby="cf-turn">
        <h3 id="cf-turn">Now your turn</h3>
        <label className="check">
          <input
            type="checkbox"
            checked={check !== undefined}
            disabled={!own}
            onChange={(e) => set(e.target.checked ? writePlain(item, ["check"], { stem: "", options: ["", "", "", ""], correct: 0, explanation: "" }) : dropEverywhere(item, ["check"]))}
          />{" "}
          Ask learners to predict the output before they code
        </label>
        {check === undefined ? null : <McqFields path={["check"]} options={{ min: 4, max: 4 }} stemLabel="Code or input, and the question" />}
      </section>

      <section className="cf-group" aria-labelledby="cf-doubts">
        <h3 id="cf-doubts">Doubts, follow-ups and facts</h3>
        <ListField label="Doubts learners often have" noun="doubt" path={["doubts"]} max={20} optional make={() => ({ q: "", a: "" })}>
          {(at) => (
            <>
              <TextField label="Question" path={[...at, "q"]} min={5} max={500} required />
              <TextField label="Answer" path={[...at, "a"]} rows={3} max={4000} required />
            </>
          )}
        </ListField>
        <ListField label="Interview follow-ups" noun="follow-up" path={["follow_ups"]} max={20} optional make={() => ({ q: "" })}>
          {(at) => (
            <>
              <TextField label="Question" path={[...at, "q"]} min={5} max={500} required />
              <TextField label="Answer (shown once the editorial is open)" path={[...at, "a"]} rows={3} max={4000} optional />
            </>
          )}
        </ListField>
        <ListField label="Facts" noun="fact" path={["facts"]} max={10} optional make={() => ""}>
          {(at, i) => <TextField label={`Fact ${i + 1}`} path={at} rows={2} min={10} max={600} required help={i === 0 ? "True and short: where it is asked, where the idea is used. Never a hint." : undefined} />}
        </ListField>
      </section>
    </>
  );
}

/** The problem's similar problems, our own slugs, easier to harder; suggestions from the content list as one types. */
function SimilarField({ client, kind, min }: { readonly client?: ConsoleClient | undefined; readonly kind: "dsa" | "sql"; readonly min: number }) {
  const { item, lang, base, set } = useForm();
  const [typed, setTyped] = useState("");
  const q = typed.trim();
  const found = useQuery({
    queryKey: ["content", "items", "similar", kind, q],
    queryFn: () => new LearnAdminApi(client!).contentItems({ type: kind, q, limit: 8 }),
    enabled: client !== undefined && q.length >= 2,
    staleTime: 60_000,
    retry: false,
  });
  const raw = getIn(item, ["related"]);
  const list = Array.isArray(raw) ? (raw as string[]) : [];
  const slug = q.toLowerCase();
  const wrong = slug === "" ? null : !SLUG.test(slug) ? "A slug: lowercase letters, digits and -." : slug === item["slug"] ? "Not the problem itself." : list.includes(slug) ? "Already in the list." : null;
  const add = () => {
    if (wrong !== null || slug === "") return;
    set(writePlain(item, ["related"], [...list, slug]));
    setTyped("");
  };
  return (
    <>
      <ListField label="Similar problems, easier to harder" noun="problem" path={["related"]} min={min} max={8} optional={min === 0}>
        {(at) => <code className="cf-slug">{String(getIn(item, at) ?? "")}</code>}
      </ListField>
      {lang === base ? (
        <div className="cf-add">
          <div className="cf-field">
            <label htmlFor="cf-similar-slug">Add a problem by its slug</label>
            <input
              id="cf-similar-slug"
              list="cf-similar-found"
              value={typed}
              aria-invalid={wrong === null ? undefined : true}
              aria-describedby="cf-similar-note"
              onChange={(e) => setTyped(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  add();
                }
              }}
            />
            <datalist id="cf-similar-found">
              {(found.data?.items ?? []).map((row) => (
                <option key={row.slug} value={row.slug}>
                  {row.title}
                </option>
              ))}
            </datalist>
            <span className={wrong === null ? "cf-help" : "cf-problem"} id="cf-similar-note">
              {wrong ?? "Type two letters for suggestions. Only published problems show to learners."}
            </span>
          </div>
          <button type="button" className="secondary" disabled={wrong !== null || slug === "" || list.length >= 8} onClick={add}>
            <Plus aria-hidden="true" className="inline-icon" /> Add
          </button>
        </div>
      ) : null}
    </>
  );
}
