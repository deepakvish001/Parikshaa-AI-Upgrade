import { useId, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Hammer } from "lucide-react";
import { Gate } from "./content-kit.tsx";
import { Problems, Read, useSave } from "./engage-kit.tsx";
import { EmptyState } from "./kit.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";

/**
 * Learn's projects (docs/learn/PROJECTS-PLAN.md; api learn-projects-routes.ts): which are on learners' list, and how each
 * is used. They come with the content (content/projects, or a bulk upload); here one is taken off the list or put back.
 */
interface ProjectRow {
  readonly slug: string;
  readonly title: string;
  readonly kind: string;
  readonly difficulty: string;
  readonly minutes: number;
  readonly languages: readonly string[];
  readonly version: number;
  readonly published: boolean;
  readonly learners: number;
  readonly runs: number;
  readonly solved: number;
}
const AT = "/practice-admin/projects";
const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;

export function ProjectsAdmin({ client, can }: LaneTabProps) {
  const id = useId();
  const [said, setSaid] = useState("");
  const settings = useQuery({ queryKey: ["practice", "learn-settings", "projects"], queryFn: () => client.learnSettings() });
  const query = useQuery({ queryKey: ["engage", "projects"], queryFn: async () => (await client.request<{ projects: readonly ProjectRow[] }>(AT)).projects });
  const { save, problems } = useSave(
    ({ slug, title, published }: { readonly slug: string; readonly title: string; readonly published: boolean }) =>
      client.request<unknown>(`${AT}/${encodeURIComponent(slug)}`, { method: "PUT", body: JSON.stringify({ published }) }).then(() => (published ? `${title} is on the list again.` : `${title} is off the list. Runs of it go on.`)),
    setSaid,
  );
  return (
    <section className="card la-admin" aria-labelledby={id}>
      <h2 id={id}>Projects</h2>
      <p className="notice">Small systems learners build or mend in a timed run. A new one comes with the content: upload it, and publish it there.</p>
      {settings.data?.config.features.projects === false ? <p className="notice">The switch Projects is off in Learn settings, so learners see none of these yet.</p> : null}
      <p role="status" className="la-said">
        {said}
      </p>
      <Problems of={problems} />
      <Read query={query} label="projects">
        {(projects) =>
          projects.length === 0 ? (
            <EmptyState icon={Hammer} compact>
              No project is published yet.
            </EmptyState>
          ) : (
            <ul className="la-rows">
              {projects.map((p) => (
                <li key={p.slug}>
                  <div className="grow">
                    <strong>{p.title}</strong> {p.published ? null : <span className="pill">Off the list</span>}
                    <p className="notice">
                      {p.kind}, {p.difficulty}, {p.minutes} min · {p.languages.join(", ")} · version {p.version}
                    </p>
                    <p className="notice">{p.runs === 0 ? "Nobody has started it yet." : `${plural(p.learners, "learner")}, ${plural(p.runs, "run")}, ${p.solved} with all 100 points`}</p>
                  </div>
                  <Gate allowed={can.content.publish} needs="the owner, or someone who may publish content" className="secondary" disabled={save.isPending} aria-label={`${p.published ? "Take" : "Put"} ${p.title} ${p.published ? "off" : "on"} the list`} onClick={() => save.mutate({ slug: p.slug, title: p.title, published: !p.published })}>
                    {p.published ? "Take off the list" : "Put on the list"}
                  </Gate>
                </li>
              ))}
            </ul>
          )
        }
      </Read>
    </section>
  );
}
