import { lazy, Suspense, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowDown, ArrowUp, ListChecks, Pencil, Plus, Trash2 } from "lucide-react";
import { ConsoleError } from "../api.ts";
import { LearnToolsApi, type SetKind, type StaffSet, type StaffTopic, type ToolsOverview } from "../learn-tools-api.ts";
import { Gate, NEEDS, TwoStepBanner } from "./content-kit.tsx";
import { EmptyState, SkeletonRows } from "./kit.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";
import "./learn-tools.css";

/**
 * The "Aptitude and quizzes" page (lane G; docs/learn/launch/tp-all/SEAM.md): aptitude's topics with their theory and
 * cheat sheets, every topic's sets and mocks, the quizzes that follow a lesson, what the aptitude, IDE and core CS
 * screens say and offer, and a file with all of it. Learn content's roles: an editor writes what learners do not see,
 * a publisher shows it. The screens themselves are switched on in Learn settings.
 */

const TopicEditor = lazy(() => import("./aptitude-topic-editor.tsx").then((m) => ({ default: m.TopicEditor })));
const SetEditor = lazy(() => import("./aptitude-set-editor.tsx").then((m) => ({ default: m.SetEditor })));
const ToolsSettings = lazy(() => import("./aptitude-settings.tsx").then((m) => ({ default: m.ToolsSettings })));
const KitImport = lazy(() => import("./aptitude-settings.tsx").then((m) => ({ default: m.KitImport })));

export const TOOLS_KEY = ["practice", "tools"];
export const failure = (error: unknown, fallback: string): string => (error instanceof ConsoleError ? (error.code === "stale" ? "Someone else saved this since you opened it. Close it and open it again to see theirs." : (error.detail ?? fallback)) : fallback);

export const KIND: Readonly<Record<SetKind, string>> = { set: "Practice set", mock: "Mock test", module_quiz: "Module quiz", topic_quiz: "Topic quiz" };
export const nameOf = (t: StaffTopic): string => (t.texts.find((x) => x.lang === t.textLanguage) ?? t.texts[0])?.title ?? t.slug;

type View = "topics" | "sets" | "quizzes" | "settings" | "import";
const VIEWS: readonly (readonly [View, string])[] = [["topics", "Topics"], ["sets", "Sets and mocks"], ["quizzes", "Lesson quizzes"], ["settings", "Screens"], ["import", "Bring in a file"]];
/** What is open beside the lists: a topic or a set by its id, `null` a new one. */
type Editing = { readonly what: "topic"; readonly id: string | null } | { readonly what: "set"; readonly id: string | null; readonly kind: SetKind };

export function AptitudeAdmin({ client, can }: LaneTabProps) {
  const [api] = useState(() => new LearnToolsApi(client));
  const all = useQuery({ queryKey: TOOLS_KEY, queryFn: () => api.overview() });
  const [view, setView] = useState<View>("topics");
  const [editing, setEditing] = useState<Editing | null>(null);
  const [said, setSaid] = useState<string | null>(null);
  const close = (message: string | null) => {
    setEditing(null);
    setSaid(message);
  };
  const open = (next: Editing) => {
    setSaid(null);
    setEditing(next);
  };
  if (all.isError) {
    return (
      <section className="card" aria-label="Aptitude and quizzes">
        <p className="error" role="alert">
          {failure(all.error, "Aptitude's topics and sets could not be read.")}
        </p>
        <button type="button" onClick={() => void all.refetch()}>
          Try again
        </button>
      </section>
    );
  }
  if (all.data === undefined) {
    return (
      <section className="card">
        <SkeletonRows rows={4} columns={4} label="Loading aptitude…" />
      </section>
    );
  }
  const data = all.data;
  const shared = { api, can: can.content, data };
  return (
    <div className="lg-admin">
      <TwoStepBanner can={can.content} />
      <nav className="lg-views" aria-label="Aptitude and quizzes">
        {VIEWS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            className="secondary"
            aria-pressed={view === id}
            onClick={() => {
              setView(id);
              close(null);
            }}
          >
            {label}
          </button>
        ))}
      </nav>
      {said === null ? null : (
        <p className="notice" role="status">
          {said}
        </p>
      )}
      <Suspense fallback={<p className="notice">Loading…</p>}>
        {editing?.what === "topic" ? (
          <TopicEditor {...shared} id={editing.id} onClose={close} />
        ) : editing?.what === "set" ? (
          <SetEditor {...shared} id={editing.id} kind={editing.kind} onClose={close} />
        ) : view === "topics" ? (
          <Topics {...shared} onOpen={(id) => open({ what: "topic", id })} onSaid={setSaid} />
        ) : view === "sets" ? (
          <Sets {...shared} title="Sets and mocks" note="Up to four practice sets and two mocks for each topic. The clock is the server's: closing the page does not stop it." kinds={["set", "mock"]} onOpen={(id, kind) => open({ what: "set", id, kind })} onSaid={setSaid} />
        ) : view === "quizzes" ? (
          <Sets {...shared} title="Lesson quizzes" note="A quiz follows a lesson: a module's after its last one. Learners see them while “Module quizzes” is on in Learn settings, Features." kinds={["module_quiz", "topic_quiz"]} onOpen={(id, kind) => open({ what: "set", id, kind })} onSaid={setSaid} />
        ) : view === "settings" ? (
          <ToolsSettings {...shared} />
        ) : (
          <KitImport {...shared} />
        )}
      </Suspense>
    </div>
  );
}

