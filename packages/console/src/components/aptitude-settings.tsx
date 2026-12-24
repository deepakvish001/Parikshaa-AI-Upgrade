import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import type { ToolSettings, ToolsOverview } from "../learn-tools-api.ts";
import { failure, TOOLS_KEY, type ToolsProps } from "./AptitudeAdmin.tsx";
import { Gate, NEEDS } from "./content-kit.tsx";
import { Banner, DropZone } from "./kit.tsx";

/** What aptitude, the code editor and core CS say and offer; and a file with topics, sets and quizzes in one piece. */

type Language = ToolSettings["ide"]["languages"][number];
const LANGUAGES: Readonly<Record<Language, string>> = { cpp: "C++", java: "Java", python: "Python", javascript: "JavaScript", c: "C" };

export function ToolsSettings({ api, can, data }: ToolsProps) {
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState<ToolSettings>(data.settings);
  const [lines, setLines] = useState(data.settings.aptitude.instructions.join("\n"));
  // The version the draft was read at, not the newest one: a save after someone else's is refused, not laid over it.
  const [version, setVersion] = useState(data.settingsVersion);
  const { aptitude, ide, coreCs } = draft;
  const sections = (next: ToolSettings["aptitude"]["sections"]) => setDraft({ ...draft, aptitude: { ...aptitude, sections: next } });
  const save = useMutation({
    mutationFn: () => api.saveSettings({ ...draft, aptitude: { ...aptitude, instructions: lines.split("\n").map((l) => l.trim()).filter((l) => l !== "") } }, version),
    onSuccess: (saved) => {
      setVersion(saved.settingsVersion);
      queryClient.setQueryData<ToolsOverview>(TOOLS_KEY, (was) => (was === undefined ? was : { ...was, ...saved }));
    },
  });
  const swap = <T,>(list: readonly T[], i: number, by: -1 | 1): T[] => {
    const next = [...list];
    [next[i], next[i + by]] = [next[i + by]!, next[i]!];
    return next;
  };
  const move = (name: string, i: number, n: number, go: (by: -1 | 1) => void) => (
    <>
      <button type="button" className="quiet icon" aria-label={`Move ${name} up`} disabled={i === 0} onClick={() => go(-1)}>
        <ArrowUp aria-hidden="true" className="inline-icon" />
      </button>
      <button type="button" className="quiet icon" aria-label={`Move ${name} down`} disabled={i === n - 1} onClick={() => go(1)}>
        <ArrowDown aria-hidden="true" className="inline-icon" />
      </button>
    </>
  );
  const offered = ide.languages;
  return (
    <form
      className="card lg-form"
      aria-label="Screens"
      onSubmit={(event: FormEvent) => {
        event.preventDefault();
        save.mutate();
      }}
    >
      <div className="bar">
        <strong>What these screens say and offer</strong>
      </div>
      <p className="notice">Aptitude, Core CS, the code editor and saved code are switched on and ordered in Learn settings, Screens.</p>
      <fieldset disabled={save.isPending || can.publish !== "yes"} className="lg-fields">
        <h3>Aptitude</h3>
        <label>
          Title
          <input type="text" value={aptitude.title} maxLength={120} required onChange={(e) => setDraft({ ...draft, aptitude: { ...aptitude, title: e.target.value } })} />
        </label>
        <label>
          Line under it
          <input type="text" value={aptitude.subtitle} maxLength={300} onChange={(e) => setDraft({ ...draft, aptitude: { ...aptitude, subtitle: e.target.value } })} />
        </label>
        <ul className="lg-questions" aria-label="Sections">
          {aptitude.sections.map((s, i) => {
            const set = (next: Partial<typeof s>) => sections(aptitude.sections.map((x, j) => (j === i ? { ...x, ...next } : x)));
            const kept = data.settings.aptitude.sections.some((x) => x.id === s.id);
            return (
              <li key={i}>
                <label>
                  Section {i + 1}
                  <input type="text" value={s.title} maxLength={120} required onChange={(e) => set({ title: e.target.value })} />
                </label>
                <label>
                  Address of section {i + 1}
                  <input type="text" value={s.id} maxLength={41} required pattern="[a-z0-9][a-z0-9\-]*" disabled={kept} onChange={(e) => set({ id: e.target.value })} />
                </label>
                <label className="check">
                  <input type="checkbox" checked={s.on} onChange={(e) => set({ on: e.target.checked })} /> Shown
                </label>
                <span className="row lg-acts">
                  {move(s.title || `section ${i + 1}`, i, aptitude.sections.length, (by) => sections(swap(aptitude.sections, i, by)))}
                  <button type="button" className="quiet icon" aria-label={`Take out ${s.title || `section ${i + 1}`}`} disabled={aptitude.sections.length === 1} onClick={() => sections(aptitude.sections.filter((_, j) => j !== i))}>
                    <Trash2 aria-hidden="true" className="inline-icon" />
                  </button>
                </span>
              </li>
            );
          })}
        </ul>
        <button type="button" className="secondary" disabled={aptitude.sections.length >= 12} onClick={() => sections([...aptitude.sections, { id: "", title: "", on: true }])}>
          <Plus aria-hidden="true" className="inline-icon" /> Add a section
        </button>
        <label>
          “Before you start” for every set, a line each
          <textarea rows={7} value={lines} required onChange={(e) => setLines(e.target.value)} />
        </label>

        <h3>Code editor</h3>
        <ul className="lg-questions" aria-label="Languages">
          {offered.map((l, i) => (
            <li key={l}>
              <strong className="grow">
                {i + 1}. {LANGUAGES[l]}
              </strong>
              <span className="row lg-acts">
                {move(LANGUAGES[l], i, offered.length, (by) => setDraft({ ...draft, ide: { ...ide, languages: swap(offered, i, by) } }))}
                <button type="button" className="quiet icon" aria-label={`Take out ${LANGUAGES[l]}`} disabled={offered.length === 1} onClick={() => setDraft({ ...draft, ide: { ...ide, languages: offered.filter((x) => x !== l) } })}>
                  <Trash2 aria-hidden="true" className="inline-icon" />
                </button>
              </span>
              <label className="lg-wide">
                First program in {LANGUAGES[l]} (empty: the built-in hello)
                <textarea className="mono" rows={3} maxLength={4000} value={ide.starters[l] ?? ""} onChange={(e) => setDraft({ ...draft, ide: { ...ide, starters: { ...ide.starters, [l]: e.target.value } } })} />
              </label>
            </li>
          ))}
        </ul>
        <div className="row">
          {(Object.keys(LANGUAGES) as Language[])
            .filter((l) => !offered.includes(l))
            .map((l) => (
              <button key={l} type="button" className="secondary" onClick={() => setDraft({ ...draft, ide: { ...ide, languages: [...offered, l] } })}>
                <Plus aria-hidden="true" className="inline-icon" /> {LANGUAGES[l]}
              </button>
            ))}
        </div>

        <h3>Core CS</h3>
        <p className="notice">The page shows one hub of the Catalog: its title is the headline, its roadmap's steps the timeline, its courses and sheets the cards. Make that hub in Catalog.</p>
        <div className="row">
          <label>
            The hub's address
            <input type="text" value={coreCs.hub} maxLength={41} required pattern="[a-z0-9][a-z0-9\-]*" onChange={(e) => setDraft({ ...draft, coreCs: { ...coreCs, hub: e.target.value } })} />
          </label>
          <label>
            Heading over the topics to practise
            <input type="text" value={coreCs.practiceTitle} maxLength={120} required onChange={(e) => setDraft({ ...draft, coreCs: { ...coreCs, practiceTitle: e.target.value } })} />
          </label>
        </div>
      </fieldset>
      {save.isError ? (
        <p className="error" role="alert">
          {failure(save.error, "It was not saved. Try again.")}
        </p>
      ) : null}
      {save.isSuccess ? (
        <p className="notice" role="status">
          Saved. Learners see it now.
        </p>
      ) : null}
      <Gate allowed={can.publish} needs={NEEDS.publish} type="submit" disabled={save.isPending}>
        {save.isPending ? "Saving…" : "Save"}
      </Gate>
    </form>
  );
}