export interface ToolsProps {
  readonly api: LearnToolsApi;
  readonly can: LaneTabProps["can"]["content"];
  readonly data: ToolsOverview;
}
const Shown = ({ on }: { readonly on: boolean }) => <span className={on ? "pill tone-ok" : "pill"}>{on ? "Shown" : "Hidden"}</span>;

/** Publishing decides for what learners see, or are about to; writing for the rest. */
export const mayChange = (can: ToolsProps["can"], shown: boolean) => (shown ? can.publish : can.edit);
export const needs = (shown: boolean) => (shown ? NEEDS.publish : NEEDS.edit);

function Topics({ api, can, data, onOpen, onSaid }: ToolsProps & { readonly onOpen: (id: string | null) => void; readonly onSaid: (said: string) => void }) {
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: TOOLS_KEY });
  const order = useMutation({ mutationFn: (ids: readonly string[]) => api.orderTopics(ids), onSettled: refresh });
  const remove = useMutation({
    mutationFn: (t: StaffTopic) => api.removeTopic(t.id),
    onSuccess: (_, t) => onSaid(`“${nameOf(t)}” is deleted.`),
    onSettled: refresh,
  });
  const live = data.topics.some((t) => t.published);
  const move = (i: number, by: -1 | 1) => {
    const ids = data.topics.map((t) => t.id);
    [ids[i], ids[i + by]] = [ids[i + by]!, ids[i]!];
    order.mutate(ids);
  };
  const failed = order.error ?? remove.error;
  return (
    <section className="card" aria-label="Topics">
      <div className="bar">
        <strong>Topics</strong>
        <span className="pill">{data.topics.length}</span>
        <span className="grow" />
        <Gate allowed={can.edit} needs={NEEDS.edit} onClick={() => onOpen(null)}>
          <Plus aria-hidden="true" className="inline-icon" /> New topic
        </Gate>
      </div>
      {failed === null ? null : (
        <p className="error" role="alert">
          {failure(failed, "That was not done.")}
        </p>
      )}
      {data.topics.length === 0 ? (
        <EmptyState icon={ListChecks} compact>
          No topics yet. Until there is one, Learn's Aptitude shows the site's questions by tag.
        </EmptyState>
      ) : (
        <div className="scroll" tabIndex={0} role="region" aria-label="Topics table">
          <table>
            <thead>
              <tr>
                <th scope="col">Topic</th>
                <th scope="col">Section</th>
                <th scope="col">Has</th>
                <th scope="col">Learners</th>
                <th scope="col">
                  <span className="visually-hidden">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {data.topics.map((t, i) => {
                const name = nameOf(t);
                const sets = data.sets.filter((s) => s.topicId === t.id);
                const has = [
                  t.texts.some((x) => x.theory) ? "theory" : null, t.texts.some((x) => x.cheat > 0) ? "cheat sheet" : null, `${sets.filter((s) => s.kind === "set").length}/4 sets`, `${sets.filter((s) => s.kind === "mock").length}/2 mocks`,
                  t.texts.length > 1 ? "both languages" : null,
                ].filter((x) => x !== null);
                return (
                  <tr key={t.id}>
                    <th scope="row">{name}</th>
                    <td>{data.settings.aptitude.sections.find((s) => s.id === t.section)?.title ?? t.section}</td>
                    <td>{has.join(", ")}</td>
                    <td>
                      <Shown on={t.published} />
                    </td>
                    <td>
                      <span className="row lg-acts">
                        <Gate allowed={mayChange(can, live)} needs={needs(live)} className="quiet icon" aria-label={`Move ${name} up`} disabled={i === 0 || order.isPending} onClick={() => move(i, -1)}>
                          <ArrowUp aria-hidden="true" className="inline-icon" />
                        </Gate>
                        <Gate allowed={mayChange(can, live)} needs={needs(live)} className="quiet icon" aria-label={`Move ${name} down`} disabled={i === data.topics.length - 1 || order.isPending} onClick={() => move(i, 1)}>
                          <ArrowDown aria-hidden="true" className="inline-icon" />
                        </Gate>
                        <button type="button" className="quiet icon" aria-label={`Open ${name}`} title="Open" onClick={() => onOpen(t.id)}>
                          <Pencil aria-hidden="true" className="inline-icon" />
                        </button>
                        <Gate allowed={can.publish} needs={NEEDS.publish} className="quiet icon" aria-label={`Delete ${name}`} disabled={remove.isPending} onClick={() => window.confirm(`Delete “${name}” with its theory and cheat sheet?`) && remove.mutate(t)}>
                          <Trash2 aria-hidden="true" className="inline-icon" />
                        </Gate>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function Sets({ api, can, data, title, note, kinds, onOpen, onSaid }: ToolsProps & { readonly title: string; readonly note: string; readonly kinds: readonly SetKind[]; readonly onOpen: (id: string | null, kind: SetKind) => void; readonly onSaid: (said: string) => void }) {
  const queryClient = useQueryClient();
  const remove = useMutation({
    mutationFn: (s: StaffSet) => api.removeSet(s.id),
    onSuccess: (_, s) => onSaid(`“${s.title}” is deleted.`),
    onSettled: () => queryClient.invalidateQueries({ queryKey: TOOLS_KEY }),
  });
  const sets = data.sets.filter((s) => kinds.includes(s.kind));
  const place = (s: StaffSet) => {
    const topic = data.topics.find((t) => t.id === s.topicId);
    return topic === undefined ? `after ${s.afterLesson}` : nameOf(topic);
  };
  const noTopic = kinds.includes("set") && data.topics.length === 0;
  return (
    <section className="card" aria-label={title}>
      <div className="bar">
        <strong>{title}</strong>
        <span className="pill">{sets.length}</span>
        <span className="grow" />
        <span className="row">
          {kinds.map((k) => (
            <Gate key={k} allowed={can.edit} needs={NEEDS.edit} disabled={noTopic} onClick={() => onOpen(null, k)}>
              <Plus aria-hidden="true" className="inline-icon" /> {KIND[k]}
            </Gate>
          ))}
        </span>
      </div>
      <p className="notice">{note}</p>
      {remove.isError ? (
        <p className="error" role="alert">
          {failure(remove.error, "It was not deleted.")}
        </p>
      ) : null}
      {sets.length === 0 ? (
        <EmptyState icon={ListChecks} compact>
          {noTopic ? "Write a topic first: a set belongs to one." : "None yet."}
        </EmptyState>
      ) : (
        <div className="scroll" tabIndex={0} role="region" aria-label={`${title} table`}>
          <table>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Where</th>
                <th scope="col">Paper</th>
                <th scope="col">Learners</th>
                <th scope="col">
                  <span className="visually-hidden">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {sets.map((s) => (
                <tr key={s.id}>
                  <th scope="row">{s.title}</th>
                  <td>
                    {place(s)} · {KIND[s.kind]}
                    {s.number === null ? "" : ` ${s.number}`}
                  </td>
                  <td>
                    {s.questions} {s.questions === 1 ? "question" : "questions"}, {s.minutes === null ? "no time limit" : `${s.minutes} min`}
                  </td>
                  <td>
                    <Shown on={s.published} />
                  </td>
                  <td>
                    <span className="row lg-acts">
                      <button type="button" className="quiet icon" aria-label={`Open ${s.title}, ${place(s)}`} title="Open" onClick={() => onOpen(s.id, s.kind)}>
                        <Pencil aria-hidden="true" className="inline-icon" />
                      </button>
                      <Gate allowed={can.publish} needs={NEEDS.publish} className="quiet icon" aria-label={`Delete ${s.title}, ${place(s)}`} disabled={remove.isPending} onClick={() => window.confirm(`Delete “${s.title}”? A set learners have taken can only be hidden.`) && remove.mutate(s)}>
                        <Trash2 aria-hidden="true" className="inline-icon" />
                      </Gate>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