export function KitImport({ api, can }: ToolsProps) {
  const queryClient = useQueryClient();
  const [kit, setKit] = useState<{ readonly name: string; readonly value: unknown } | null>(null);
  const [unread, setUnread] = useState<string | null>(null);
  const run = useMutation({
    mutationFn: (dryRun: boolean) => api.importKit(kit!.value, dryRun),
    onSuccess: (report) => (report.written ? queryClient.invalidateQueries({ queryKey: TOOLS_KEY }) : undefined),
  });
  const read = async (file: File) => {
    run.reset();
    setUnread(null);
    setKit(null);
    try {
      setKit({ name: file.name, value: JSON.parse(await file.text()) as unknown });
    } catch {
      setUnread(`${file.name} is not a JSON file.`);
    }
  };
  const report = run.data;
  const list = (title: string, items: readonly string[]) =>
    items.length === 0 ? null : (
      <>
        {title === "" ? null : <strong>{title}</strong>}
        <ul>
          {items.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ul>
      </>
    );
  return (
    <section className="card lg-form" aria-label="Bring in a file">
      <div className="bar">
        <strong>Bring in a file</strong>
      </div>
      <p className="notice">
        Topics with theory and cheat sheets, sets, mocks and quizzes in one JSON file (docs/content/practice-tools/practice-tools.schema.json). Its questions must be on the site already, through Bulk upload. What is new comes in hidden; what is there already is changed where it stands.
      </p>
      <DropZone label="Choose the file" name="Aptitude file (JSON)" accept=".json,application/json" onFile={(file) => void read(file)} />
      {unread === null ? null : (
        <p className="error" role="alert">
          {unread}
        </p>
      )}
      {kit === null ? null : (
        <div className="row">
          <span>{kit.name}</span>
          <Gate allowed={can.edit} needs={NEEDS.edit} className="secondary" disabled={run.isPending} onClick={() => run.mutate(true)}>
            Check it
          </Gate>
          <Gate allowed={can.edit} needs={NEEDS.edit} disabled={run.isPending || report === undefined || report.problems.length > 0 || report.written} onClick={() => run.mutate(false)}>
            Bring it in
          </Gate>
        </div>
      )}
      {run.isError ? (
        <p className="error" role="alert">
          {failure(run.error, "The file could not be checked.")}
        </p>
      ) : null}
      {report === undefined ? null : report.problems.length > 0 ? (
        <Banner tone="danger" title={`${report.problems.length} to put right first`}>
          {list("", report.problems)}
        </Banner>
      ) : (
        <Banner tone={report.written ? "success" : "info"} title={report.written ? "Brought in" : "Nothing wrong with it"}>
          {list(report.written ? "Made, hidden from learners" : "It makes", report.makes)}
          {list(report.written ? "Changed" : "It changes", report.changes)}
        </Banner>
      )}
    </section>
  );
}
